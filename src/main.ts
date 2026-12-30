/**
 * AGRI-TOUR MOOC — guided learning path (redesign after the usability review of November 2026).
 *
 * Instead of a permanent sidebar and one long page per lesson, the learner moves through a sequence of screens,
 * each with one stimulus and one main button:
 *   Welcome → Register or continue as a guest → Modules → Module start (intro + pre-test)
 *   → Lesson steps (video → reading blocks → quick checks → summary → test → feedback → finish) → next lesson.
 * Every screen has its own URL hash (#/lesson/m1-l2/3), so the browser "Back" button works, analytics can see
 * where learners stop, and the exact step reached is remembered.
 */
import podcastList from "./data/podcasts.json";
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
  getQuizScore,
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
  needsProfile,
  type Participant,
} from "./participant";
import {
  syncParticipant,
  syncProgress,
  syncCheckpointAnswer,
  syncVideoWatch,
  syncPretest,
  syncTestAttempt,
  syncSurvey,
  verifyEmail,
  isBackendConfigured,
  getPublicCertificate,
} from "./backend";
import { renderCertificateView, renderPublicCertificateView, isCertificateEarned } from "./certificate";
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
import { buildLessonSteps, STEP_LABELS, type Step } from "./steps";
import {
  addTestAttempt,
  getPretest,
  getSurvey,
  getTestAttempts,
  IMPACT_QUESTIONS,
  LIKERT_LABELS,
  pretestQuestions,
  QUALITY_QUESTIONS,
  savePretest,
  saveSurvey,
  scoreOf,
  testLessonOf,
  type AnswerMap,
  type LikertItem,
} from "./assessment";
import { hasSeenWelcome, lastPosition, markWelcomeSeen, modulePosition, savePosition } from "./position";
import { escapeAttr, escapeHtml } from "./html";

const app = document.getElementById("app")!;
const lessons = allLessons(course);
const videoController = new VideoController();
/** Base-relative URLs for static assets (the site may be served under a sub-path). */
const BASE_URL = import.meta.env.BASE_URL;

const PROJECT_TITLE =
  "The Agriculture-Tourism Alliance: From Farm To Fork Strategy in the Pacific Islands Countries – " +
  "Capacity Building in Higher Education – 101177322";
const EU_DISCLAIMER =
  "Funded by the European Union. Views and opinions expressed are however those of the author(s) only and do " +
  "not necessarily reflect those of the European Union or the European Education and Culture Executive Agency " +
  "(EACEA). Neither the European Union nor EACEA can be held responsible for them.";

// ---------------------------------------------------------------------------
// Routing

type Route =
  | { view: "welcome" }
  | { view: "access" }
  | { view: "modules" }
  | { view: "module"; moduleId: string; step: number }
  | { view: "lesson"; lessonId: string; step: number }
  | { view: "materials"; moduleId: string }
  | { view: "certificate" }
  | { view: "impact" };

function parseRoute(): Route {
  const parts = window.location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const [view, id, step] = parts;
  const stepIndex = Math.max(0, (Number(step) || 1) - 1);
  switch (view) {
    case "welcome":
      return { view: "welcome" };
    case "access":
      return { view: "access" };
    case "modules":
      return { view: "modules" };
    case "module":
      if (id && course.modules.some((m) => m.id === id)) return { view: "module", moduleId: id, step: stepIndex };
      break;
    case "lesson":
      if (id && findLesson(course, id)) return { view: "lesson", lessonId: id, step: stepIndex };
      break;
    case "materials":
      if (id && course.modules.some((m) => m.id === id)) return { view: "materials", moduleId: id };
      break;
    case "certificate":
      return { view: "certificate" };
    case "impact":
      return { view: "impact" };
  }
  return hasSeenWelcome() ? { view: "modules" } : { view: "welcome" };
}

function routeHash(route: Route): string {
  switch (route.view) {
    case "module":
      return `#/module/${route.moduleId}/${route.step + 1}`;
    case "lesson":
      return `#/lesson/${route.lessonId}/${route.step + 1}`;
    case "materials":
      return `#/materials/${route.moduleId}`;
    default:
      return `#/${route.view}`;
  }
}

function navigate(route: Route) {
  const hash = routeHash(route);
  if (window.location.hash === hash) render();
  else window.location.hash = hash;
}

window.addEventListener("hashchange", () => render());

// ---------------------------------------------------------------------------
// State that lives only for this page view

let pendingNotice: string | null = null;
let mountedVideoLessonId: string | null = null;
const checkpointAttempts = new Map<string, number>();
/** One-question-at-a-time runners (test, pre-test, surveys): current question and answers so far. */
const runners = new Map<string, { index: number; answers: Record<string, number> }>();
/** The test lesson whose test is currently being taken (otherwise its last result is shown). */
const activeTests = new Set<string>();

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

// ---------------------------------------------------------------------------
// Course helpers

function moduleOf(lesson: Lesson): Module {
  const module = course.modules.find((m) => m.lessons.some((l) => l.id === lesson.id));
  if (!module) throw new Error(`No module contains lesson ${lesson.id}`);
  return module;
}

/** "5.2 Traditional Crops…" → "5.2"; falls back to the position in the module. */
function lessonNumber(lesson: Lesson): string {
  const m = /^(\d+\.\d+)\b/.exec(lesson.title);
  const module = moduleOf(lesson);
  return m ? m[1] : `${moduleNumber(module)}.${module.lessons.indexOf(lesson) + 1}`;
}

function moduleNumber(module: Module): number {
  return course.modules.indexOf(module) + 1;
}

/** "Module 5: Samoan Food Culture (NUS)" → "Samoan Food Culture" */
function shortModuleTitle(module: Module): string {
  return module.title.replace(/^Module \d+:\s*/, "").replace(/\s*\([^)]*\)\s*$/, "");
}

function moduleCompletedCount(module: Module): number {
  return module.lessons.filter((l) => isLessonComplete(l.id)).length;
}

function isModuleComplete(module: Module): boolean {
  return moduleCompletedCount(module) === module.lessons.length;
}

function nextModule(module: Module): Module | undefined {
  return course.modules[course.modules.indexOf(module) + 1];
}

function nextLessonInModule(lesson: Lesson): Lesson | undefined {
  const module = moduleOf(lesson);
  return module.lessons[module.lessons.indexOf(lesson) + 1];
}

function isLastLessonOfModule(lesson: Lesson): boolean {
  const module = moduleOf(lesson);
  return module.lessons[module.lessons.length - 1]?.id === lesson.id;
}

function stepsFor(lesson: Lesson): Step[] {
  return buildLessonSteps(lesson, { includeFeedback: isRegistered() && isLastLessonOfModule(lesson) });
}

/** Where "Continue" on the module overview should take the learner. */
function currentModule(): Module {
  const last = lastPosition();
  const lastLesson = last ? findLesson(course, last.lessonId) : undefined;
  if (lastLesson && !isModuleComplete(moduleOf(lastLesson))) return moduleOf(lastLesson);
  return course.modules.find((m) => !isModuleComplete(m)) ?? course.modules[0];
}

/** Resume a module where the learner left it, or start it from its introduction. */
function routeIntoModule(module: Module): Route {
  const pos = modulePosition(module.id);
  if (pos && findLesson(course, pos.lessonId)) return { view: "lesson", lessonId: pos.lessonId, step: pos.step };
  return { view: "module", moduleId: module.id, step: 0 };
}

function progressPercent(done: number, total: number): number {
  return total === 0 ? 0 : Math.round((done / total) * 100);
}

// ---------------------------------------------------------------------------
// Rendering

