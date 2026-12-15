/**
 * Admin statistics page (admin.html): registered learners and their progress.
 *
 * Reads GET /api/admin/overview from the Railway backend with the admin token
 * (Railway variable ADMIN_TOKEN). The token is kept only in sessionStorage for
 * this browser tab. Everything else is computed here against the course
 * structure in data/course-content.ts.
 */
import { course } from "./data/course-content";

const API_URL = (import.meta.env.VITE_API_URL ?? "").replace(/\/+$/, "");
const TOKEN_KEY = "agritour-admin-token";
const ACTIVE_DAYS = 7;

// ---- API types ---------------------------------------------------------------

interface ParticipantRow {
  email: string;
  name: string;
  wants_certificate: boolean;
  email_verified: boolean;
  registered_at: string;
  last_activity: string | null;
}
interface ProgressRow {
  participant_email: string;
  lesson_id: string;
  completed: boolean | null;
  quiz_score: number | null;
  updated_at: string;
}
interface VideoRow {
  participant_email: string;
  lesson_id: string;
  watched_seconds: number;
  seek_count: number;
  watched: boolean;
}
interface CheckpointRow {
  participant_email: string;
  lesson_id: string;
  checkpoint_id: string;
  attempts: number;
  ever_correct: boolean;
  first_correct: boolean;
}
interface SummaryRow {
  participant_email: string;
  lesson_id: string;
  attempts: number;
  passed: boolean | null;
}
interface Overview {
  generatedAt: string;
  passScore: number;
  participants: ParticipantRow[];
  progress: ProgressRow[];
  videoWatch: VideoRow[];
  checkpoints: CheckpointRow[];
  summaries: SummaryRow[];
}
interface SummaryDetail {
  lesson_id: string;
  summary_text: string;
  ai_feedback: string;
  passed: boolean | null;
  created_at: string;
}

// ---- Course structure ----------------------------------------------------------

const modules = course.modules.map((m, i) => ({
  id: m.id,
  number: i + 1,
  title: m.title.replace(/^Module \d+:\s*/, ""),
  owner: m.owner,
  lessons: m.lessons.map((l) => ({ id: l.id, title: l.title, hasVideo: Boolean(l.video), isTest: Boolean(l.quiz) })),
  testId: m.lessons.find((l) => l.quiz)?.id ?? `${m.id}-l6`,
}));
const allLessons = modules.flatMap((m) => m.lessons.map((l) => ({ ...l, moduleId: m.id })));
const lessonTitle = new Map(allLessons.map((l) => [l.id, l.title]));
const TOTAL_LESSONS = allLessons.length;
const TOTAL_MODULES = modules.length;

// ---- Derived per-learner data ----------------------------------------------------

interface Learner {
  email: string;
  name: string;
  registeredAt: Date;
  lastActivity: Date;
  verified: boolean;
  wantsCertificate: boolean;
  completed: Set<string>;
  quiz: Map<string, number>;
  video: Map<string, VideoRow>;
  checkpoints: CheckpointRow[];
  summaries: Map<string, SummaryRow>;
  lessonsCompleted: number;
  modulesPassed: number;
  certificate: boolean;
  touchedLessons: Set<string>;
}

