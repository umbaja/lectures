import { course } from "./data/course-content";
import {
  allLessons,
  findLesson,
  type Lesson,
  type Module,
  type QuizQuestion,
  type SupplementaryMaterial,
  type SupplementaryMaterialType,
  type VideoCheckpoint,
} from "./course";
import {
  isLessonComplete,
  markLessonComplete,
  markCheckpointAnswered,
  isCheckpointAnswered,
  recordQuizScore,
  completionCount,
  PASS_SCORE,
} from "./progress";
import { VideoController } from "./video-player";
import {
  getParticipant,
  isRegistered,
  isFullyVerified,
  registerParticipant,
  clearParticipant,
  markEmailVerified,
  setCertificateId,
} from "./participant";
import {
  syncParticipant,
  syncProgress,
  syncCheckpointAnswer,
  syncVideoWatch,
  verifyEmail,
  isBackendConfigured,
  getPublicCertificate,
} from "./backend";
import { renderCertificateView, renderPublicCertificateView } from "./certificate";
import { getWorksheetAnswers, getCheckedItems, saveWorksheetAnswer, setChecklistItem } from "./worksheets";
import { logCheckpointAnswer, recordVideoWatch, markVideoWatched, isVideoWatched } from "./video-analytics";
import { getMicroQuizAnswer, saveMicroQuizAnswer } from "./micro-quiz";
import {
  getSummaryDraft,
  saveSummaryDraft,
  getSummaryFeedback,
  saveSummaryFeedback,
  requestSummaryFeedback,
} from "./ai-summary";
import { initAnalytics, trackEvent, trackView } from "./analytics";

const app = document.getElementById("app")!;
const lessons = allLessons(course);
const videoController = new VideoController();
/** Site is deployed under a sub-path (GitHub Pages project site) — base-relative URLs for static assets. */
const BASE_URL = import.meta.env.BASE_URL;

const CERTIFICATE_VIEW = "certificate";

let currentLessonId: string = lessons[0]?.id ?? "";
let lastQuizResult: { lessonId: string; text: string } | null = null;
let mountedVideoLessonId: string | null = null;
let pendingVerificationNotice: string | null = null;
const checkpointAttempts = new Map<string, number>();

/** Persist (and sync, if registered) watch stats for whatever video is currently mounted. */
function flushVideoWatchStats() {
  if (!mountedVideoLessonId) return;
  const lessonId = mountedVideoLessonId;
  mountedVideoLessonId = null;
  const stats = videoController.getWatchStats();
  if (stats.watchedSeconds === 0 && stats.seekCount === 0) return;
  const totals = recordVideoWatch(lessonId, stats);
  const participant = getParticipant();
  if (participant) void syncVideoWatch(participant.email, lessonId, totals);
}

window.addEventListener("beforeunload", flushVideoWatchStats);