function render() {
  flushVideoWatchStats();
  videoController.destroy();
  document.querySelectorAll(".checkpoint-overlay").forEach((el) => el.remove());

  const route = parseRoute();
  let body = "";
  let topbar = renderTopbar(route);
  let analyticsPath = route.view as string;
  let analyticsTitle = "";

  switch (route.view) {
    case "welcome":
      body = renderWelcome();
      topbar = "";
      analyticsTitle = "Welcome";
      break;
    case "access":
      body = renderAccess();
      analyticsTitle = "Register or continue as a guest";
      break;
    case "modules":
      body = renderModules();
      analyticsTitle = "Modules";
      break;
    case "module": {
      const module = course.modules.find((m) => m.id === route.moduleId)!;
      body = renderModuleStart(module, route.step);
      analyticsPath = `module/${module.id}/${route.step === 0 ? "intro" : "pre-test"}`;
      analyticsTitle = module.title;
      break;
    }
    case "lesson": {
      const lesson = findLesson(course, route.lessonId)!;
      const steps = stepsFor(lesson);
      const index = Math.min(route.step, steps.length - 1);
      savePosition(moduleOf(lesson).id, { lessonId: lesson.id, step: index });
      body = renderLessonStep(lesson, steps, index);
      analyticsPath = `lesson/${lesson.id}/step-${index + 1}-${steps[index].kind}`;
      analyticsTitle = `${lesson.title} — ${STEP_LABELS[steps[index].kind]}`;
      break;
    }
    case "materials": {
      const module = course.modules.find((m) => m.id === route.moduleId)!;
      body = renderMaterialsPage(module);
      analyticsPath = `materials/${module.id}`;
      analyticsTitle = `Materials — ${module.title}`;
      break;
    }
    case "certificate":
      body = renderCertificatePage();
      analyticsTitle = "Certificate";
      break;
    case "impact":
      body = renderImpactSurvey();
      analyticsTitle = "Course impact questions";
      break;
  }

  const notice = pendingNotice ? `<p class="notice">${escapeHtml(pendingNotice)}</p>` : "";
  pendingNotice = null;

  app.innerHTML = `
    <div class="shell shell-${route.view}">
      ${topbar}
      <main class="stage">
        ${notice}
        ${body}
      </main>
      ${route.view === "welcome" ? "" : renderFooter()}
    </div>
  `;
  window.scrollTo(0, 0);
  trackView(analyticsPath, analyticsTitle);
  bindCommon();

  if (route.view === "lesson") {
    const lesson = findLesson(course, route.lessonId)!;
    const steps = stepsFor(lesson);
    const index = Math.min(route.step, steps.length - 1);
    bindLessonStep(lesson, steps, index);
  }
}

function renderTopbar(route: Route): string {
  const participant = getParticipant();
  let position = "";
  let back = "";
  if (route.view === "lesson") {
    const lesson = findLesson(course, route.lessonId)!;
    const module = moduleOf(lesson);
    position = `Module ${moduleNumber(module)} · Lesson ${escapeHtml(lessonNumber(lesson))} of ${module.lessons.length}`;
    back = `<a class="topbar-back" href="#/modules">← All modules</a>`;
  } else if (route.view === "module" || route.view === "materials") {
    const module = course.modules.find((m) => m.id === route.moduleId)!;
    position = `Module ${moduleNumber(module)} of ${course.modules.length}`;
    back = `<a class="topbar-back" href="#/modules">← All modules</a>`;
  } else if (route.view === "certificate" || route.view === "impact") {
    back = `<a class="topbar-back" href="#/modules">← All modules</a>`;
  }
  return `
    <header class="topbar">
      <a class="topbar-brand" href="#/modules" aria-label="AGRI-TOUR — all modules">
        <img src="${BASE_URL}agritour-logo.jpg" alt="" class="topbar-logo" />
      </a>
      <div class="topbar-nav">
        ${back}
        ${position ? `<span class="topbar-position">${position}</span>` : ""}
      </div>
      <div class="topbar-user">
        ${
          participant
            ? `<span class="topbar-name" title="${escapeAttr(participant.email)}">${escapeHtml(participant.name)}</span>`
            : `<button type="button" class="link-button" data-open-registration>Guest · Register</button>`
        }
      </div>
    </header>
  `;
}

function renderFooter(): string {
  return `
    <footer class="site-footer">
      <img src="${BASE_URL}eu-cofunded.webp" alt="Co-funded by the European Union" class="eu-badge eu-badge-small" />
      <p class="footer-disclaimer">${escapeHtml(EU_DISCLAIMER)}</p>
    </footer>
  `;
}

/** Bottom bar with an optional "Back" link and one main button (sticky at the bottom on phones). */
function actionBar(main: string, backHref?: string, extra = ""): string {
  return `
    <div class="action-bar">
      ${backHref ? `<a class="back-link" href="${escapeAttr(backHref)}">← Back</a>` : "<span></span>"}
      <div class="action-bar-main">${extra}${main}</div>
    </div>
  `;
}

function primaryLink(href: string, label: string): string {
  return `<a class="primary-button" href="${escapeAttr(href)}">${escapeHtml(label)}</a>`;
}

// --- Screen 1: welcome -------------------------------------------------------

function renderWelcome(): string {
  return `
    <section class="welcome">
      <img src="${BASE_URL}agritour-logo.jpg" alt="AGRI-TOUR" class="welcome-logo" />
      <h1>${escapeHtml(course.title)}</h1>
      <p class="welcome-lead">A free online course in ${course.modules.length} modules on food, culture and rural
      tourism, prepared with universities in Fiji, Samoa and Vanuatu.</p>
      <button type="button" class="primary-button primary-large" data-start-course>Start the course</button>
      <div class="eu-block">
        <img src="${BASE_URL}eu-cofunded.webp" alt="Co-funded by the European Union" class="eu-badge eu-badge-large" />
        <p class="eu-project">${escapeHtml(PROJECT_TITLE)}</p>
        <p class="eu-disclaimer">${escapeHtml(EU_DISCLAIMER)}</p>
      </div>
    </section>
  `;
}

// --- Screen 2: register or continue as a guest ------------------------------

function renderAccess(): string {
  const participant = getParticipant();
  if (participant) {
    return `
      <section class="access">
        <h1>Welcome back, ${escapeHtml(participant.name)}</h1>
        <p>You are registered${participant.emailVerified ? "" : " — please confirm your email to unlock the module tests"}.</p>
        ${actionBar(primaryLink("#/modules", "Go to the modules"))}
      </section>
    `;
  }
  return `
    <section class="access">
      <h1>How would you like to take the course?</h1>
      <div class="access-options">
        <div class="access-card access-recommended">
          <span class="badge">Recommended</span>
          <h2>Register as a student</h2>
          <div class="certificate-box">
            <strong>🎓 Get your free certificate</strong>
            <p>Pass the module tests and receive a certificate of completion from the AGRI-TOUR project,
            co-funded by the European Union.</p>
          </div>
          <ul class="access-benefits">
            <li>Your progress is saved and sent to the project</li>
            <li>Access to the module tests and written-summary feedback</li>
          </ul>
          <button type="button" class="primary-button" data-open-registration>Register and get the certificate</button>
        </div>
        <div class="access-card access-guest">
          <h2>Continue as a guest</h2>
          <p>Watch the lessons and read the materials without a certificate. You can register later at any time.</p>
          <button type="button" class="secondary-button" data-continue-guest>Continue as a guest</button>
        </div>
      </div>
    </section>
  `;
}

// --- Screen 3: modules -------------------------------------------------------