function buildLearners(data: Overview): Learner[] {
  const byEmail = new Map<string, Learner>();
  for (const p of data.participants) {
    byEmail.set(p.email, {
      email: p.email,
      name: p.name,
      registeredAt: new Date(p.registered_at),
      lastActivity: new Date(p.last_activity ?? p.registered_at),
      verified: p.email_verified,
      wantsCertificate: p.wants_certificate,
      completed: new Set(),
      quiz: new Map(),
      video: new Map(),
      checkpoints: [],
      summaries: new Map(),
      lessonsCompleted: 0,
      modulesPassed: 0,
      certificate: false,
      touchedLessons: new Set(),
    });
  }
  for (const r of data.progress) {
    const l = byEmail.get(r.participant_email);
    if (!l) continue;
    l.touchedLessons.add(r.lesson_id);
    if (r.completed) l.completed.add(r.lesson_id);
    if (r.quiz_score != null) l.quiz.set(r.lesson_id, r.quiz_score);
  }
  for (const r of data.videoWatch) {
    const l = byEmail.get(r.participant_email);
    if (!l) continue;
    l.video.set(r.lesson_id, r);
    if (r.watched_seconds > 0) l.touchedLessons.add(r.lesson_id);
  }
  for (const r of data.checkpoints) {
    const l = byEmail.get(r.participant_email);
    if (!l) continue;
    l.checkpoints.push(r);
    l.touchedLessons.add(r.lesson_id);
  }
  for (const r of data.summaries) {
    const l = byEmail.get(r.participant_email);
    if (!l) continue;
    l.summaries.set(r.lesson_id, r);
    l.touchedLessons.add(r.lesson_id);
  }
  for (const l of byEmail.values()) {
    l.lessonsCompleted = allLessons.filter((x) => l.completed.has(x.id)).length;
    l.modulesPassed = modules.filter((m) => l.completed.has(m.testId) && (l.quiz.get(m.testId) ?? 0) >= data.passScore).length;
    l.certificate = l.wantsCertificate && l.verified && l.modulesPassed === TOTAL_MODULES;
  }
  return [...byEmail.values()];
}

// ---- Helpers -------------------------------------------------------------------