function render() {
  flushVideoWatchStats();
  videoController.destroy();
  const participant = getParticipant();
  const currentLesson = currentLessonId === CERTIFICATE_VIEW ? undefined : findLesson(course, currentLessonId);
  trackView(currentLessonId, currentLesson?.title ?? "Certificate");
  const verificationNoticeHtml = pendingVerificationNotice
    ? `<p class="verification-notice">${escapeHtml(pendingVerificationNotice)}</p>`
    : "";
  pendingVerificationNotice = null;
  app.innerHTML = `
    <div class="layout">
      <aside class="sidebar">
        <div class="sidebar-brand">
          <img src="${BASE_URL}agritour-logo.jpg" alt="AGRI-TOUR" class="brand-logo" />
          <h1>${escapeHtml(course.title)}</h1>
        </div>
        <p class="description">${escapeHtml(course.description)}</p>
        <div class="progress-bar">
          <div class="progress-bar-fill" style="width:${progressPercent()}%"></div>
        </div>
        <p class="progress-label">${completionCount()} / ${lessons.length} lessons completed</p>
        ${verificationNoticeHtml}
        <div class="account-status">
          ${
            participant
              ? `
            <p class="account-label">Signed in as <strong>${escapeHtml(participant.name)}</strong></p>
            <button
              class="lesson-link certificate-link ${currentLessonId === CERTIFICATE_VIEW ? "active" : ""}"
              data-view-certificate
            >🎓 My certificate</button>
            <button type="button" class="account-action" data-switch-guest>Switch to guest</button>
          `
              : `
            <p class="account-label">Browsing as a guest</p>
            <button type="button" class="mark-done" data-open-registration>Register as a student</button>
          `
          }
        </div>
        <nav>
          ${course.modules
            .map(
              (m) => `
            <div class="module">
              <h2>${escapeHtml(m.title)}</h2>
              <ul>
                ${m.lessons
                  .map(
                    (l) => `
                  <li>
                    <button
                      class="lesson-link ${l.id === currentLessonId ? "active" : ""}"
                      data-lesson-id="${l.id}"
                    >
                      <span class="check">${isLessonComplete(l.id) ? "✓" : "○"}</span>
                      ${escapeHtml(l.title)}
                    </button>
                  </li>
                `,
                  )
                  .join("")}
              </ul>
            </div>
          `,
            )
            .join("")}
        </nav>
        <div class="sidebar-footer">
          <img src="${BASE_URL}eu-cofunded.webp" alt="Co-funded by the European Union" class="eu-badge" />
        </div>
      </aside>
      <main class="content">
        ${
          currentLessonId === CERTIFICATE_VIEW
            ? participant
              ? renderCertificateView(course, participant)
              : "<p>Register from a module test to track certificate progress.</p>"
            : currentLesson
              ? renderLesson(currentLesson, findModule(currentLesson))
              : "<p>Select a lesson.</p>"
        }
      </main>
    </div>
  `;

  app.querySelectorAll<HTMLButtonElement>("[data-lesson-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentLessonId = btn.dataset.lessonId!;
      render();
    });
  });

  app.querySelector<HTMLButtonElement>("[data-view-certificate]")?.addEventListener("click", () => {
    currentLessonId = CERTIFICATE_VIEW;
    render();
  });

  app.querySelector<HTMLButtonElement>("[data-print-certificate]")?.addEventListener("click", () => {
    window.print();
  });

  app.querySelector<HTMLButtonElement>("[data-download-certificate-image]")?.addEventListener("click", () => {
    if (participant) downloadCertificateImage(course.title, participant.name);
  });

  const markDoneBtn = app.querySelector<HTMLButtonElement>("[data-mark-done]");
  markDoneBtn?.addEventListener("click", () => {
    completeLesson(currentLessonId);
    render();
  });

  const quizForm = app.querySelector<HTMLFormElement>("[data-quiz-form]");
  quizForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    handleQuizSubmit(quizForm, currentLesson!);
  });

  app.querySelectorAll<HTMLButtonElement>("[data-open-registration]").forEach((btn) => {
    btn.addEventListener("click", () => showRegistrationModal(() => render()));
  });

  app.querySelector<HTMLButtonElement>("[data-switch-guest]")?.addEventListener("click", () => {
    clearParticipant();
    if (currentLessonId === CERTIFICATE_VIEW) currentLessonId = lessons[0]?.id ?? "";
    render();
  });

  app.querySelectorAll<HTMLTextAreaElement>(".worksheet-form textarea").forEach((textarea) => {
    textarea.addEventListener("blur", () => {
      const form = textarea.closest<HTMLFormElement>("[data-worksheet-id]")!;
      saveWorksheetAnswer(form.dataset.worksheetId!, Number(textarea.dataset.fieldIndex), textarea.value);
    });
  });

  app.querySelectorAll<HTMLButtonElement>("[data-download-worksheet]").forEach((btn) => {
    btn.addEventListener("click", () => downloadWorksheet(btn.dataset.worksheetId!, btn.dataset.worksheetTitle!));
  });

  app.querySelectorAll<HTMLInputElement>("[data-checklist-id]").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      setChecklistItem(checkbox.dataset.checklistId!, Number(checkbox.dataset.itemIndex), checkbox.checked);
    });
  });

  app.querySelector<HTMLButtonElement>("[data-ai-summary-submit]")?.addEventListener("click", () => {
    void handleAiSummarySubmit();
  });

  app.querySelectorAll<HTMLButtonElement>("[data-micro-quiz-submit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const container = btn.closest<HTMLElement>("[data-micro-quiz]")!;
      const selected = container.querySelector<HTMLInputElement>("input[type=radio]:checked");
      if (!selected) return;
      const mqId = container.dataset.mqId!;
      saveMicroQuizAnswer(mqId, Number(selected.value));
      const mq = findMicroQuiz(mqId);
      if (mq) container.outerHTML = renderMicroQuiz(mq);
    });
  });

  app.querySelectorAll<HTMLButtonElement>("[data-glossary-game-start]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const container = btn.closest<HTMLElement>("[data-glossary-game]")!;
      const material = findMaterialById(container.dataset.gameId!);
      if (material?.glossaryGame) startGlossaryGame(container, material.glossaryGame);
    });
  });

  if (currentLesson?.video) {
    void mountLessonVideo(currentLesson);
  }
}

async function handleAiSummarySubmit() {
  const section = app.querySelector<HTMLElement>("[data-ai-summary]");
  if (!section) return;
  const lessonId = section.dataset.aiSummaryLessonId!;
  const lesson = findLesson(course, lessonId);
  const participant = getParticipant();
  if (!lesson?.aiSummaryPrompt || !participant) return;

  const textarea = section.querySelector<HTMLTextAreaElement>("[data-ai-summary-input]")!;
  const submitBtn = section.querySelector<HTMLButtonElement>("[data-ai-summary-submit]")!;
  const statusEl = section.querySelector<HTMLElement>("[data-ai-summary-status]")!;
  const feedbackEl = section.querySelector<HTMLElement>("[data-ai-summary-feedback]")!;

  const summary = textarea.value.trim();
  if (summary.length < 20) {
    statusEl.textContent = "Write a bit more first — at least a couple of sentences.";
    return;
  }

  saveSummaryDraft(lessonId, summary);
  submitBtn.disabled = true;
  statusEl.textContent = "Getting feedback…";
  feedbackEl.textContent = "";

  try {
    const { feedback, passed } = await requestSummaryFeedback({
      lessonId,
      lessonTitle: lesson.title,
      prompt: lesson.aiSummaryPrompt,
      summary,
      email: participant.email,
    });
    saveSummaryFeedback(lessonId, feedback);
    if (passed) {
      completeLesson(lessonId);
      refreshAiSummarySection(lesson);
      refreshLessonCompletionUi(lessonId);
      return;
    }
    feedbackEl.textContent = feedback;
    statusEl.textContent = "Not quite there yet — revise your summary below and try again.";
  } catch (err) {
    statusEl.textContent = "Couldn't get feedback right now — please try again in a moment.";
    console.error("[AGRI-TOUR] AI summary feedback failed:", err);
  } finally {
    submitBtn.disabled = false;
  }
}