function renderModules(): string {
  const participant = getParticipant();
  const current = currentModule();
  const anyProgress = completionCount() > 0 || lastPosition() !== undefined;
  const cards = course.modules
    .map((m) => {
      const done = moduleCompletedCount(m);
      const total = m.lessons.length;
      const complete = done === total;
      const isCurrent = m === current && !complete;
      const status = complete
        ? "✓ Completed"
        : isCurrent && (done > 0 || modulePosition(m.id))
          ? `Continue here – ${done} of ${total} lessons`
          : `${total} lessons`;
      return `
        <li>
          <a class="module-card ${isCurrent ? "module-card-current" : ""} ${complete ? "module-card-done" : ""}"
             href="${routeHash(routeIntoModule(m))}">
            <span class="module-card-number">Module ${moduleNumber(m)}</span>
            <span class="module-card-title">${escapeHtml(shortModuleTitle(m))}</span>
            <span class="module-card-owner">Lead partner: ${escapeHtml(m.owner)}</span>
            <span class="progress-bar"><span class="progress-bar-fill" style="width:${progressPercent(done, total)}%"></span></span>
            <span class="module-card-status">${status}</span>
          </a>
        </li>
      `;
    })
    .join("");

  const earned = participant && isCertificateEarned(course);
  const impactPending = participant && earned && !getSurvey("course");
  const accountBox = participant
    ? `
      <div class="account-strip">
        <span>Signed in as <strong>${escapeHtml(participant.name)}</strong>${
          participant.emailVerified ? "" : " · <em>email not yet confirmed</em>"
        }</span>
        <span class="account-strip-actions">
          ${needsProfile() ? `<button type="button" class="link-button" data-complete-profile>Complete your profile</button>` : ""}
          <a href="#/certificate">🎓 My certificate</a>
          <button type="button" class="link-button" data-switch-guest>Sign out</button>
        </span>
      </div>`
    : `
      <div class="account-strip">
        <span>You are browsing as a guest — register to take the tests and get the certificate.</span>
        <button type="button" class="link-button" data-open-registration>Register</button>
      </div>`;

  return `
    <section class="modules-page">
      <h1>Your modules</h1>
      <p class="modules-progress">${completionCount()} of ${lessons.length} lessons completed</p>
      ${accountBox}
      ${
        impactPending
          ? `<div class="notice">You completed the course — please answer 3 short questions about it.
             <a href="#/impact">Answer now</a></div>`
          : ""
      }
      <ul class="module-cards">${cards}</ul>
      ${actionBar(
        primaryLink(
          routeHash(routeIntoModule(current)),
          `${anyProgress ? "Continue" : "Start"} Module ${moduleNumber(current)}`,
        ),
      )}
    </section>
  `;
}

// --- Module start: introduction + pre-test -----------------------------------

function pretestPending(module: Module): boolean {
  const test = testLessonOf(module);
  return (
    isRegistered() &&
    pretestQuestions(module).length > 0 &&
    !getPretest(module.id) &&
    !!test &&
    getTestAttempts(test.id).length === 0 &&
    getQuizScore(test.id) === undefined
  );
}

