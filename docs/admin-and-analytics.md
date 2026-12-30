# Learner statistics page and Umami analytics

Two separate things:

| | What it shows | Who is counted | Where |
|---|---|---|---|
| **Learner statistics** (`admin.html`) | Registered learners: lessons completed, test scores, video watching, in-video questions, written summaries, certificates | Registered learners only | https://mooc.agri-tour.eu/admin.html |
| **Umami** | Site traffic: visitors, lessons viewed, countries, referrers, devices, events | Everybody (anonymous, cookie-free) | your Umami dashboard |

## 1. Learner statistics page

The page reads the backend's admin API, which is protected by a shared key.

1. Create a long random key (at least 24 characters), e.g. in PowerShell:
   `-join ((48..57)+(65..90)+(97..122) | Get-Random -Count 40 | % {[char]$_})`
2. Railway → backend service → **Variables** → add `ADMIN_TOKEN` = that key.
   Railway redeploys automatically.
3. Open https://mooc.agri-tour.eu/admin.html and enter the key. It is kept
   only for the open browser tab (sessionStorage); **Log out** forgets it.

Without `ADMIN_TOKEN` the admin API answers "not configured" — it is never
open. Share the key only with people allowed to see learners' names and
emails (GDPR: the page shows personal data). To revoke access, change the key
on Railway.

What the page contains:

- **Tiles:** registered, started, active in the last 7 days, average lessons
  completed, module tests passed, certificates earned.
- **Learners:** searchable, sortable table; **Download CSV** for reports.
  Clicking a learner opens their lesson-by-lesson grid, test scores, video
  watch time and written summaries with the AI feedback.
- **Progress by module** and **Lessons in detail:** completions, video
  watching, in-video questions answered right first time, summaries passed.

Note: "Registered" is the time of the learner's latest registration form
submission (re-registering updates it).

Local preview with sample data: `npm run dev`, then open
http://localhost:5173/admin.html?demo (demo data exists only in dev mode).

## 2. Umami (site traffic, no cookies)

Umami sets no cookies and stores no personal data, so no cookie banner is
needed. Tracking is **off** until both repository variables below are set.

### a) Run Umami

Either:

- **Railway (self-hosted, free besides Railway usage):** in the same Railway
  project → **New** → **Template** → search **Umami** → deploy (it brings its
  own Postgres). Open the generated domain, log in with `admin` / `umami` and
  **change the password immediately**. Optionally add a custom domain such as
  `stats.agri-tour.eu`.
- **Umami Cloud:** https://cloud.umami.is — create an account (Hobby plan is
  free); choose the EU region.

### b) Add the website

Umami → **Settings → Websites → Add website** → name "AGRI-TOUR MOOC",
domain `mooc.agri-tour.eu`. Open **Edit** and copy:

- the **Website ID** (a UUID),
- the tracker **script URL** (e.g. `https://<your-umami>/script.js`, or
  `https://cloud.umami.is/script.js` for Umami Cloud).

### c) Connect the site

GitHub → `umbaja/lectures` → **Settings → Secrets and variables → Actions →
Variables** → add:

- `UMAMI_SRC` = the script URL
- `UMAMI_WEBSITE_ID` = the Website ID

Then redeploy the site (any push to `main`, or **Actions → Deploy to GitHub
Pages → Run workflow**).

### What is recorded

- A page view for every screen of the guided path: `/welcome`, `/access`,
  `/modules`, `/module/m1/intro`, `/module/m1/pre-test`,
  `/lesson/m1-l1/step-3-reading` (lesson, step number and step type),
  `/materials/m1`, `/certificate`, `/impact`, `/shared-certificate`.
  Comparing step views shows **where learners leave a lesson** (video,
  reading, activity, test).
- Events: `start-course`, `continue-as-guest`, `registered` (role),
  `email-confirmed`, `pretest-completed` (module, score),
  `quick-check-answered` (lesson, correct), `lesson-completed` (lesson id),
  `test-submitted` (module, score, passed), `feedback-sent` (module),
  `impact-sent`, `file-downloaded` (offline PDF, e.g. `m1-lessons`),
  `podcast-played` (lesson).
- **Registration rate** = `registered` events ÷ `start-course` events.
- Only on `mooc.agri-tour.eu`; visitors with "Do Not Track" are skipped.
  Names and emails are never sent to Umami. The admin page is not tracked.

## Excel export for project reporting

On the admin page, **Download Excel (all data)** returns one workbook
(`/api/admin/export.xlsx`, same admin key) with these sheets:

| Sheet | Content |
| --- | --- |
| Indicators | Registered participants (total, by country), confirmed emails, participants who passed all tests, average learning gain and average quality per module, share agreeing with the impact statements |
| Participants | Name, email, country, institution, role, gender and age range (optional), registration date, email confirmed, lessons completed, modules passed, certificate issued, follow-up consent |
| Test results | Per participant and module: first score, best score, number of attempts, dates, passed (≥ 70 %) |
| Pre-test and post-test | Pre-test score, score on the same questions in the first test attempt, learning gain (percentage points) |
| Course quality | The five 1–5 statements at the end of each module, average, comment |
| Course impact | The three 1–5 statements at the end of the course, comment, follow-up consent |
| Lesson progress | Per participant and lesson: completed, test score, video minutes, watched to end, in-video questions |

Test attempts, pre-tests and survey answers are recorded from the release of the
guided learning path onwards; older test results appear with the attempts column
"before attempt logging".