/** Swaps the AI summary section's own markup in place (avoids a full render(), which would interrupt a playing video). */
function refreshAiSummarySection(lesson: Lesson) {
  const section = app.querySelector<HTMLElement>("[data-ai-summary]");
  if (!section) return;
  section.outerHTML = renderAiSummarySection(lesson);
  app.querySelector<HTMLButtonElement>("[data-ai-summary-submit]")?.addEventListener("click", () => {
    void handleAiSummarySubmit();
  });
}

/** Updates the sidebar checkmark and overall progress bar without a full render(). */
function refreshLessonCompletionUi(lessonId: string) {
  const checkEl = app.querySelector<HTMLElement>(`[data-lesson-id="${lessonId}"] .check`);
  if (checkEl) checkEl.textContent = isLessonComplete(lessonId) ? "✓" : "○";
  const label = app.querySelector<HTMLElement>(".progress-label");
  if (label) label.textContent = `${completionCount()} / ${lessons.length} lessons completed`;
  const fill = app.querySelector<HTMLElement>(".progress-bar-fill");
  if (fill) fill.style.width = `${progressPercent()}%`;
}

function downloadWorksheet(worksheetId: string, title: string) {
  const form = app.querySelector<HTMLFormElement>(`[data-worksheet-id="${worksheetId}"]`)!;
  const lines = [title, ""];
  form.querySelectorAll<HTMLLabelElement>(".worksheet-field").forEach((label) => {
    const prompt = label.childNodes[0]?.textContent?.trim() ?? "";
    const answer = label.querySelector("textarea")!.value.trim();
    lines.push(prompt, answer || "(not answered)", "");
  });
  const blob = new Blob([lines.join("\n")], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

function downloadCertificateImage(courseTitle: string, participantName: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 1600;
  canvas.height = 1131;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#faf7f0";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "#005bac";
  ctx.lineWidth = 10;
  ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80);
  ctx.strokeStyle = "#78ab46";
  ctx.lineWidth = 3;
  ctx.strokeRect(62, 62, canvas.width - 124, canvas.height - 124);

  ctx.textAlign = "center";
  ctx.fillStyle = "#78ab46";
  ctx.font = "italic 32px Georgia, serif";
  ctx.fillText("Certificate of Completion", canvas.width / 2, 240);

  ctx.fillStyle = "#1a1a1a";
  ctx.font = "700 46px Georgia, serif";
  wrapCenteredText(ctx, courseTitle, canvas.width / 2, 320, canvas.width - 320, 56);

  ctx.font = "28px Georgia, serif";
  ctx.fillStyle = "#444444";
  ctx.fillText("is awarded to", canvas.width / 2, 540);

  ctx.font = "700 60px Georgia, serif";
  ctx.fillStyle = "#005bac";
  ctx.fillText(participantName, canvas.width / 2, 630);

  ctx.font = "24px Georgia, serif";
  ctx.fillStyle = "#444444";
  wrapCenteredText(
    ctx,
    `for completing all 8 modules of the AGRI-TOUR MOOC, passing every module proficiency test with a score of ${PASS_SCORE}% or higher.`,
    canvas.width / 2,
    720,
    canvas.width - 420,
    34,
  );

  const today = new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  ctx.font = "22px Georgia, serif";
  ctx.fillStyle = "#1a1a1a";
  ctx.fillText(today, canvas.width / 2, 900);

  ctx.font = "16px sans-serif";
  ctx.fillStyle = "#78ab46";
  ctx.fillText("AGRI-TOUR — Erasmus+ CBHE — Co-funded by the European Union", canvas.width / 2, 1040);

  const url = canvas.toDataURL("image/png");
  const a = document.createElement("a");
  a.href = url;
  a.download = `${participantName.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-agritour-certificate.png`;
  a.click();
}

function wrapCenteredText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  startY: number,
  maxWidth: number,
  lineHeight: number,
) {
  const words = text.split(" ");
  let line = "";
  let y = startY;
  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, centerX, y);
      line = word;
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) ctx.fillText(line, centerX, y);
}

function completeLesson(lessonId: string) {
  markLessonComplete(lessonId);
  trackEvent("lesson-completed", { lesson: lessonId });
  const participant = getParticipant();
  if (participant) {
    void syncProgress(participant.email, lessonId, { completed: true });
  }
}

function findModule(lesson: Lesson): Module {
  const module = course.modules.find((m) => m.lessons.some((l) => l.id === lesson.id));
  if (!module) throw new Error(`No module contains lesson ${lesson.id}`);
  return module;
}