function renderModuleStart(module: Module, step: number): string {
  const first = module.lessons[0];
  const firstLessonHref = routeHash({ view: "lesson", lessonId: first.id, step: 0 });
  if (step === 0) {
    const pending = pretestPending(module);
    return `
      <section class="step-card module-start">
        <p class="kicker">Module ${moduleNumber(module)} of ${course.modules.length} · Lead partner: ${escapeHtml(module.owner)}</p>
        <h1>${escapeHtml(shortModuleTitle(module))}</h1>
        <p class="module-intro-text">${escapeHtml(module.intro)}</p>
        <p class="muted">${module.lessons.length} lessons${testLessonOf(module) ? ", ending with a 10-question module test" : ""}.</p>
        ${
          pending
            ? `<p class="hint">Before you start: ${pretestQuestions(module).length} quick questions (not graded) to see
               what you already know. You'll meet them again in the module test.</p>`
            : ""
        }
        ${renderDownloads(module)}
      </section>
      ${actionBar(
        pending
          ? primaryLink(routeHash({ view: "module", moduleId: module.id, step: 1 }), "Start the pre-test")
          : primaryLink(firstLessonHref, `Start Lesson ${lessonNumber(first)}`),
        "#/modules",
      )}
    `;
  }
  if (!pretestPending(module)) {
    return `
      <section class="step-card"><h2>Pre-test done</h2><p>Thank you — let's start the first lesson.</p></section>
      ${actionBar(primaryLink(firstLessonHref, "Start the first lesson"))}
    `;
  }
  return renderChoiceRunner({
    id: `pretest-${module.id}`,
    title: "Pre-test: what do you already know?",
    intro: "Not graded — answer as well as you can, without looking anything up.",
    questions: pretestQuestions(module),
    finishLabel: "Finish the pre-test",
    backHref: routeHash({ view: "module", moduleId: module.id, step: 0 }),
  });
}

function finishPretest(module: Module, answers: AnswerMap) {
  const questions = pretestQuestions(module);
  const { score } = scoreOf(questions, answers);
  savePretest(module.id, { score, answers, takenAt: new Date().toISOString() });
  const participant = getParticipant();
  if (participant) void syncPretest(participant.email, module.id, score, answers);
  trackEvent("pretest-completed", { module: module.id, score });
  pendingNotice = "Pre-test saved — thank you. Now let's start the first lesson.";
  navigate({ view: "lesson", lessonId: module.lessons[0].id, step: 0 });
}

// --- Lesson steps ------------------------------------------------------------

function stepHref(lesson: Lesson, index: number): string {
  return routeHash({ view: "lesson", lessonId: lesson.id, step: index });
}

function renderStepIndicator(steps: Step[], index: number): string {
  const segments = steps
    .map((_, i) => `<span class="step-seg ${i < index ? "done" : i === index ? "current" : ""}"></span>`)
    .join("");
  return `
    <div class="step-indicator" aria-label="Step ${index + 1} of ${steps.length}">
      <div class="step-segments">${segments}</div>
      <p>Step ${index + 1} of ${steps.length} · ${STEP_LABELS[steps[index].kind]}</p>
    </div>
  `;
}

function renderLessonStep(lesson: Lesson, steps: Step[], index: number): string {
  const step = steps[index];
  const prev = index > 0 ? stepHref(lesson, index - 1) : undefined;
  const next = stepHref(lesson, index + 1);
  const header = `${renderStepIndicator(steps, index)}<h1 class="lesson-title">${escapeHtml(lesson.title)}</h1>`;

  switch (step.kind) {
    case "video":
      return `
        ${header}
        <div class="video-embed"><div id="yt-player"></div></div>
        <div class="video-status" data-video-status>${renderVideoStatus(lesson)}</div>
        ${index === 0 ? renderPodcast(lesson) : ""}
        ${actionBar(primaryLink(next, "Continue"), prev ?? routeHash({ view: "modules" }))}
      `;
    case "reading":
      return `
        ${header}
        <section class="step-card lesson-content">${step.html}</section>
        ${index === 0 ? renderPodcast(lesson) : ""}
        ${actionBar(primaryLink(next, "Continue"), prev)}
      `;
    case "quick-check": {
      const answered = getMicroQuizAnswer(step.question.id) !== undefined;
      return `
        ${header}
        <section class="step-card">${renderMicroQuiz(step.question)}</section>
        ${actionBar(
          answered
            ? primaryLink(next, "Continue")
            : `<button type="button" class="primary-button" data-micro-quiz-submit-main>Check answer</button>`,
          prev,
        )}
      `;
    }
    case "summary":
      return `
        ${header}
        <section class="step-card">${renderAiSummarySection(lesson)}</section>
        ${actionBar(
          primaryLink(next, isLessonComplete(lesson.id) || !isFullyVerified() ? "Continue" : "Continue without submitting"),
          prev,
        )}
      `;
    case "test":
      return `${header}${renderTestStep(lesson, next, prev)}`;
    case "feedback":
      return `${header}${renderFeedbackStep(lesson, next, prev)}`;
    case "complete":
      return `${header}${renderCompleteStep(lesson, prev)}`;
  }
}

function bindLessonStep(lesson: Lesson, steps: Step[], index: number) {
  const step = steps[index];
  if (step.kind === "video") void mountLessonVideo(lesson);

  if (step.kind === "quick-check") {
    const submit = () => {
      const container = app.querySelector<HTMLElement>("[data-micro-quiz]")!;
      const selected = container.querySelector<HTMLInputElement>("input[type=radio]:checked");
      if (!selected) {
        container.querySelector(".micro-quiz-question")?.classList.add("needs-answer");
        return;
      }
      saveMicroQuizAnswer(step.question.id, Number(selected.value));
      trackEvent("quick-check-answered", { lesson: lesson.id, correct: Number(selected.value) === step.question.correctIndex });
      render();
    };
    app.querySelector("[data-micro-quiz-submit-main]")?.addEventListener("click", submit);
  }

  if (step.kind === "summary") {
    app.querySelector<HTMLButtonElement>("[data-ai-summary-submit]")?.addEventListener("click", () => {
      void handleAiSummarySubmit(lesson);
    });
  }

  if (step.kind === "test") {
    app.querySelector("[data-start-test]")?.addEventListener("click", () => {
      activeTests.add(lesson.id);
      runners.delete(`test-${lesson.id}`);
      render();
    });
  }

  if (step.kind === "complete") {
    app.querySelector("[data-complete-and-next]")?.addEventListener("click", (e) => {
      const target = (e.currentTarget as HTMLElement).dataset.target!;
      completeLesson(lesson.id);
      window.location.hash = target;
    });
  }
}

// --- Module test (one question per screen) ----------------------------------

function renderTestStep(lesson: Lesson, next: string, prev?: string): string {
  if (!isRegistered()) {
    return `
      ${renderRegistrationGate(
        "Module test",
        "The module tests are for registered participants: your result is saved, counts towards the certificate " +
          "and helps the project measure what learners gain. Registration takes a minute and brings you back here.",
        "Register to take the test",
      )}
      ${actionBar(primaryLink(next, "Skip the test for now"), prev)}
    `;
  }
  if (!isFullyVerified()) {
    return `
      <section class="step-card progress-gate">
        <h2>Confirm your email to take the test</h2>
        <p>We sent a confirmation link to <strong>${escapeHtml(getParticipant()!.email)}</strong>. Open it on this
        device and you will come back to this step with the test unlocked.</p>
        <button type="button" class="secondary-button" data-resend-verification>Send the email again</button>
      </section>
      ${actionBar(primaryLink(next, "Skip the test for now"), prev)}
    `;
  }

  const quiz = lesson.quiz!;
  const attempts = getTestAttempts(lesson.id);
  const lastScore = getQuizScore(lesson.id);
  if (!activeTests.has(lesson.id) && lastScore !== undefined) {
    const passed = lastScore >= PASS_SCORE;
    const best = Math.max(lastScore, ...attempts.map((a) => a.score));
    return `
      <section class="step-card test-result ${passed ? "passed" : "failed"}">
        <h2>${passed ? "✓ Test passed" : "Not passed yet"}</h2>
        <p class="test-score">Your last score: <strong>${lastScore}%</strong>${
          attempts.length > 1 ? ` · best ${best}% · ${attempts.length} attempts` : ""
        }</p>
        <p>${
          passed
            ? "Well done — this module counts towards your certificate."
            : `You need ${PASS_SCORE}% to pass. Review the lessons linked to the questions you missed and try again.`
        }</p>
        <button type="button" class="secondary-button" data-start-test>Take the test again</button>
      </section>
      ${actionBar(primaryLink(next, "Continue"), prev)}
    `;
  }
  if (!activeTests.has(lesson.id)) {
    return `
      <section class="step-card">
        <h2>Module test</h2>
        <p>${quiz.questions.length} multiple-choice questions, one at a time. Pass mark: ${PASS_SCORE}%
        (${Math.ceil((quiz.questions.length * PASS_SCORE) / 100)} correct answers). You can retake the test.</p>
      </section>
      ${actionBar(`<button type="button" class="primary-button" data-start-test>Start the test</button>`, prev)}
    `;
  }
  return renderChoiceRunner({
    id: `test-${lesson.id}`,
    title: "Module test",
    questions: quiz.questions,
    finishLabel: "Submit the test",
  });
}

function finishTest(lesson: Lesson, answers: AnswerMap) {
  const questions = lesson.quiz!.questions;
  const { correct, score } = scoreOf(questions, answers);
  const passed = score >= PASS_SCORE;
  recordQuizScore(lesson.id, score);
  addTestAttempt(lesson.id, { score, answers, attemptedAt: new Date().toISOString() });
  if (passed) markLessonComplete(lesson.id);
  activeTests.delete(lesson.id);
  trackEvent("test-submitted", { module: moduleOf(lesson).id, score, passed });
  const participant = getParticipant();
  if (participant) {
    void syncProgress(participant.email, lesson.id, { completed: passed, quizScore: score });
    void syncTestAttempt(participant.email, lesson.id, score, passed, answers);
  }
  pendingNotice = `Test submitted: ${correct} of ${questions.length} correct (${score}%).`;
  render();
}

// --- Module feedback (quality questions) ------------------------------------

function renderFeedbackStep(lesson: Lesson, next: string, prev?: string): string {
  const module = moduleOf(lesson);
  const scope = `module:${module.id}`;
  if (getSurvey(scope)) {
    return `
      <section class="step-card"><h2>Thank you for your feedback</h2>
      <p>Your answers about this module have been saved.</p></section>
      ${actionBar(primaryLink(next, "Continue"), prev)}
    `;
  }
  return renderLikertRunner({
    id: `quality-${module.id}`,
    title: "How was this module?",
    intro: "5 short statements — tell us how much you agree. Your answers help improve the course.",
    items: QUALITY_QUESTIONS,
    commentPrompt: "Anything else you would like to tell us about this module? (optional)",
    finishLabel: "Send my feedback",
  });
}

function finishQualitySurvey(module: Module, values: Record<string, number>, comment: string) {
  const scope = `module:${module.id}`;
  saveSurvey(scope, { values, comment, answeredAt: new Date().toISOString() });
  const participant = getParticipant();
  if (participant) void syncSurvey(participant.email, scope, values, comment);
  trackEvent("feedback-sent", { module: module.id });
  render();
}

// --- Lesson completion -------------------------------------------------------

function renderCompleteStep(lesson: Lesson, prev?: string): string {
  const module = moduleOf(lesson);
  const nextLesson = nextLessonInModule(lesson);
  const nextMod = nextModule(module);
  const materialsLink =
    module.supplementaryMaterials.length > 0 || module.references.length > 0
      ? `<a class="secondary-link" href="#/materials/${module.id}">Downloads and supplementary materials (optional)</a>`
      : "";
  const aiPending = Boolean(lesson.aiSummaryPrompt) && !lesson.quiz && isFullyVerified() && !isLessonComplete(lesson.id);
  const hasTest = Boolean(lesson.quiz);
  const done = isLessonComplete(lesson.id);

  let targetHash: string;
  let targetLabel: string;
  if (nextLesson) {
    targetHash = routeHash({ view: "lesson", lessonId: nextLesson.id, step: 0 });
    targetLabel = nextLesson.title;
  } else if (isRegistered() && isCertificateEarned(course) && !getSurvey("course")) {
    targetHash = "#/impact";
    targetLabel = "3 final questions about the course";
  } else if (nextMod) {
    targetHash = routeHash(routeIntoModule(nextMod));
    targetLabel = `Module ${moduleNumber(nextMod)}: ${shortModuleTitle(nextMod)}`;
  } else {
    targetHash = isRegistered() ? "#/certificate" : "#/modules";
    targetLabel = isRegistered() ? "Your certificate" : "All modules";
  }

  let heading = "✓ You reached the end of this lesson";
  let text = "";
  let mainButton: string;
  if (hasTest || !nextLesson) {
    heading = isModuleComplete(module) || (hasTest && done) ? `🎉 Module ${moduleNumber(module)} completed` : `End of Module ${moduleNumber(module)}`;
    if (hasTest && !done) {
      text = isFullyVerified()
        ? `The module test is not passed yet (pass mark ${PASS_SCORE}%). You can go back and try again, or move on and return later.`
        : "Register and pass the module test to count this module towards your certificate.";
    }
    mainButton = `<button type="button" class="primary-button" data-complete-and-next data-target="${escapeAttr(targetHash)}">${
      nextLesson ? "Go to the next lesson" : nextMod && targetHash !== "#/impact" ? `Go to Module ${moduleNumber(nextMod)}` : "Continue"
    }</button>`;
    if (hasTest) {
      // A test lesson is completed by passing the test, not by this button.
      mainButton = primaryLink(targetHash, nextMod && targetHash !== "#/impact" ? `Go to Module ${moduleNumber(nextMod)}` : "Continue");
    }
  } else if (aiPending) {
    text = "This lesson is marked as completed once your written summary is accepted — you can go back to it at any time.";
    mainButton = primaryLink(targetHash, "Go to the next lesson");
  } else {
    mainButton = `<button type="button" class="primary-button" data-complete-and-next data-target="${escapeAttr(targetHash)}">${
      done ? "Go to the next lesson" : "Mark as completed and go to the next lesson"
    }</button>`;
  }

  return `
    <section class="step-card complete-step">
      <h2>${heading}</h2>
      ${text ? `<p>${escapeHtml(text)}</p>` : ""}
      <p class="next-up">Next: <strong>${escapeHtml(targetLabel)}</strong></p>
      ${materialsLink}
    </section>
    ${actionBar(mainButton, prev)}
  `;
}

function completeLesson(lessonId: string) {
  if (isLessonComplete(lessonId)) return;
  markLessonComplete(lessonId);
  trackEvent("lesson-completed", { lesson: lessonId });
  const participant = getParticipant();
  if (participant) void syncProgress(participant.email, lessonId, { completed: true });
}

// --- One-question-at-a-time runners -----------------------------------------

interface ChoiceRunnerSpec {
  id: string;
  title: string;
  intro?: string;
  questions: QuizQuestion[];
  finishLabel: string;
  backHref?: string;
}

function runnerState(id: string) {
  let state = runners.get(id);
  if (!state) {
    state = { index: 0, answers: {} };
    runners.set(id, state);
  }
  return state;
}

function renderChoiceRunner(spec: ChoiceRunnerSpec): string {
  const state = runnerState(spec.id);
  const q = spec.questions[state.index];
  const last = state.index === spec.questions.length - 1;
  const selected = state.answers[q.id];
  return `
    <section class="step-card runner" data-runner="${escapeAttr(spec.id)}" data-runner-type="choice">
      <p class="kicker">${escapeHtml(spec.title)} · Question ${state.index + 1} of ${spec.questions.length}</p>
      ${state.index === 0 && spec.intro ? `<p class="hint">${escapeHtml(spec.intro)}</p>` : ""}
      <fieldset class="choice-question">
        <legend>${escapeHtml(q.question)}</legend>
        ${q.options
          .map(
            (opt, i) => `
          <label class="choice-option">
            <input type="radio" name="runner-answer" value="${i}" ${selected === i ? "checked" : ""} />
            <span>${escapeHtml(opt)}</span>
          </label>`,
          )
          .join("")}
      </fieldset>
    </section>
    <div class="action-bar">
      ${
        state.index > 0
          ? `<button type="button" class="back-link" data-runner-back>← Previous question</button>`
          : spec.backHref
            ? `<a class="back-link" href="${escapeAttr(spec.backHref)}">← Back</a>`
            : "<span></span>"
      }
      <div class="action-bar-main">
        <button type="button" class="primary-button" data-runner-next ${selected === undefined ? "disabled" : ""}>
          ${last ? escapeHtml(spec.finishLabel) : "Next question"}
        </button>
      </div>
    </div>
  `;
}

interface LikertRunnerSpec {
  id: string;
  title: string;
  intro?: string;
  items: LikertItem[];
  commentPrompt?: string;
  followUpConsent?: boolean;
  finishLabel: string;
}

/** Likert statements one per screen; a final screen for an optional comment (and follow-up consent). */
function renderLikertRunner(spec: LikertRunnerSpec): string {
  const state = runnerState(spec.id);
  const onFinalScreen = state.index >= spec.items.length;
  if (onFinalScreen) {
    return `
      <section class="step-card runner" data-runner="${escapeAttr(spec.id)}" data-runner-type="likert-final">
        <p class="kicker">${escapeHtml(spec.title)} · Last step</p>
        ${
          spec.commentPrompt
            ? `<label class="registration-field">${escapeHtml(spec.commentPrompt)}
                 <textarea data-runner-comment rows="4" maxlength="1500"></textarea></label>`
            : ""
        }
        ${
          spec.followUpConsent
            ? `<label class="registration-checkbox"><input type="checkbox" data-runner-followup />
               You may email me once in about three months to ask whether I have applied what I learned.</label>`
            : ""
        }
      </section>
      <div class="action-bar">
        <button type="button" class="back-link" data-runner-back>← Previous</button>
        <div class="action-bar-main">
          <button type="button" class="primary-button" data-runner-finish>${escapeHtml(spec.finishLabel)}</button>
        </div>
      </div>
    `;
  }
  const item = spec.items[state.index];
  const selected = state.answers[item.id];
  return `
    <section class="step-card runner" data-runner="${escapeAttr(spec.id)}" data-runner-type="likert">
      <p class="kicker">${escapeHtml(spec.title)} · ${state.index + 1} of ${spec.items.length}</p>
      ${state.index === 0 && spec.intro ? `<p class="hint">${escapeHtml(spec.intro)}</p>` : ""}
      <fieldset class="choice-question">
        <legend>${escapeHtml(item.text)}</legend>
        <div class="likert">
          ${LIKERT_LABELS.map(
            (label, i) => `
            <label class="likert-option">
              <input type="radio" name="runner-answer" value="${i + 1}" ${selected === i + 1 ? "checked" : ""} />
              <span class="likert-value">${i + 1}</span>
              <span class="likert-label">${escapeHtml(label)}</span>
            </label>`,
          ).join("")}
        </div>
      </fieldset>
    </section>
    <div class="action-bar">
      ${state.index > 0 ? `<button type="button" class="back-link" data-runner-back>← Previous</button>` : "<span></span>"}
      <div class="action-bar-main">
        <button type="button" class="primary-button" data-runner-next ${selected === undefined ? "disabled" : ""}>Next</button>
      </div>
    </div>
  `;
}

function bindRunner() {
  const root = app.querySelector<HTMLElement>("[data-runner]");
  if (!root) return;
  const id = root.dataset.runner!;
  const type = root.dataset.runnerType!;
  const state = runnerState(id);
  const nextBtn = app.querySelector<HTMLButtonElement>("[data-runner-next]");

  root.querySelectorAll<HTMLInputElement>('input[name="runner-answer"]').forEach((input) => {
    input.addEventListener("change", () => {
      if (nextBtn) nextBtn.disabled = false;
    });
  });

  app.querySelector("[data-runner-back]")?.addEventListener("click", () => {
    state.index = Math.max(0, state.index - 1);
    render();
  });

  nextBtn?.addEventListener("click", () => {
    const chosen = root.querySelector<HTMLInputElement>('input[name="runner-answer"]:checked');
    if (!chosen) return;
    const spec = runnerSpecFor(id);
    if (!spec) return;
    if (type === "choice" && "questions" in spec) {
      const q = spec.questions[state.index];
      state.answers[q.id] = Number(chosen.value);
      if (state.index < spec.questions.length - 1) {
        state.index += 1;
        render();
        return;
      }
      const answers: AnswerMap = {};
      for (const question of spec.questions) {
        const sel = state.answers[question.id];
        answers[question.id] = { selected: sel, correct: sel === question.correctIndex };
      }
      runners.delete(id);
      spec.onFinish(answers);
    } else if (type === "likert" && "items" in spec) {
      state.answers[spec.items[state.index].id] = Number(chosen.value);
      state.index += 1;
      render();
    }
  });

  app.querySelector("[data-runner-finish]")?.addEventListener("click", () => {
    const spec = runnerSpecFor(id);
    if (!spec || !("items" in spec)) return;
    const comment = app.querySelector<HTMLTextAreaElement>("[data-runner-comment]")?.value.trim() ?? "";
    const followUp = app.querySelector<HTMLInputElement>("[data-runner-followup]")?.checked ?? false;
    const values = { ...state.answers };
    runners.delete(id);
    spec.onFinish(values, comment, followUp);
  });
}

/** Maps a runner id back to its questions and what happens when it is finished. */
function runnerSpecFor(
  id: string,
):
  | { questions: QuizQuestion[]; onFinish: (answers: AnswerMap) => void }
  | { items: LikertItem[]; onFinish: (values: Record<string, number>, comment: string, followUp: boolean) => void }
  | undefined {
  const [kind, ...rest] = id.split("-");
  const key = rest.join("-");
  if (kind === "pretest") {
    const module = course.modules.find((m) => m.id === key)!;
    return { questions: pretestQuestions(module), onFinish: (a: AnswerMap) => finishPretest(module, a) };
  }
  if (kind === "test") {
    const lesson = findLesson(course, key)!;
    return { questions: lesson.quiz!.questions, onFinish: (a: AnswerMap) => finishTest(lesson, a) };
  }
  if (kind === "quality") {
    const module = course.modules.find((m) => m.id === key)!;
    return { items: QUALITY_QUESTIONS, onFinish: (v: Record<string, number>, c: string) => finishQualitySurvey(module, v, c) };
  }
  if (kind === "impact") {
    return { items: IMPACT_QUESTIONS, onFinish: (v: Record<string, number>, c: string, f: boolean) => finishImpactSurvey(v, c, f) };
  }
  return undefined;
}

// --- End of course: impact questions ----------------------------------------

function renderImpactSurvey(): string {
  if (!isRegistered()) {
    return `<section class="step-card"><h2>Course feedback</h2><p>These questions are for registered participants.</p></section>
      ${actionBar(primaryLink("#/modules", "Back to the modules"))}`;
  }
  if (getSurvey("course")) {
    return `<section class="step-card"><h2>Thank you!</h2><p>Your answers about the course have been saved.</p></section>
      ${actionBar(primaryLink("#/certificate", "See your certificate"))}`;
  }
  return renderLikertRunner({
    id: "impact-course",
    title: "What did the course change for you?",
    intro: "3 statements about the whole course — tell us how much you agree.",
    items: IMPACT_QUESTIONS,
    commentPrompt: "Is there anything you would like to add? (optional)",
    followUpConsent: true,
    finishLabel: "Send and see my certificate",
  });
}

function finishImpactSurvey(values: Record<string, number>, comment: string, followUp: boolean) {
  saveSurvey("course", { values, comment, answeredAt: new Date().toISOString() });
  const participant = getParticipant();
  if (participant) void syncSurvey(participant.email, "course", values, comment, followUp);
  trackEvent("impact-sent", { followUp });
  navigate({ view: "certificate" });
}

// --- Supplementary materials and certificate ---------------------------------

/** Podcast episodes that exist, by lesson id — written by scripts/build-podcasts.mjs. */
const podcasts: Record<string, { hash: string; seconds: number } | undefined> = podcastList;

function podcastUrl(lessonId: string, ext: "mp3" | "txt"): string {
  // The hash makes browsers fetch a regenerated episode instead of a cached one.
  return `${import.meta.env.BASE_URL}podcasts/${lessonId}.${ext}?v=${podcasts[lessonId]?.hash ?? ""}`;
}

function podcastMinutes(lessonId: string): number {
  return Math.max(1, Math.round((podcasts[lessonId]?.seconds ?? 0) / 60));
}

/** Audio version of the lesson, offered on its first step. Nothing is loaded until the learner presses play. */
function renderPodcast(lesson: Lesson): string {
  if (!podcasts[lesson.id]) return "";
  const file = `agri-tour-${lesson.id}-podcast`;
  return `
    <section class="downloads podcast" aria-labelledby="podcast-title">
      <h2 id="podcast-title">Listen to this lesson (${podcastMinutes(lesson.id)} min)</h2>
      <p>A short podcast with the main ideas. The voices are AI-generated.</p>
      <audio controls preload="none" src="${podcastUrl(lesson.id, "mp3")}" data-podcast="${lesson.id}"></audio>
      <p class="podcast-links">
        <a href="${podcastUrl(lesson.id, "mp3")}" download="${file}.mp3" data-download="${lesson.id}-podcast">Download (MP3)</a>
        <a href="${podcastUrl(lesson.id, "txt")}" target="_blank" rel="noopener">Read the transcript</a>
      </p>
    </section>
  `;
}

/** Offline PDFs built from the course content by scripts/build-downloads.mjs. */
function renderDownloads(module: Module): string {
  const item = (kind: "lessons" | "materials", label: string) => {
    const file = `agri-tour-${module.id}-${kind}.pdf`;
    return `<li><a href="${import.meta.env.BASE_URL}downloads/${file}" download="${file}" data-download="${module.id}-${kind}">${label}</a></li>`;
  };
  return `
    <section class="downloads" aria-labelledby="downloads-title">
      <h2 id="downloads-title">Study offline</h2>
      <p>Download these files while you are connected and use them without internet.</p>
      <ul>
        ${item("lessons", "Lesson texts (PDF)")}
        ${item("materials", "Worksheets and materials (PDF)")}
        ${module.lessons
          .filter((l) => podcasts[l.id])
          .map(
            (l) =>
              `<li><a href="${podcastUrl(l.id, "mp3")}" download="agri-tour-${l.id}-podcast.mp3" data-download="${l.id}-podcast">Podcast ${escapeHtml(lessonNumber(l))} (MP3, ${podcastMinutes(l.id)} min)</a></li>`,
          )
          .join("")}
      </ul>
    </section>
  `;
}

function renderMaterialsPage(module: Module): string {
  const pos = modulePosition(module.id);
  const backHref = pos ? routeHash({ view: "lesson", lessonId: pos.lessonId, step: pos.step }) : "#/modules";
  return `
    <section class="materials-page">
      <p class="kicker">Module ${moduleNumber(module)} · optional</p>
      <h1>Supplementary materials</h1>
      ${renderDownloads(module)}
      ${
        module.supplementaryMaterials.length > 0
          ? `<ul class="materials-list">${module.supplementaryMaterials.map(renderMaterial).join("")}</ul>`
          : "<p>No supplementary materials yet.</p>"
      }
      ${
        module.references.length > 0
          ? `<h2>References</h2><ul class="references-list">${module.references.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>`
          : ""
      }
    </section>
    ${actionBar(primaryLink(backHref, pos ? "Back to the lesson" : "Back to the modules"))}
  `;
}

function renderCertificatePage(): string {
  const participant = getParticipant();
  if (!participant) {
    return `
      ${renderRegistrationGate(
        "Certificate",
        "The certificate is for registered participants who pass every module test.",
        "Register and get the certificate",
      )}
      ${actionBar(primaryLink("#/modules", "Back to the modules"))}
    `;
  }
  const impactLink =
    isCertificateEarned(course) && !getSurvey("course")
      ? `<p class="notice">Before you share it: <a href="#/impact">3 short questions about the course</a>.</p>`
      : "";
  return `${impactLink}${renderCertificateView(course, participant)}${actionBar(primaryLink("#/modules", "Back to the modules"))}`;
}

// ---------------------------------------------------------------------------
// Event binding shared by all screens

function bindCommon() {
  app.querySelector("[data-start-course]")?.addEventListener("click", () => {
    markWelcomeSeen();
    trackEvent("start-course");
    navigate(isRegistered() ? { view: "modules" } : { view: "access" });
  });

  app.querySelector("[data-continue-guest]")?.addEventListener("click", () => {
    markWelcomeSeen();
    trackEvent("continue-as-guest");
    navigate({ view: "modules" });
  });

  app.querySelectorAll<HTMLElement>("[data-open-registration]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const route = parseRoute();
      showRegistrationModal(() => {
        markWelcomeSeen();
        if (route.view === "access" || route.view === "welcome") navigate({ view: "modules" });
        else render();
      });
    });
  });

  app.querySelector("[data-complete-profile]")?.addEventListener("click", () => showRegistrationModal(() => render(), true));

  app.querySelector("[data-switch-guest]")?.addEventListener("click", () => {
    clearParticipant();
    pendingNotice = "You are now browsing as a guest.";
    render();
  });

  app.querySelector("[data-resend-verification]")?.addEventListener("click", async (ev) => {
    const btn = ev.currentTarget as HTMLButtonElement;
    const participant = getParticipant();
    if (!participant) return;
    btn.disabled = true;
    btn.textContent = "Sending…";
    await syncParticipant(participant);
    btn.textContent = "Email sent — check your inbox";
  });

  app.querySelector("[data-print-certificate]")?.addEventListener("click", () => window.print());
  app.querySelector("[data-download-certificate-image]")?.addEventListener("click", () => {
    const participant = getParticipant();
    if (participant) downloadCertificateImage(course.title, participant.name);
  });

  app.querySelectorAll<HTMLTextAreaElement>(".worksheet-form textarea").forEach((textarea) => {
    textarea.addEventListener("blur", () => {
      const form = textarea.closest<HTMLFormElement>("[data-worksheet-id]")!;
      saveWorksheetAnswer(form.dataset.worksheetId!, Number(textarea.dataset.fieldIndex), textarea.value);
    });
  });
  app.querySelectorAll<HTMLAudioElement>("[data-podcast]").forEach((audio) => {
    audio.addEventListener("play", () => trackEvent("podcast-played", { lesson: audio.dataset.podcast! }), { once: true });
  });
  app.querySelectorAll<HTMLAnchorElement>("[data-download]").forEach((a) => {
    a.addEventListener("click", () => trackEvent("file-downloaded", { file: a.dataset.download! }));
  });
  app.querySelectorAll<HTMLButtonElement>("[data-download-worksheet]").forEach((btn) => {
    btn.addEventListener("click", () => downloadWorksheet(btn.dataset.worksheetId!, btn.dataset.worksheetTitle!));
  });
  app.querySelectorAll<HTMLInputElement>("[data-checklist-id]").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      setChecklistItem(checkbox.dataset.checklistId!, Number(checkbox.dataset.itemIndex), checkbox.checked);
    });
  });
  app.querySelectorAll<HTMLButtonElement>("[data-glossary-game-start]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const container = btn.closest<HTMLElement>("[data-glossary-game]")!;
      const material = findMaterialById(container.dataset.gameId!);
      if (material?.glossaryGame) startGlossaryGame(container, material.glossaryGame);
    });
  });

  bindRunner();
}

// ---------------------------------------------------------------------------
// Written summary with AI feedback

async function handleAiSummarySubmit(lesson: Lesson) {
  const section = app.querySelector<HTMLElement>("[data-ai-summary]");
  const participant = getParticipant();
  if (!section || !lesson.aiSummaryPrompt || !participant) return;

  const textarea = section.querySelector<HTMLTextAreaElement>("[data-ai-summary-input]")!;
  const submitBtn = section.querySelector<HTMLButtonElement>("[data-ai-summary-submit]")!;
  const statusEl = section.querySelector<HTMLElement>("[data-ai-summary-status]")!;
  const feedbackEl = section.querySelector<HTMLElement>("[data-ai-summary-feedback]")!;

  const summary = textarea.value.trim();
  if (summary.length < 20) {
    statusEl.textContent = "Write a bit more first — at least a couple of sentences.";
    return;
  }

  saveSummaryDraft(lesson.id, summary);
  submitBtn.disabled = true;
  statusEl.textContent = "Getting feedback…";
  feedbackEl.textContent = "";

  try {
    const { feedback, passed } = await requestSummaryFeedback({
      lessonId: lesson.id,
      lessonTitle: lesson.title,
      prompt: lesson.aiSummaryPrompt,
      summary,
      email: participant.email,
    });
    saveSummaryFeedback(lesson.id, feedback);
    if (passed) {
      completeLesson(lesson.id);
      render();
      return;
    }
    feedbackEl.textContent = feedback;
    statusEl.textContent = "Not quite there yet — revise your summary and try again.";
  } catch (err) {
    statusEl.textContent = "Couldn't get feedback right now — please try again in a moment.";
    console.error("[AGRI-TOUR] AI summary feedback failed:", err);
  } finally {
    submitBtn.disabled = false;
  }
}

function renderRegistrationGate(heading: string, body: string, buttonLabel: string): string {
  return `
    <section class="step-card progress-gate">
      <h2>${escapeHtml(heading)}</h2>
      <p>${escapeHtml(body)}</p>
      <button type="button" data-open-registration class="primary-button">${escapeHtml(buttonLabel)}</button>
    </section>
  `;
}

function renderAiSummarySection(lesson: Lesson): string {
  if (!isFullyVerified()) {
    return `
      <div class="ai-summary">
        <h2>Write a short summary</h2>
        <p class="ai-summary-prompt">${escapeHtml(lesson.aiSummaryPrompt!)}</p>
        <p>Registered participants write a short summary of each lesson and receive personal feedback; the lesson is
        marked complete once the summary shows real understanding.</p>
        <button type="button" data-open-registration class="secondary-button">${
          isRegistered() ? "Confirm your email to try it" : "Register to try it"
        }</button>
      </div>
    `;
  }

  if (isLessonComplete(lesson.id)) {
    const feedback = getSummaryFeedback(lesson.id);
    return `
      <div class="ai-summary ai-summary-done" data-ai-summary>
        <h2>✓ Summary accepted</h2>
        <p class="ai-summary-prompt">Your summary was reviewed and this lesson was marked complete — nice work.</p>
        ${feedback ? `<div class="ai-summary-feedback">${escapeHtml(feedback)}</div>` : ""}
      </div>
    `;
  }

  const saved = getSummaryDraft(lesson.id);
  return `
    <div class="ai-summary" data-ai-summary>
      <h2>Write a short summary</h2>
      <p class="ai-summary-prompt">${escapeHtml(lesson.aiSummaryPrompt!)}</p>
      <textarea data-ai-summary-input rows="7" placeholder="Write your summary here…">${escapeHtml(saved)}</textarea>
      <div class="ai-summary-actions">
        <button type="button" data-ai-summary-submit class="primary-button">Submit for review</button>
        <span class="ai-summary-status" data-ai-summary-status></span>
      </div>
      <div class="ai-summary-feedback" data-ai-summary-feedback></div>
      <p class="ai-summary-note">The lesson is marked complete once your summary shows real understanding.</p>
    </div>
  `;
}

// ---------------------------------------------------------------------------
// Registration (with the profile needed for project reporting)

const COUNTRY_SUGGESTIONS = ["Fiji", "Samoa", "Vanuatu", "Slovakia", "Italy", "Czech Republic", "Tonga", "Solomon Islands", "Papua New Guinea"];
const ROLE_OPTIONS = ["Student", "Academic staff", "Professional in agriculture, food or tourism", "Other"];
const GENDER_OPTIONS = ["Female", "Male", "Other", "Prefer not to say"];
const AGE_OPTIONS = ["Under 18", "18–24", "25–34", "35–44", "45–54", "55 or older", "Prefer not to say"];

function options(values: string[], selected?: string): string {
  return values.map((v) => `<option ${v === selected ? "selected" : ""}>${escapeHtml(v)}</option>`).join("");
}

function showRegistrationModal(onDone: () => void, profileOnly = false) {
  const existing: Participant | null = getParticipant();
  const overlay = document.createElement("div");
  overlay.className = "checkpoint-overlay registration-overlay";
  overlay.innerHTML = `
    <div class="checkpoint-modal registration-modal" role="dialog" aria-modal="true">
      <h2>${profileOnly ? "Complete your profile" : "Register as a student"}</h2>
      <p class="muted">${
        profileOnly
          ? "Three short fields the project needs for its reports. Thank you!"
          : "Register to take the module tests, save your progress and get your free certificate."
      }</p>
      <form data-registration-form>
        <label class="registration-field">Full name (as it should appear on the certificate)
          <input type="text" name="name" required value="${escapeAttr(existing?.name ?? "")}" ${profileOnly ? "readonly" : ""} />
        </label>
        <label class="registration-field">Email
          <input type="email" name="email" required value="${escapeAttr(existing?.email ?? "")}" ${profileOnly ? "readonly" : ""} />
        </label>
        <label class="registration-field">Country
          <input type="text" name="country" required list="country-list" value="${escapeAttr(existing?.country ?? "")}" />
          <datalist id="country-list">${COUNTRY_SUGGESTIONS.map((c) => `<option value="${escapeAttr(c)}"></option>`).join("")}</datalist>
        </label>
        <label class="registration-field">University, school or organisation
          <input type="text" name="institution" required value="${escapeAttr(existing?.institution ?? "")}" />
        </label>
        <label class="registration-field">I am a…
          <select name="role" required><option value="">— choose —</option>${options(ROLE_OPTIONS, existing?.role)}</select>
        </label>
        <div class="registration-row">
          <label class="registration-field">Gender <span class="muted">(optional)</span>
            <select name="gender"><option value="">—</option>${options(GENDER_OPTIONS, existing?.gender)}</select>
          </label>
          <label class="registration-field">Age <span class="muted">(optional)</span>
            <select name="ageRange"><option value="">—</option>${options(AGE_OPTIONS, existing?.ageRange)}</select>
          </label>
        </div>
        ${
          profileOnly
            ? ""
            : `
        <label class="registration-checkbox">
          <input type="checkbox" name="wantsCertificate" checked />
          I'd like a certificate once I pass every module's test
        </label>
        <label class="registration-checkbox">
          <input type="checkbox" name="consent" required />
          I agree that my name, email, profile and course progress are stored and used, in anonymised form, for
          AGRI-TOUR project reporting to the European Education and Culture Executive Agency (EACEA)
        </label>`
        }
        <div class="checkpoint-actions">
          <button type="submit" class="primary-button">${profileOnly ? "Save" : "Register"}</button>
          <button type="button" data-cancel-registration class="secondary-button">Cancel</button>
        </div>
      </form>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.querySelector<HTMLInputElement>(profileOnly ? 'input[name="country"]' : 'input[name="name"]')?.focus();

  const form = overlay.querySelector<HTMLFormElement>("[data-registration-form]")!;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    void handleRegistrationSubmit(form, overlay, onDone, profileOnly);
  });
  overlay.querySelector("[data-cancel-registration]")?.addEventListener("click", () => overlay.remove());
}

