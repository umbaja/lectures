# AGRI-TOUR MOOC — project notes for Claude

Online course (MOOC) for the EU co-funded AGRI-TOUR project: 8 modules,
each with lessons, videos with in-video checkpoints, supplementary
materials, a 10-question proficiency test and a certificate.

The project owner communicates in **Slovak** — reply in Slovak unless asked
otherwise. Course content itself is in English.

## Repository layout

- **Learning path (since the Dec 2026 usability review):** a guided sequence with one stimulus
  per screen and one main button — welcome → register/guest → module cards → module start
  (intro + 5-question pre-test) → lesson steps (video → one `<h3>` section per screen → quick
  checks → summary → test one question at a time → module feedback → finish). Every screen
  has a hash route (`#/lesson/m5-l2/3`); the exact step is remembered (`src/position.ts`).
  Lesson steps are built from the content by `src/steps.ts` — so **each `<h3>` in a lesson
  starts a new screen**; keep sections reasonably short.
- `src/` — frontend (Vite + plain TypeScript, no framework)
  - `data/course-content.ts` — **all course content** (modules, lessons,
    quizzes, materials). Most content edits happen here.
  - `main.ts` — UI, routing, registration form, email-confirmation flow
  - `course.ts` — content types; `progress.ts`, `participant.ts`,
    `storage.ts` — localStorage state
  - `backend.ts` — calls to the API (only when `VITE_API_URL` is set;
    otherwise the site runs in local-only mode)
  - `video-player.ts`, `video-analytics.ts`, `micro-quiz.ts`,
    `worksheets.ts`, `certificate.ts`, `ai-summary.ts`
  - `admin.ts`, `admin.css` — learner statistics page (`admin.html`)
  - `analytics.ts` — optional Umami tracking
- `server/` — backend API (Express + Postgres), see `server/README.md`
  - `src/index.js` — all endpoints; `db/schema.sql` — tables (created
    automatically on startup)
- `docs/` — `deploy-railway-backend.md` (backend + email setup),
  `agri_tour_master_content_matrix.xlsx` (content matrix)
- `public/` — logos (AGRI-TOUR, EU co-funded)

## Modules and owner partners

| # | Module | Owner |
|---|---|---|
| 1 | Neuroscience of Food | IVI |
| 2 | Cultural sustainability of food through Food Labels | UCSC (Università Cattolica del Sacro Cuore; "UNICATT" in D3.2) — **not** UNISG |
| 3 | Promoting Rural Culture in Islands | NewEdu |
| 4 | Precision Agriculture for Micro-Farms | SUA |
| 5 | Samoan Culture of Food | NUS |
| 6 | Women's empowerment & leadership | FNU |
| 7 | Micro agri-tourism in remote islands | USP |
| 8 | Environmental rights in remote Pacific islands | NUV |

D3.2 guidelines per module: intro (~100–150 words), 6 learning units,
≥ 4 supplementary materials in ≥ 3 formats, 10-item test (4 options,
pass ≥ 7/10), reference list. The module test is the module's **last
lesson**: `m<N>-l6` (5 units + test), or `m<N>-l7` when the partner delivered
6 units (decided by the owner: keep 6 units + test, don't merge). Currently
M5, M6, M7 and M8 use `-l7`. The backend's `QUIZ_LESSON_IDS` (server/src/index.js) must
list the same ids — the certificate depends on it.

## Where things run (production)

- **Frontend:** GitHub Pages on the custom domain https://mooc.agri-tour.eu
  (DNS: CNAME `mooc` → `umbaja.github.io.`; domain set in repo
  Settings → Pages → Custom domain, no `CNAME` file needed with Actions
  deploys). The old https://umbaja.github.io/lectures redirects there.
  - Deployed by `.github/workflows/deploy-pages.yml` on every push to
    `main`. Built with `--base=/` (it was `/lectures/` before the custom
    domain — the two must change together).
  - `VITE_API_URL` comes from the GitHub Actions secret of the same name.
- **Backend:** Railway (Express service + Postgres), redeploys
  automatically on push to `main`. Health check: `<api-url>/health` →
  `{"ok":true}` (the root `/` returns "Cannot GET /", which is normal).
- **Email confirmation:** Resend, with a verified sending domain.
  Railway variables: `RESEND_API_KEY`, `EMAIL_FROM` (sender on the verified
  domain), `FRONTEND_URL` (`https://mooc.agri-tour.eu`).
  Without a verified domain Resend only delivers to the account owner —
  that was the cause of "emails only reach me" earlier.
- **AI summary feedback** (`/api/evaluate-summary`): Anthropic API,
  `ANTHROPIC_API_KEY` in Railway.
- **Learner statistics page:** `admin.html` + `src/admin.ts` (second Vite
  entry in `vite.config.ts`), reading `/api/admin/*`, which requires
  `ADMIN_TOKEN` (Railway, ≥ 24 chars) as a Bearer token. Shows personal data —
  never make it public. Dev demo: `/admin.html?demo`.
- **Reporting data:** pre-tests (`pretests`), every test attempt with answers
  (`test_attempts`), module quality and course impact answers (`survey_responses`) and the
  participant profile (country, institution, role, optional gender/age). The admin page's
  "Download Excel (all data)" calls `/api/admin/export.xlsx` (`server/src/export.js`):
  sheets Indicators, Participants, Test results, Pre-test and post-test, Course quality,
  Course impact, Lesson progress. Learning gain = first test attempt on the same questions
  as the pre-test minus the pre-test score.
- **Site analytics:** Umami, cookie-free, loaded by `src/analytics.ts` only
  when the GitHub Actions *variables* `UMAMI_SRC` and `UMAMI_WEBSITE_ID` are
  set; lessons are sent as manual page views. See `docs/admin-and-analytics.md`.

Secrets live only in Railway / GitHub settings — never commit them.

## Podcasts

One AI-voiced dialogue (hosts Maya and Leo) per lesson, except test lessons. Scripts: `podcast/<lesson id>.txt`;
ElevenLabs voice IDs: `podcast/voices.json` (its `only` list limits which episodes are generated; remove it for all). Pushing a changed script to a `podcast/*` branch runs
`.github/workflows/podcasts.yml`, which generates the MP3 (**costs credits**, secret `ELEVENLABS_API_KEY`) and commits
it to the branch. The player appears on a lesson's first step only when its episode is in `src/data/podcasts.json`.
When lesson content changes, update its script too.

## Commands

```bash
npm install
npm run dev      # local dev server
npm run downloads # offline PDFs per module -> public/downloads (git-ignored; CI makes them on deploy)
npm run build    # vite build + type check (run before pushing)
```

Backend locally: see `server/README.md`.

## Working conventions

- `main` is what's live: pushing to `main` deploys both the site and the
  backend. Develop on a branch and push to `main` only when the owner says so.
- Keep content edits in `src/data/course-content.ts`; run `npm run build`
  to catch type errors.