function renderLesson(lesson: Lesson, module: Module): string {
  const isFirst = module.lessons[0]?.id === lesson.id;
  const isLast = module.lessons[module.lessons.length - 1]?.id === lesson.id;
  const needsGate = Boolean(lesson.quiz) && !isFullyVerified();
  // For a registered, email-confirmed participant, a lesson with an AI summary prompt
  // (and no quiz) is completed only by the AI's verdict — no self-service "Mark as completed" button.
  const aiControlsCompletion = Boolean(lesson.aiSummaryPrompt) && !lesson.quiz && isFullyVerified();
  return `
    <article>
      ${isFirst ? renderModuleIntro(module) : ""}
      <h2>${escapeHtml(lesson.title)}</h2>
      ${
        lesson.video
          ? `<div class="video-embed"><div id="yt-player"></div></div><div class="video-status" data-video-status>${renderVideoStatus(lesson)}</div>`
          : ""
      }
      <div class="lesson-content">${injectMicroQuizzes(lesson.content, lesson.microQuizzes)}</div>
      ${
        needsGate
          ? renderRegistrationGate(
              "Test your knowledge",
              "This module's proficiency test is open to registered participants, so we can track pilot results " +
                "and — if you'd like one — issue a certificate once you pass every module. Browsing the lessons and " +
                "materials stays free for everyone.",
              "Register to take the test",
            )
          : aiControlsCompletion
            ? ""
            : `
        ${lesson.quiz ? renderQuiz(lesson) : ""}
        <button data-mark-done class="mark-done">
          ${isLessonComplete(lesson.id) ? "Lesson completed ✓" : "Mark as completed"}
        </button>
      `
      }
      ${lesson.aiSummaryPrompt ? renderAiSummarySection(lesson) : ""}
      ${isLast ? renderModuleWrapUp(module) : ""}
    </article>
  `;
}

function renderRegistrationGate(heading: string, body: string, buttonLabel: string): string {
  return `
    <div class="progress-gate">
      <h3>${escapeHtml(heading)}</h3>
      <p>${escapeHtml(body)}</p>
      <button type="button" data-open-registration class="mark-done">${escapeHtml(buttonLabel)}</button>
    </div>
  `;
}

function renderAiSummarySection(lesson: Lesson): string {
  if (!isFullyVerified()) {
    return renderRegistrationGate(
      "Write a short summary",
      "Registered participants write a short summary of this lesson; it is checked and the lesson is marked " +
        "complete once it shows real understanding — you don't mark it yourself.",
      "Register to try it",
    );
  }

  if (isLessonComplete(lesson.id)) {
    const feedback = getSummaryFeedback(lesson.id);
    return `
      <section class="ai-summary ai-summary-done" data-ai-summary data-ai-summary-lesson-id="${escapeAttr(lesson.id)}">
        <h3>✓ Lesson completed</h3>
        <p class="ai-summary-prompt">Your summary was reviewed and this lesson was marked complete — nice work.</p>
        ${feedback ? `<div class="ai-summary-feedback">${escapeHtml(feedback)}</div>` : ""}
      </section>
    `;
  }

  const saved = getSummaryDraft(lesson.id);
  return `
    <section class="ai-summary" data-ai-summary data-ai-summary-lesson-id="${escapeAttr(lesson.id)}">
      <h3>Write a short summary</h3>
      <p class="ai-summary-prompt">${escapeHtml(lesson.aiSummaryPrompt!)}</p>
      <p class="ai-summary-note">Your summary is reviewed and this lesson is marked complete once it shows real
      understanding — there's no "mark as completed" button here.</p>
      <textarea data-ai-summary-input rows="6" placeholder="Write your summary here…">${escapeHtml(saved)}</textarea>
      <div class="ai-summary-actions">
        <button type="button" data-ai-summary-submit class="mark-done">Submit for review</button>
        <span class="ai-summary-status" data-ai-summary-status></span>
      </div>
      <div class="ai-summary-feedback" data-ai-summary-feedback></div>
    </section>
  `;
}

function showRegistrationModal(onDone: () => void) {
  const overlay = document.createElement("div");
  overlay.className = "checkpoint-overlay";
  overlay.innerHTML = `
    <div class="checkpoint-modal">
      <h3>Register for module tests</h3>
      <form data-registration-form>
        <label class="registration-field">
          Name
          <input type="text" name="name" required />
        </label>
        <label class="registration-field">
          Email
          <input type="email" name="email" required />
        </label>
        <label class="registration-checkbox">
          <input type="checkbox" name="wantsCertificate" />
          I'd like a certificate once I pass every module's test
        </label>
        <label class="registration-checkbox">
          <input type="checkbox" name="consent" required />
          I agree that my name, email and course progress are stored for AGRI-TOUR project reporting
        </label>
        <div class="checkpoint-actions">
          <button type="submit">Register</button>
          <button type="button" data-cancel-registration class="secondary">Cancel</button>
        </div>
      </form>
    </div>
  `;
  document.body.appendChild(overlay);

  const form = overlay.querySelector<HTMLFormElement>("[data-registration-form]")!;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    void handleRegistrationSubmit(form, overlay, onDone);
  });

  overlay.querySelector<HTMLButtonElement>("[data-cancel-registration]")?.addEventListener("click", () => {
    overlay.remove();
  });
}