async function handleRegistrationSubmit(form: HTMLFormElement, overlay: HTMLElement, onDone: () => void, profileOnly: boolean) {
  const data = new FormData(form);
  const existing = getParticipant();
  const participant = registerParticipant({
    name: String(data.get("name") ?? ""),
    email: String(data.get("email") ?? ""),
    wantsCertificate: profileOnly ? Boolean(existing?.wantsCertificate) : data.get("wantsCertificate") !== null,
    country: String(data.get("country") ?? ""),
    institution: String(data.get("institution") ?? ""),
    role: String(data.get("role") ?? ""),
    gender: String(data.get("gender") ?? ""),
    ageRange: String(data.get("ageRange") ?? ""),
  });

  if (!isBackendConfigured()) {
    console.warn("[AGRI-TOUR] No backend configured — skipping email confirmation requirement.");
    markEmailVerified(participant.email);
    overlay.remove();
    onDone();
    return;
  }

  const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  submitBtn.disabled = true;
  submitBtn.textContent = "Saving…";

  const result = await syncParticipant(participant);
  if (result && !profileOnly) {
    trackEvent("registered", { wantsCertificate: participant.wantsCertificate, role: participant.role ?? "" });
  }

  if (!result) {
    submitBtn.disabled = false;
    submitBtn.textContent = profileOnly ? "Save" : "Register";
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
    <h2>Check your email</h2>
    <p>We sent a confirmation link to <strong>${escapeHtml(participant.email)}</strong>. Click it to unlock the
    module tests${participant.wantsCertificate ? " and your certificate" : ""} — you can keep learning meanwhile.</p>
    ${result.emailSent ? "" : `<p class="registration-error">We couldn't confirm the email was sent — try "Send again" if it doesn't arrive.</p>`}
    <div class="checkpoint-actions">
      <button type="button" data-close-registration class="primary-button">Continue</button>
      <button type="button" data-resend-verification-modal class="secondary-button">Send again</button>
    </div>
  `;
  modal.querySelector("[data-close-registration]")?.addEventListener("click", () => {
    overlay.remove();
    onDone();
  });
  modal.querySelector("[data-resend-verification-modal]")?.addEventListener("click", async (ev) => {
    const btn = ev.currentTarget as HTMLButtonElement;
    btn.disabled = true;
    btn.textContent = "Sending…";
    await syncParticipant(participant);
    btn.textContent = "Email sent";
  });
}

/** Handles a `?verify=TOKEN&email=...` link from the confirmation email, then cleans the URL. */
async function handleEmailVerificationLink() {
  const params = new URLSearchParams(window.location.search);
  const token = params.get("verify");
  const email = params.get("email");
  if (!token || !email) return;

  history.replaceState(null, "", window.location.pathname + window.location.hash);

  const result = await verifyEmail(token, email);
  if (result.ok) trackEvent("email-confirmed");
  const participant = getParticipant();
  if (result.ok && participant?.email === email.trim().toLowerCase()) {
    markEmailVerified(email, result.certificateId);
    markWelcomeSeen();
    pendingNotice = "✓ Email confirmed! The module tests are now unlocked.";
    const last = lastPosition();
    // Back to the exact step the learner was on (replaceState: no extra hashchange render that would drop the notice).
    if (last && !window.location.hash) {
      history.replaceState(null, "", window.location.pathname + routeHash({ view: "lesson", lessonId: last.lessonId, step: last.step }));
    }
  } else if (result.ok) {
    pendingNotice = "✓ Email confirmed. Register again in this browser to unlock the tests here.";
  } else {
    pendingNotice = "That confirmation link is invalid or has expired — request a new one by registering again.";
  }
}

// ---------------------------------------------------------------------------
// Supplementary materials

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
            <button type="button" class="primary-button" data-glossary-game-start>Start the glossary game</button>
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
          ${material.body ? `<div class="material-body">${material.body}</div>` : ""}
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
              class="primary-button"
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
                  <input type="checkbox" data-checklist-id="${escapeAttr(material.id)}" data-item-index="${i}"
                    ${checked.includes(i) ? "checked" : ""} />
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

// ---------------------------------------------------------------------------
// Video with in-video questions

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
    ${checkpoints.length > 0 ? `<span>${answered} / ${checkpoints.length} questions in the video answered</span>` : ""}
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
            <label class="choice-option">
              <input type="radio" name="answer" value="${oi}" required />
              <span>${escapeHtml(opt)}</span>
            </label>
          `,
            )
            .join("")}
        </fieldset>
        <p class="checkpoint-feedback" data-checkpoint-feedback></p>
        <div class="checkpoint-actions">
          <button type="submit" class="primary-button" data-checkpoint-submit>Check answer</button>
          <button type="button" class="primary-button hidden" data-checkpoint-continue>Resume video</button>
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

// ---------------------------------------------------------------------------
// Quick checks and glossary game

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
              <label class="choice-option micro-quiz-option${cls}">
                <input type="radio" name="mq-${escapeAttr(mq.id)}" value="${i}" ${answered ? "disabled" : ""} ${saved === i ? "checked" : ""} />
                <span>${escapeHtml(opt)}</span>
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
          : ""
      }
    </div>
  `;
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
        <button type="button" class="primary-button" data-glossary-game-replay>Play again</button>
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
        nextBtn.className = "primary-button";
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

// ---------------------------------------------------------------------------
// Public certificate page and start-up

/**
 * A `?cert=ID` link (shared on LinkedIn/Facebook/Instagram) opens a public, read-only certificate
 * view instead of the normal app — no login, no local participant state involved.
 */
async function renderPublicCertificatePage(certificateId: string) {
  const data = await getPublicCertificate(certificateId);
  app.innerHTML = `
    <div class="shell">
      <main class="stage">${renderPublicCertificateView(data)}</main>
      ${renderFooter()}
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