function esc(value: unknown): string {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
const pct = (part: number, whole: number) => (whole > 0 ? Math.round((part / whole) * 100) : 0);
const fmtDate = (d: Date) => d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
const fmtDateTime = (d: Date) => d.toLocaleString(undefined, { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
const daysAgo = (d: Date) => Math.floor((Date.now() - d.getTime()) / 86_400_000);
const fmtMinutes = (seconds: number) => (seconds < 60 ? `${seconds} s` : `${Math.round(seconds / 60)} min`);

function relative(d: Date): string {
  const days = daysAgo(d);
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days} days ago`;
  return fmtDate(d);
}

/** Inline magnitude bar (single hue) with the value in text ink beside it. */
function bar(value: number, max: number, label: string, title = label): string {
  const width = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0;
  return `<div class="bar" title="${esc(title)}"><div class="bar-track"><div class="bar-fill" style="width:${width.toFixed(1)}%"></div></div><span class="bar-label">${esc(label)}</span></div>`;
}

function status(kind: "good" | "bad" | "warn" | "none", icon: string, text: string): string {
  return `<span class="status ${kind}"><span aria-hidden="true">${icon}</span>${esc(text)}</span>`;
}

function getToken(): string {
  try {
    return sessionStorage.getItem(TOKEN_KEY) ?? "";
  } catch {
    return "";
  }
}
function setToken(token: string | null) {
  try {
    if (token) sessionStorage.setItem(TOKEN_KEY, token);
    else sessionStorage.removeItem(TOKEN_KEY);
  } catch {
    /* sessionStorage unavailable: the token just isn't remembered. */
  }
}

async function apiGet<T>(path: string, token: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, { headers: { Authorization: `Bearer ${token}` } });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((body as { error?: string }).error ?? `Request failed (${res.status})`);
  return body as T;
}

// ---- State & rendering -----------------------------------------------------------

const root = document.querySelector<HTMLDivElement>("#admin")!;
let data: Overview | null = null;
let learners: Learner[] = [];
let search = "";
let sortKey: "name" | "registered" | "activity" | "lessons" | "modules" = "activity";
let sortDesc = true;
let demo = false;

function renderLogin(error = "") {
  root.innerHTML = `
    <main class="login">
      <h1>Learner Statistics</h1>
      <p class="muted">AGRI-TOUR MOOC — progress of registered learners. Enter the admin key (the
      <code>ADMIN_TOKEN</code> value set on the backend).</p>
      <form data-login>
        <label for="token" class="small muted">Admin key</label>
        <input id="token" name="token" type="password" autocomplete="current-password" required />
        <button type="submit">Open statistics</button>
        ${error ? `<p class="error" role="alert">${esc(error)}</p>` : ""}
        ${API_URL ? "" : `<p class="error">This build has no backend address (VITE_API_URL), so there is nothing to load.</p>`}
      </form>
    </main>`;
  const form = root.querySelector<HTMLFormElement>("[data-login]")!;
  form.querySelector("input")!.focus();
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const token = String(new FormData(form).get("token") ?? "").trim();
    await load(token);
  });
}

async function load(token: string) {
  root.innerHTML = `<p class="empty">Loading statistics…</p>`;
  try {
    data = await apiGet<Overview>("/api/admin/overview", token);
    setToken(token);
    learners = buildLearners(data);
    renderDashboard();
  } catch (err) {
    setToken(null);
    renderLogin(err instanceof Error ? err.message : "Could not load statistics.");
  }
}

function sortedLearners(): Learner[] {
  const q = search.trim().toLowerCase();
  const list = learners.filter((l) => !q || l.name.toLowerCase().includes(q) || l.email.toLowerCase().includes(q));
  const key: Record<typeof sortKey, (l: Learner) => number | string> = {
    name: (l) => l.name.toLowerCase(),
    registered: (l) => l.registeredAt.getTime(),
    activity: (l) => l.lastActivity.getTime(),
    lessons: (l) => l.lessonsCompleted,
    modules: (l) => l.modulesPassed,
  };
  const f = key[sortKey];
  return list.sort((a, b) => {
    const x = f(a);
    const y = f(b);
    const c = x < y ? -1 : x > y ? 1 : 0;
    return sortDesc ? -c : c;
  });
}

function renderKpis(): string {
  const n = learners.length;
  const verified = learners.filter((l) => l.verified).length;
  const active = learners.filter((l) => daysAgo(l.lastActivity) < ACTIVE_DAYS).length;
  const started = learners.filter((l) => l.touchedLessons.size > 0).length;
  const avgLessons = n ? learners.reduce((s, l) => s + l.lessonsCompleted, 0) / n : 0;
  const testsPassed = learners.reduce((s, l) => s + l.modulesPassed, 0);
  const certs = learners.filter((l) => l.certificate).length;
  const tile = (label: string, value: string, sub: string) =>
    `<div class="kpi"><div class="kpi-label">${esc(label)}</div><div class="kpi-value">${esc(value)}</div><div class="kpi-sub">${esc(sub)}</div></div>`;
  return `<div class="kpis">
    ${tile("Registered learners", String(n), `${verified} confirmed email (${pct(verified, n)}%)`)}
    ${tile("Started the course", String(started), `${pct(started, n)}% of registered`)}
    ${tile(`Active in last ${ACTIVE_DAYS} days`, String(active), `${pct(active, n)}% of registered`)}
    ${tile("Avg. lessons completed", avgLessons.toFixed(1), `of ${TOTAL_LESSONS} lessons`)}
    ${tile("Module tests passed", String(testsPassed), `across all learners (${TOTAL_MODULES} tests each)`)}
    ${tile("Certificates earned", String(certs), `${learners.filter((l) => l.wantsCertificate).length} want a certificate`)}
  </div>`;
}

function renderModules(): string {
  const n = learners.length;
  const rows = modules
    .map((m) => {
      const lessonIds = new Set(m.lessons.map((l) => l.id));
      const started = learners.filter((l) => [...l.touchedLessons].some((id) => lessonIds.has(id))).length;
      const completions = learners.reduce((s, l) => s + m.lessons.filter((x) => l.completed.has(x.id)).length, 0);
      const avgCompletion = n ? completions / (n * m.lessons.length) : 0;
      const scores = learners.map((l) => l.quiz.get(m.testId)).filter((s): s is number => s != null);
      const passed = learners.filter((l) => l.completed.has(m.testId) && (l.quiz.get(m.testId) ?? 0) >= (data?.passScore ?? 70)).length;
      const avgScore = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
      return `<tr>
        <td class="wrap"><strong>${m.number}.</strong> ${esc(m.title)} <span class="muted small">(${esc(m.owner)})</span></td>
        <td>${bar(started, n, `${started}`, `${started} of ${n} learners opened this module`)}</td>
        <td>${bar(avgCompletion, 1, `${Math.round(avgCompletion * 100)}%`, "Average share of this module's lessons completed")}</td>
        <td class="num">${scores.length}</td>
        <td>${bar(passed, n, `${passed}`, `${passed} of ${n} learners passed the module test`)}</td>
        <td class="num">${avgScore == null ? "—" : `${avgScore}%`}</td>
      </tr>`;
    })
    .join("");
  return `<section>
    <h2>Progress by module</h2>
    <p class="muted small">Bars are relative to all ${n} registered learners. A module counts as passed with a test score of at least ${data?.passScore ?? 70}%.</p>
    <div class="table-wrap"><table>
      <thead><tr><th>Module</th><th>Learners started</th><th>Avg. lessons completed</th><th class="num">Test attempts</th><th>Test passed</th><th class="num">Avg. test score</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
  </section>`;
}

function renderLessons(): string {
  const n = learners.length;
  const rows = modules
    .map((m) => {
      const head = `<tr class="module-row"><td colspan="6">${m.number}. ${esc(m.title)}</td></tr>`;
      const body = m.lessons
        .map((lesson) => {
          const completed = learners.filter((l) => l.completed.has(lesson.id)).length;
          const videos = learners.map((l) => l.video.get(lesson.id)).filter((v): v is VideoRow => !!v && v.watched_seconds > 0);
          const avgWatch = videos.length ? Math.round(videos.reduce((s, v) => s + v.watched_seconds, 0) / videos.length) : 0;
          const cps = learners.flatMap((l) => l.checkpoints.filter((c) => c.lesson_id === lesson.id));
          const firstRight = cps.filter((c) => c.first_correct).length;
          const sums = learners.map((l) => l.summaries.get(lesson.id)).filter((s): s is SummaryRow => !!s);
          return `<tr>
            <td class="wrap">${esc(lesson.title)}${lesson.isTest ? ' <span class="muted small">(test)</span>' : ""}</td>
            <td>${bar(completed, n, `${completed}`, `${completed} of ${n} learners completed this lesson`)}</td>
            <td class="num">${lesson.hasVideo ? `${videos.length}` : "—"}</td>
            <td class="num">${lesson.hasVideo && videos.length ? fmtMinutes(avgWatch) : "—"}</td>
            <td class="num">${cps.length ? `${pct(firstRight, cps.length)}% <span class="muted small">(${cps.length})</span>` : "—"}</td>
            <td class="num">${sums.length ? `${sums.filter((s) => s.passed).length} / ${sums.length}` : "—"}</td>
          </tr>`;
        })
        .join("");
      return head + body;
    })
    .join("");
  return `<section>
    <h2>Lessons in detail</h2>
    <p class="muted small">Video questions: share answered correctly on the first try (number of answered questions). Summaries: passed / submitted.</p>
    <div class="table-wrap"><table>
      <thead><tr><th>Lesson</th><th>Completed</th><th class="num">Watched video</th><th class="num">Avg. watch time</th><th class="num">Video questions right 1st try</th><th class="num">Summaries</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
  </section>`;
}

function sortHeader(key: typeof sortKey, label: string, num = false): string {
  const active = sortKey === key;
  const arrow = active ? (sortDesc ? " ▼" : " ▲") : "";
  const aria = active ? (sortDesc ? "descending" : "ascending") : "none";
  return `<th class="${num ? "num" : ""}" aria-sort="${aria}"><button type="button" class="sort" data-sort="${key}">${esc(label)}${arrow}</button></th>`;
}

function renderLearnerRows(): string {
  const list = sortedLearners();
  if (!list.length) return `<tr><td colspan="7" class="empty">${learners.length ? "No learner matches the search." : "No registered learners yet."}</td></tr>`;
  return list
    .map(
      (l) => `<tr class="clickable" tabindex="0" data-email="${esc(l.email)}">
        <td class="wrap"><strong>${esc(l.name)}</strong><br><span class="muted small">${esc(l.email)}</span></td>
        <td>${fmtDate(l.registeredAt)}</td>
        <td>${l.verified ? status("good", "✓", "Confirmed") : status("warn", "!", "Not confirmed")}</td>
        <td>${bar(l.lessonsCompleted, TOTAL_LESSONS, `${l.lessonsCompleted}/${TOTAL_LESSONS}`)}</td>
        <td class="num">${l.modulesPassed}/${TOTAL_MODULES}</td>
        <td>${l.certificate ? status("good", "★", "Earned") : l.wantsCertificate ? status("none", "○", "Wanted") : status("none", "–", "No")}</td>
        <td title="${esc(fmtDateTime(l.lastActivity))}">${relative(l.lastActivity)}</td>
      </tr>`,
    )
    .join("");
}

function renderLearners(): string {
  return `<section>
    <h2>Learners</h2>
    <p class="muted small">Click a learner to see their lesson-by-lesson progress, test scores and written summaries.</p>
    <div class="toolbar">
      <input type="search" placeholder="Search by name or email" value="${esc(search)}" data-search aria-label="Search learners" />
      <button type="button" class="secondary" data-export>Download CSV</button>
    </div>
    <div class="table-wrap"><table>
      <thead><tr>
        ${sortHeader("name", "Learner")}
        ${sortHeader("registered", "Registered")}
        <th>Email</th>
        ${sortHeader("lessons", "Lessons completed")}
        ${sortHeader("modules", "Modules passed", true)}
        <th>Certificate</th>
        ${sortHeader("activity", "Last activity")}
      </tr></thead>
      <tbody data-learner-rows>${renderLearnerRows()}</tbody>
    </table></div>
  </section>`;
}

function renderDashboard() {
  if (!data) return;
  root.innerHTML = `
    <div class="admin">
      <header class="admin-header">
        <img src="${import.meta.env.BASE_URL}agritour-logo.jpg" alt="AGRI-TOUR" />
        <div>
          <h1>Learner Statistics</h1>
          <div class="muted small">AGRI-TOUR MOOC · updated ${esc(fmtDateTime(new Date(data.generatedAt)))}${demo ? " · <strong>demo data</strong>" : ""}</div>
        </div>
        <span class="spacer"></span>
        <button type="button" data-export-xlsx title="All data for project reporting: participants, tests, pre/post-test, quality, impact, lesson progress">Download Excel (all data)</button>
        <button type="button" class="secondary" data-refresh>Refresh</button>
        <button type="button" class="secondary" data-logout>Log out</button>
      </header>
      ${renderKpis()}
      ${renderLearners()}
      ${renderModules()}
      ${renderLessons()}
      <p class="muted small">Only registered learners are shown here. Anonymous visitors are counted in Umami (site traffic), not on this page.</p>
    </div>
    <dialog data-detail aria-labelledby="detail-title"></dialog>`;
  bindDashboard();
}

function bindDashboard() {
  root.querySelector("[data-refresh]")?.addEventListener("click", () => (demo ? renderDashboard() : load(getToken())));
  root.querySelector("[data-logout]")?.addEventListener("click", () => {
    setToken(null);
    data = null;
    renderLogin();
  });
  root.querySelector<HTMLInputElement>("[data-search]")?.addEventListener("input", (e) => {
    search = (e.target as HTMLInputElement).value;
    root.querySelector("[data-learner-rows]")!.innerHTML = renderLearnerRows();
  });
  root.querySelectorAll<HTMLButtonElement>("[data-sort]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const key = btn.dataset.sort as typeof sortKey;
      sortDesc = sortKey === key ? !sortDesc : key !== "name";
      sortKey = key;
      renderDashboard();
      root.querySelector<HTMLButtonElement>(`[data-sort="${key}"]`)?.focus();
    }),
  );
  root.querySelector("[data-export]")?.addEventListener("click", exportCsv);
  root.querySelector<HTMLButtonElement>("[data-export-xlsx]")?.addEventListener("click", (e) => void exportXlsx(e.currentTarget as HTMLButtonElement));
  const rows = root.querySelector("[data-learner-rows]")!;
  rows.addEventListener("click", (e) => {
    const tr = (e.target as HTMLElement).closest<HTMLTableRowElement>("tr[data-email]");
    if (tr) openLearner(tr.dataset.email!);
  });
  rows.addEventListener("keydown", (e) => {
    const ev = e as KeyboardEvent;
    const tr = (ev.target as HTMLElement).closest<HTMLTableRowElement>("tr[data-email]");
    if (tr && (ev.key === "Enter" || ev.key === " ")) {
      ev.preventDefault();
      openLearner(tr.dataset.email!);
    }
  });
}

function lessonCell(l: Learner, lessonId: string, index: number): string {
  const v = l.video.get(lessonId);
  const done = l.completed.has(lessonId);
  const touched = l.touchedLessons.has(lessonId);
  const cls = done ? "done" : touched ? "partial" : "";
  const parts = [lessonTitle.get(lessonId) ?? lessonId, done ? "completed" : touched ? "started" : "not started"];
  if (v && v.watched_seconds > 0) parts.push(`video ${fmtMinutes(v.watched_seconds)}${v.watched ? " (watched)" : ""}`);
  const q = l.quiz.get(lessonId);
  if (q != null) parts.push(`test ${q}%`);
  return `<span class="cell ${cls}" title="${esc(parts.join(" · "))}">${index + 1}</span>`;
}

async function openLearner(email: string) {
  const l = learners.find((x) => x.email === email);
  const dialog = root.querySelector<HTMLDialogElement>("[data-detail]");
  if (!l || !dialog || !data) return;
  const passScore = data.passScore;
  const cpTotal = l.checkpoints.length;
  const cpFirst = l.checkpoints.filter((c) => c.first_correct).length;
  const watchSeconds = [...l.video.values()].reduce((s, v) => s + v.watched_seconds, 0);
  const moduleRows = modules
    .map((m) => {
      const score = l.quiz.get(m.testId);
      const passed = l.completed.has(m.testId) && (score ?? 0) >= passScore;
      const testStatus =
        score == null ? status("none", "–", "Not taken") : passed ? status("good", "✓", `Passed ${score}%`) : status("bad", "✗", `Failed ${score}%`);
      const done = m.lessons.filter((x) => l.completed.has(x.id)).length;
      return `<tr>
        <td class="wrap">${m.number}. ${esc(m.title)}</td>
        <td><span class="cells">${m.lessons.map((x, i) => lessonCell(l, x.id, i)).join("")}</span></td>
        <td class="num">${done}/${m.lessons.length}</td>
        <td>${testStatus}</td>
      </tr>`;
    })
    .join("");
  dialog.innerHTML = `
    <div class="dialog-head">
      <div>
        <h2 id="detail-title">${esc(l.name)}</h2>
        <div class="muted small">${esc(l.email)} · registered ${esc(fmtDate(l.registeredAt))} · last activity ${esc(relative(l.lastActivity))}</div>
      </div>
      <button type="button" class="secondary" data-close>Close</button>
    </div>
    <div class="dialog-body">
      <div class="kpis">
        <div class="kpi"><div class="kpi-label">Lessons completed</div><div class="kpi-value">${l.lessonsCompleted}/${TOTAL_LESSONS}</div></div>
        <div class="kpi"><div class="kpi-label">Modules passed</div><div class="kpi-value">${l.modulesPassed}/${TOTAL_MODULES}</div></div>
        <div class="kpi"><div class="kpi-label">Video watch time</div><div class="kpi-value">${fmtMinutes(watchSeconds)}</div></div>
        <div class="kpi"><div class="kpi-label">Video questions right 1st try</div><div class="kpi-value">${cpTotal ? `${pct(cpFirst, cpTotal)}%` : "—"}</div><div class="kpi-sub">${cpTotal} answered</div></div>
      </div>
      <div class="legend" aria-hidden="true">
        <span><span class="cell done">1</span> completed</span>
        <span><span class="cell partial">1</span> started</span>
        <span><span class="cell">1</span> not started</span>
        <span>Hover a lesson for details</span>
      </div>
      <div class="table-wrap"><table>
        <thead><tr><th>Module</th><th>Lessons</th><th class="num">Done</th><th>Test</th></tr></thead>
        <tbody>${moduleRows}</tbody>
      </table></div>
      <h3>Written summaries</h3>
      <div data-summaries><p class="muted">Loading…</p></div>
    </div>`;
  dialog.querySelector("[data-close]")!.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.showModal();

  const target = dialog.querySelector<HTMLDivElement>("[data-summaries]")!;
  try {
    const { summaries } = demo
      ? { summaries: demoSummaries(l) }
      : await apiGet<{ summaries: SummaryDetail[] }>(`/api/admin/participants/${encodeURIComponent(l.email)}/summaries`, getToken());
    target.innerHTML = summaries.length
      ? summaries
          .map(
            (s) => `<div class="summary-item">
              <div><strong>${esc(lessonTitle.get(s.lesson_id) ?? s.lesson_id)}</strong>
                · ${s.passed ? status("good", "✓", "Passed") : s.passed === false ? status("bad", "✗", "Not passed") : status("none", "–", "No verdict")}
                · <span class="muted small">${esc(fmtDateTime(new Date(s.created_at)))}</span></div>
              <p>${esc(s.summary_text)}</p>
              <details><summary class="small">AI feedback</summary><p class="muted">${esc(s.ai_feedback)}</p></details>
            </div>`,
          )
          .join("")
      : `<p class="muted">No written summaries submitted yet.</p>`;
  } catch (err) {
    target.innerHTML = `<p class="error">${esc(err instanceof Error ? err.message : "Could not load summaries.")}</p>`;
  }
}

/** Full project data export, built by the backend (GET /api/admin/export.xlsx). */
async function exportXlsx(btn: HTMLButtonElement) {
  if (demo) {
    alert("The Excel export needs the real backend — it is not available with demo data.");
    return;
  }
  const label = btn.textContent;
  btn.disabled = true;
  btn.textContent = "Preparing…";
  try {
    const res = await fetch(`${API_URL}/api/admin/export.xlsx`, { headers: { Authorization: `Bearer ${getToken()}` } });
    if (!res.ok) throw new Error(`Export failed (${res.status})`);
    const url = URL.createObjectURL(await res.blob());
    const a = document.createElement("a");
    a.href = url;
    a.download = `agritour-mooc-data-${new Date().toISOString().slice(0, 10)}.xlsx`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (err) {
    alert(err instanceof Error ? err.message : "Export failed");
  } finally {
    btn.disabled = false;
    btn.textContent = label;
  }
}

function exportCsv() {
  const header = ["Name", "Email", "Registered", "Email confirmed", "Wants certificate", "Certificate earned", "Lessons completed", "Modules passed", "Last activity", ...modules.map((m) => `Module ${m.number} test score`)];
  const lines = sortedLearners().map((l) => [
    l.name,
    l.email,
    l.registeredAt.toISOString().slice(0, 10),
    l.verified ? "yes" : "no",
    l.wantsCertificate ? "yes" : "no",
    l.certificate ? "yes" : "no",
    String(l.lessonsCompleted),
    String(l.modulesPassed),
    l.lastActivity.toISOString().slice(0, 16).replace("T", " "),
    ...modules.map((m) => (l.quiz.has(m.testId) ? String(l.quiz.get(m.testId)) : "")),
  ]);
  const csv = [header, ...lines].map((row) => row.map((c) => `"${c.replace(/"/g, '""')}"`).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `agritour-learners-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ---- Demo data (local development only: open /admin.html?demo) ----------------------

function demoOverview(): Overview {
  const names = ["Ana Tuilagi", "Mere Vaka", "John Siaosi", "Lina Kaloka", "Peter Novák", "Eva Horváth", "Tomas Leota", "Maria Rossi", "Sione Fifita", "Jana Kováčová", "Leilani Fa'asavalu", "Marco Bianchi"];
  const now = Date.now();
  const progress: ProgressRow[] = [];
  const videoWatch: VideoRow[] = [];
  const checkpoints: CheckpointRow[] = [];
  const summaries: SummaryRow[] = [];
  const participants = names.map((name, i) => {
    const email = name.toLowerCase().replace(/[^a-z]+/g, ".") + "@example.org";
    const reach = Math.max(0, Math.round(TOTAL_LESSONS * ((names.length - i) / names.length) * (0.4 + 0.6 * ((i * 37) % 10) / 10)));
    allLessons.slice(0, reach).forEach((lesson, k) => {
      const score = lesson.isTest ? 50 + ((i * 13 + k * 7) % 50) : null;
      progress.push({ participant_email: email, lesson_id: lesson.id, completed: score == null ? true : score >= 70, quiz_score: score, updated_at: new Date(now - (reach - k) * 3_600_000 * (i + 1)).toISOString() });
      if (lesson.hasVideo) {
        videoWatch.push({ participant_email: email, lesson_id: lesson.id, watched_seconds: 200 + ((i * 97 + k * 31) % 900), seek_count: (i + k) % 4, watched: (i + k) % 5 !== 0 });
        checkpoints.push({ participant_email: email, lesson_id: lesson.id, checkpoint_id: `${lesson.id}-cp1`, attempts: 1 + ((i + k) % 3 === 0 ? 1 : 0), ever_correct: true, first_correct: (i + k) % 3 !== 0 });
      }
      if (!lesson.isTest && k % 2 === 0) summaries.push({ participant_email: email, lesson_id: lesson.id, attempts: 1, passed: (i + k) % 4 !== 0 });
    });
    return {
      email,
      name,
      wants_certificate: i % 3 !== 2,
      email_verified: i % 5 !== 4,
      registered_at: new Date(now - (40 - i * 3) * 86_400_000).toISOString(),
      last_activity: new Date(now - ((i * 2) % 15) * 86_400_000 - 3_600_000).toISOString(),
    };
  });
  return { generatedAt: new Date().toISOString(), passScore: 70, participants, progress, videoWatch, checkpoints, summaries };
}

function demoSummaries(l: Learner): SummaryDetail[] {
  return [...l.summaries.values()].slice(0, 3).map((s, i) => ({
    lesson_id: s.lesson_id,
    summary_text: "Demo summary: the learner explains the lesson's key ideas in their own words.",
    ai_feedback: "Demo feedback: good grasp of the main concept; add one concrete local example.",
    passed: s.passed,
    created_at: new Date(Date.now() - i * 86_400_000).toISOString(),
  }));
}

// ---- Start ---------------------------------------------------------------------------

if (import.meta.env.DEV && new URLSearchParams(location.search).has("demo")) {
  demo = true;
  data = demoOverview();
  learners = buildLearners(data);
  renderDashboard();
} else if (getToken()) {
  void load(getToken());
} else {
  renderLogin();
}