async function handleRegistrationSubmit(form: HTMLFormElement, overlay: HTMLElement, onDone: () => void) {
  const data = new FormData(form);
  const participant = registerParticipant({
    name: String(data.get("name") ?? ""),
    email: String(data.get("email") ?? ""),
    wantsCertificate: data.get("wantsCertificate") !== null,
  });

  if (!isBackendConfigured()) {
    // No backend to confirm the email against — don't block local-only use (e.g. local dev).
    console.warn("[AGRI-TOUR] No backend configured — skipping email confirmation requirement.");
    markEmailVerified(participant.email);
    overlay.remove();
    onDone();
    return;
  }

  const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  submitBtn.disabled = true;
  submitBtn.textContent = "Registering…";

  const result = await syncParticipant(participant);
  if (result) trackEvent("registered", { wantsCertificate: participant.wantsCertificate });

  if (!result) {
    submitBtn.disabled = false;
    submitBtn.textContent = "Register";
    let errorEl = form.querySelector<HTMLElement>(".registration-error");
    if (!errorEl) {
      errorEl = document.createElement("p");
      errorEl.className = "registration-error";
      form.insertBefore(errorEl, form.querySelector(".checkpoint-actions"));
    }
    errorEl.textContent = "Couldn't reach the server — check your connection and try again.";
    return;
  }

  if (result.emailVerified) {
    markEmailVerified(participant.email, result.certificateId);
    overlay.remove();
    onDone();
    return;
  }

  setCertificateId(result.certificateId);
  const modal = overlay.querySelector<HTMLElement>(".checkpoint-modal")!;
  modal.innerHTML = `
    <h3>Check your email</h3>
    <p>We sent a confirmation link to <strong>${escapeHtml(participant.email)}</strong>. Click it to unlock the
    module tests${participant.wantsCertificate ? " and your certificate" : ""} — browsing lessons and materials
    stays free either way.</p>
    ${result.emailSent ? "" : `<p class="registration-error">We couldn't confirm the email was actually sent — try "Resend" below if it doesn't arrive.</p>`}
    <div class="checkpoint-actions">
      <button type="button" data-resend-verification class="secondary">Resend email</button>
      <button type="button" data-close-registration>Close</button>
    </div>
  `;
  modal.querySelector<HTMLButtonElement>("[data-close-registration]")?.addEventListener("click", () => {
    overlay.remove();
    onDone();
  });
  modal.querySelector<HTMLButtonElement>("[data-resend-verification]")?.addEventListener("click", async (ev) => {
    const btn = ev.currentTarget as HTMLButtonElement;
    btn.disabled = true;
    btn.textContent = "Sending…";
    await syncParticipant(participant);
    btn.textContent = "Email sent";
    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = "Resend email";
    }, 4000);
  });
}

/** Handles a `?verify=TOKEN&email=...` link from the confirmation email, then cleans the URL. */
async function handleEmailVerificationLink() {
  const params = new URLSearchParams(window.location.search);
  const token = params.get("verify");
  const email = params.get("email");
  if (!token || !email) return;

  history.replaceState(null, "", window.location.pathname);

  const result = await verifyEmail(token, email);
  if (result.ok) trackEvent("email-confirmed");
  const participant = getParticipant();
  if (result.ok && participant?.email === email.trim().toLowerCase()) {
    markEmailVerified(email, result.certificateId);
    pendingVerificationNotice = "✓ Email confirmed! Module tests are now unlocked.";
  } else if (result.ok) {
    // Confirmed on the server, but this browser doesn't have that participant registered locally
    // (e.g. link opened in a different browser than the one used to register).
    pendingVerificationNotice = "✓ Email confirmed. Register again in this browser to unlock the tests here.";
  } else {
    pendingVerificationNotice = "That confirmation link is invalid or has expired — request a new one by registering again.";
  }
}

function renderModuleIntro(module: Module): string {
  return `
    <div class="module-intro">
      <p class="module-owner">Lead partner: ${escapeHtml(module.owner)}</p>
      <p>${escapeHtml(module.intro)}</p>
    </div>
  `;
}

const MATERIAL_TYPE_LABELS: Record<SupplementaryMaterialType, string> = {
  "case-study": "Case study",
  infographic: "Infographic",
  checklist: "Checklist",
  worksheet: "Worksheet",
  "fact-sheet": "Fact sheet / glossary",
  "photo-story": "Photo story",
  "interview-video": "Interview / field video",
  "recommended-links": "Recommended links",
};

function findMaterialById(materialId: string): SupplementaryMaterial | undefined {
  return course.modules.flatMap((m) => m.supplementaryMaterials).find((mat) => mat.id === materialId);
}

function renderMaterial(material: SupplementaryMaterial): string {
  const label = MATERIAL_TYPE_LABELS[material.type];
  const summary = `<span class="material-type">${escapeHtml(label)}</span> ${escapeHtml(material.title)}`;

  if (material.glossaryGame) {
    return `
      <li>
        <details class="material-expandable">
          <summary>${summary}</summary>
          ${material.body ? `<div class="material-body">${material.body}</div>` : ""}
          <div class="glossary-game" data-glossary-game data-game-id="${escapeAttr(material.id)}">
            <p class="glossary-game-intro">Test yourself: match each term to its definition.</p>
            <button type="button" class="mark-done" data-glossary-game-start>Start the glossary game</button>
          </div>
        </details>
      </li>
    `;
  }

  if (material.worksheetFields) {
    const answers = getWorksheetAnswers(material.id);
    return `
      <li>
        <details class="material-expandable">
          <summary>${summary}</summary>
          <form class="worksheet-form" data-worksheet-id="${escapeAttr(material.id)}">
            ${material.worksheetFields
              .map(
                (field, i) => `
              <label class="worksheet-field">
                ${escapeHtml(field)}
                <textarea data-field-index="${i}" rows="2">${escapeHtml(answers[i] ?? "")}</textarea>
              </label>
            `,
              )
              .join("")}
            <button
              type="button"
              class="mark-done"
              data-download-worksheet
              data-worksheet-id="${escapeAttr(material.id)}"
              data-worksheet-title="${escapeAttr(material.title)}"
            >Download my answers</button>
          </form>
        </details>
      </li>
    `;
  }

  if (material.checklistItems) {
    const checked = getCheckedItems(material.id);
    return `
      <li>
        <details class="material-expandable">
          <summary>${summary}</summary>
          <ul class="checklist">
            ${material.checklistItems
              .map(
                (item, i) => `
              <li>
                <label>
                  <input
                    type="checkbox"
                    data-checklist-id="${escapeAttr(material.id)}"
                    data-item-index="${i}"
                    ${checked.includes(i) ? "checked" : ""}
                  />
                  ${escapeHtml(item)}
                </label>
              </li>
            `,
              )
              .join("")}
          </ul>
        </details>
      </li>
    `;
  }

  if (material.body) {
    return `
      <li>
        <details class="material-expandable">
          <summary>${summary}</summary>
          <div class="material-body">${material.body}</div>
        </details>
      </li>
    `;
  }

  const titleHtml = material.url
    ? `<a href="${escapeAttr(material.url)}" target="_blank" rel="noopener">${escapeHtml(material.title)}</a>`
    : escapeHtml(material.title);
  return `
    <li>
      <span class="material-type">${escapeHtml(label)}</span>
      ${titleHtml}
      ${material.note ? `<span class="material-note"> — ${escapeHtml(material.note)}</span>` : ""}
    </li>
  `;
}

function renderModuleWrapUp(module: Module): string {
  if (module.supplementaryMaterials.length === 0 && module.references.length === 0) return "";
  return `
    <section class="module-wrapup">
      ${
        module.supplementaryMaterials.length > 0
          ? `
        <h3>Supplementary materials</h3>
        <ul class="materials-list">${module.supplementaryMaterials.map(renderMaterial).join("")}</ul>
      `
          : ""
      }
      ${
        module.references.length > 0
          ? `
        <h3>References</h3>
        <ul class="references-list">${module.references.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>
      `
          : ""
      }
    </section>
  `;
}

async function mountLessonVideo(lesson: Lesson) {
  if (!lesson.video) return;
  mountedVideoLessonId = lesson.id;
  await videoController.mount(
    "yt-player",
    lesson.video.youtubeId,
    lesson.video.checkpoints ?? [],
    (checkpoint) => showCheckpointOverlay(checkpoint, lesson.id),
    () => handleVideoEnded(lesson),
  );
}

function handleVideoEnded(lesson: Lesson) {
  markVideoWatched(lesson.id);
  const participant = getParticipant();
  if (participant) {
    void syncVideoWatch(participant.email, lesson.id, { ...videoController.getWatchStats(), watched: true });
  }
  refreshVideoStatus(lesson);
}

function renderVideoStatus(lesson: Lesson): string {
  const checkpoints = lesson.video?.checkpoints ?? [];
  const answered = checkpoints.filter((cp) => isCheckpointAnswered(cp.id)).length;
  const watched = isVideoWatched(lesson.id);
  return `
    ${checkpoints.length > 0 ? `<span>${answered} / ${checkpoints.length} questions answered</span>` : ""}
    <span class="${watched ? "watched" : ""}">${watched ? "✓ Watched to the end" : "Not yet watched to the end"}</span>
  `;
}

function refreshVideoStatus(lesson: Lesson) {
  const el = document.querySelector<HTMLElement>("[data-video-status]");
  if (el) el.innerHTML = renderVideoStatus(lesson);
}

function showCheckpointOverlay(checkpoint: VideoCheckpoint, lessonId: string) {
  const overlay = document.createElement("div");
  overlay.className = "checkpoint-overlay";
  overlay.innerHTML = `
    <div class="checkpoint-modal">
      <h3>Question</h3>
      <form data-checkpoint-form>
        <fieldset>
          <legend>${escapeHtml(checkpoint.question.question)}</legend>
          ${checkpoint.question.options
            .map(
              (opt, oi) => `
            <label>
              <input type="radio" name="answer" value="${oi}" required />
              ${escapeHtml(opt)}
            </label>
          `,
            )
            .join("")}
        </fieldset>
        <p class="checkpoint-feedback" data-checkpoint-feedback></p>
        <div class="checkpoint-actions">
          <button type="submit" data-checkpoint-submit>Answer</button>
          <button type="button" data-checkpoint-continue class="hidden">Resume video</button>
        </div>
      </form>
    </div>
  `;
  document.body.appendChild(overlay);

  const form = overlay.querySelector<HTMLFormElement>("[data-checkpoint-form]")!;
  const submitBtn = overlay.querySelector<HTMLButtonElement>("[data-checkpoint-submit]")!;
  const continueBtn = overlay.querySelector<HTMLButtonElement>("[data-checkpoint-continue]")!;
  const feedback = overlay.querySelector<HTMLElement>("[data-checkpoint-feedback]")!;

  let onContinue = () => videoController.resume();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const answer = new FormData(form).get("answer");
    const correct = answer !== null && Number(answer) === checkpoint.question.correctIndex;

    const attempt = (checkpointAttempts.get(checkpoint.id) ?? 0) + 1;
    checkpointAttempts.set(checkpoint.id, attempt);
    const answerEntry = {
      lessonId,
      checkpointId: checkpoint.id,
      selectedIndex: answer !== null ? Number(answer) : -1,
      correct,
      attempt,
      answeredAt: new Date().toISOString(),
    };
    logCheckpointAnswer(answerEntry);
    const participant = getParticipant();
    if (participant) void syncCheckpointAnswer(participant.email, answerEntry);

    const correctAnswerHtml = `<span class="checkpoint-correct-answer">Correct answer: ${escapeHtml(
      checkpoint.question.options[checkpoint.question.correctIndex],
    )}</span>`;

    if (correct) {
      feedback.innerHTML = `Correct!<br />${correctAnswerHtml}`;
      feedback.classList.add("correct");
      videoController.markAnswered(checkpoint.id);
      markCheckpointAnswered(checkpoint.id);
      continueBtn.textContent = "Resume video";
      onContinue = () => videoController.resume();
      refreshVideoStatus(findLesson(course, lessonId)!);
    } else if (isRegistered()) {
      feedback.innerHTML = `Not quite — we'll rewind so you can find the answer, then you can try again.<br />${correctAnswerHtml}`;
      feedback.classList.add("incorrect");
      continueBtn.textContent = "Rewatch this part";
      onContinue = () => videoController.rewindAndResume(checkpoint.rewindToSeconds ?? 0);
    } else {
      feedback.innerHTML = `Not quite, but let's move on.<br />${correctAnswerHtml}`;
      feedback.classList.add("incorrect");
      videoController.markAnswered(checkpoint.id);
      markCheckpointAnswered(checkpoint.id);
      continueBtn.textContent = "Resume video";
      onContinue = () => videoController.resume();
      refreshVideoStatus(findLesson(course, lessonId)!);
    }

    submitBtn.classList.add("hidden");
    continueBtn.classList.remove("hidden");
    form.querySelectorAll("input").forEach((input) => {
      (input as HTMLInputElement).disabled = true;
    });
  });

  continueBtn.addEventListener("click", () => {
    overlay.remove();
    onContinue();
  });
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Runs a self-contained multiple-choice matching game inside `container`, patching only its own markup. */
function startGlossaryGame(container: HTMLElement, pairs: Array<{ term: string; definition: string }>) {
  let order = shuffle(pairs.map((_, i) => i));
  let step = 0;
  let score = 0;

  function renderResult() {
    container.innerHTML = `
      <div class="glossary-game-result">
        <p>You scored <strong>${score} / ${order.length}</strong>.</p>
        <button type="button" class="mark-done" data-glossary-game-replay>Play again</button>
      </div>
    `;
    container.querySelector<HTMLButtonElement>("[data-glossary-game-replay]")!.addEventListener("click", () => {
      order = shuffle(pairs.map((_, i) => i));
      step = 0;
      score = 0;
      renderQuestion();
    });
  }

  function renderQuestion() {
    if (step >= order.length) {
      renderResult();
      return;
    }
    const correctIndex = order[step];
    const distractors = shuffle(pairs.map((_, i) => i).filter((i) => i !== correctIndex)).slice(0, 3);
    const optionIndexes = shuffle([correctIndex, ...distractors]);

    container.innerHTML = `
      <p class="glossary-game-progress">Term ${step + 1} / ${order.length} — Score: ${score}</p>
      <p class="glossary-game-term">${escapeHtml(pairs[correctIndex].term)}</p>
      <div class="glossary-game-options">
        ${optionIndexes
          .map((i) => `<button type="button" class="glossary-game-option" data-option-index="${i}">${escapeHtml(pairs[i].definition)}</button>`)
          .join("")}
      </div>
      <p class="glossary-game-feedback" data-glossary-game-feedback></p>
    `;

    container.querySelectorAll<HTMLButtonElement>(".glossary-game-option").forEach((optionBtn) => {
      optionBtn.addEventListener("click", () => {
        container.querySelectorAll<HTMLButtonElement>(".glossary-game-option").forEach((b) => (b.disabled = true));
        const chosen = Number(optionBtn.dataset.optionIndex);
        const feedback = container.querySelector<HTMLElement>("[data-glossary-game-feedback]")!;
        if (chosen === correctIndex) {
          score++;
          optionBtn.classList.add("correct");
          feedback.textContent = "✓ Correct!";
        } else {
          optionBtn.classList.add("incorrect");
          container.querySelector<HTMLButtonElement>(`[data-option-index="${correctIndex}"]`)?.classList.add("correct");
          feedback.textContent = "✗ Not quite — correct answer highlighted.";
        }
        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "mark-done";
        nextBtn.textContent = step + 1 < order.length ? "Next term" : "See result";
        nextBtn.addEventListener("click", () => {
          step++;
          renderQuestion();
        });
        container.appendChild(nextBtn);
      });
    });
  }

  renderQuestion();
}

function findMicroQuiz(microQuizId: string): QuizQuestion | undefined {
  for (const lesson of lessons) {
    const found = lesson.microQuizzes?.find((mq) => mq.id === microQuizId);
    if (found) return found;
  }
  return undefined;
}

function renderMicroQuiz(mq: QuizQuestion): string {
  const saved = getMicroQuizAnswer(mq.id);
  const answered = saved !== undefined;
  return `
    <div class="micro-quiz" data-micro-quiz data-mq-id="${escapeAttr(mq.id)}">
      <p class="micro-quiz-label">Quick check</p>
      <p class="micro-quiz-question">${escapeHtml(mq.question)}</p>
      <div class="micro-quiz-options">
        ${mq.options
          .map((opt, i) => {
            const cls = answered ? (i === mq.correctIndex ? " correct" : i === saved ? " incorrect" : "") : "";
            return `
              <label class="micro-quiz-option${cls}">
                <input type="radio" name="mq-${escapeAttr(mq.id)}" value="${i}" ${answered ? "disabled" : ""} ${saved === i ? "checked" : ""} />
                ${escapeHtml(opt)}
              </label>
            `;
          })
          .join("")}
      </div>
      ${
        answered
          ? `<p class="micro-quiz-feedback ${saved === mq.correctIndex ? "correct" : "incorrect"}">${
              saved === mq.correctIndex ? "✓ Correct!" : "✗ Not quite — the correct answer is highlighted above."
            }</p>`
          : `<button type="button" class="mark-done" data-micro-quiz-submit>Check answer</button>`
      }
    </div>
  `;
}

/** Replaces each `<div data-micro-quiz-id="...">` placeholder in lesson HTML with the interactive quiz markup. */
function injectMicroQuizzes(content: string, microQuizzes?: QuizQuestion[]): string {
  if (!microQuizzes || microQuizzes.length === 0) return content;
  let result = content;
  for (const mq of microQuizzes) {
    const placeholder = `<div class="micro-quiz-slot" data-micro-quiz-id="${mq.id}"></div>`;
    result = result.replace(placeholder, renderMicroQuiz(mq));
  }
  return result;
}

function renderQuiz(lesson: Lesson): string {
  const quiz = lesson.quiz!;
  return `
    <form data-quiz-form class="quiz">
      <h3>Quiz</h3>
      ${quiz.questions
        .map(
          (q, qi) => `
        <fieldset>
          <legend>${escapeHtml(q.question)}</legend>
          ${q.options
            .map(
              (opt, oi) => `
            <label>
              <input type="radio" name="q${qi}" value="${oi}" required />
              ${escapeHtml(opt)}
            </label>
          `,
            )
            .join("")}
        </fieldset>
      `,
        )
        .join("")}
      <button type="submit">Submit</button>
      <p class="quiz-result" data-quiz-result>${
        lastQuizResult && lastQuizResult.lessonId === lesson.id ? escapeHtml(lastQuizResult.text) : ""
      }</p>
    </form>
  `;
}

function handleQuizSubmit(form: HTMLFormElement, lesson: Lesson) {
  const quiz = lesson.quiz!;
  const formData = new FormData(form);
  let correct = 0;
  quiz.questions.forEach((q, qi) => {
    const answer = formData.get(`q${qi}`);
    if (answer !== null && Number(answer) === q.correctIndex) correct += 1;
  });
  const score = Math.round((correct / quiz.questions.length) * 100);
  recordQuizScore(lesson.id, score);
  lastQuizResult = { lessonId: lesson.id, text: `Score: ${correct} / ${quiz.questions.length} (${score}%)` };
  const passed = score >= PASS_SCORE;
  if (passed) markLessonComplete(lesson.id);
  trackEvent("test-submitted", { module: lesson.id.split("-")[0], score, passed });
  const participant = getParticipant();
  if (participant) {
    void syncProgress(participant.email, lesson.id, { completed: passed, quizScore: score });
  }
  render();
}

function progressPercent(): number {
  if (lessons.length === 0) return 0;
  return Math.round((completionCount() / lessons.length) * 100);
}

function escapeHtml(str: string): string {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function escapeAttr(str: string): string {
  return escapeHtml(str).replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

/**
 * A `?cert=ID` link (shared on LinkedIn/Facebook/Instagram) opens a public, read-only certificate
 * view instead of the normal app — no login, no local participant state involved.
 */
async function renderPublicCertificatePage(certificateId: string) {
  const data = await getPublicCertificate(certificateId);
  app.innerHTML = `
    <div class="layout layout-public-certificate">
      <main class="content">
        ${renderPublicCertificateView(data)}
      </main>
    </div>
  `;
}

async function boot() {
  initAnalytics();
  const certificateId = new URLSearchParams(window.location.search).get("cert");
  if (certificateId) {
    trackView("shared-certificate", "Shared certificate");
    await renderPublicCertificatePage(certificateId);
    return;
  }
  await handleEmailVerificationLink();
  render();
}

void boot();
