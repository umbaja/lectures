/**
 * Excel export of all learner data for the project team (usability review, section 8.3):
 * one sheet per type of data, plus an "Indicators" sheet with the headline numbers for reporting.
 */
import ExcelJS from "exceljs";

const QUALITY_IDS = ["clear", "useful", "relevant", "engaging", "recommend"];
const QUALITY_LABELS = {
  clear: "Contents were clear",
  useful: "Useful for studies/work",
  relevant: "Examples relevant to the Pacific",
  engaging: "Videos/activities kept attention",
  recommend: "Would recommend",
};
const IMPACT_IDS = ["able-to-design", "intend-to-apply", "career-interest"];
const IMPACT_LABELS = {
  "able-to-design": "More able to design an agritourism/food experience",
  "intend-to-apply": "Intend to apply what I learned",
  "career-interest": "More interest in a career in agriculture, food or tourism",
};

const moduleOf = (lessonId) => String(lessonId).split("-")[0];
const round1 = (n) => (n === null || n === undefined || Number.isNaN(n) ? null : Math.round(n * 10) / 10);
const avg = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);

function addSheet(workbook, name, columns, rows) {
  const sheet = workbook.addWorksheet(name, { views: [{ state: "frozen", ySplit: 1 }] });
  sheet.columns = columns.map(([header, key, width]) => ({ header, key, width: width ?? 16 }));
  sheet.getRow(1).font = { bold: true };
  sheet.getRow(1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFE6EEF7" } };
  sheet.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: columns.length } };
  rows.forEach((r) => sheet.addRow(r));
  return sheet;
}

/** Share (0–100) of answers in `answers` for the given question ids that are correct. */
function partialScore(answers, questionIds) {
  if (!answers || questionIds.length === 0) return null;
  const answered = questionIds.filter((id) => answers[id]);
  if (answered.length !== questionIds.length) return null;
  return Math.round((answered.filter((id) => answers[id].correct).length / questionIds.length) * 100);
}

export async function buildExportWorkbook(pool, { passScore, quizLessonIds }) {
  const [participants, progress, attempts, pretests, surveys, videos, checkpoints] = await Promise.all([
    pool.query(`select * from participants order by consent_at`),
    pool.query(`select participant_email, lesson_id, completed, quiz_score, updated_at from progress`),
    pool.query(`select participant_email, lesson_id, score, passed, answers, attempted_at from test_attempts order by attempted_at`),
    pool.query(`select participant_email, module_id, score, answers, taken_at from pretests`),
    pool.query(`select participant_email, scope, question_id, value, text_value, answered_at from survey_responses`),
    pool.query(`select participant_email, lesson_id, watched_seconds, seek_count, watched from video_watch`),
    pool.query(
      `select participant_email, lesson_id, count(distinct checkpoint_id)::int as questions,
              count(*) filter (where attempt = 1 and correct)::int as first_try_correct
       from checkpoint_answers group by participant_email, lesson_id`,
    ),
  ]);

  const people = participants.rows;
  const nameOf = Object.fromEntries(people.map((p) => [p.email, p.name]));
  const quizModules = Object.fromEntries(quizLessonIds.map((id) => [moduleOf(id), id]));

  // --- test results per participant and module ---
  const attemptsByKey = new Map();
  for (const a of attempts.rows) {
    const key = `${a.participant_email}|${a.lesson_id}`;
    if (!attemptsByKey.has(key)) attemptsByKey.set(key, []);
    attemptsByKey.get(key).push(a);
  }
  const progressByKey = new Map(progress.rows.map((p) => [`${p.participant_email}|${p.lesson_id}`, p]));

  const testRows = [];
  const passedModules = new Map(); // email -> Set(moduleId)
  for (const person of people) {
    for (const lessonId of quizLessonIds) {
      const list = attemptsByKey.get(`${person.email}|${lessonId}`) ?? [];
      const legacy = progressByKey.get(`${person.email}|${lessonId}`);
      if (list.length === 0 && legacy?.quiz_score == null) continue;
      const scores = list.map((a) => a.score);
      const best = list.length ? Math.max(...scores) : legacy.quiz_score;
      const passed = best >= passScore;
      if (passed) {
        if (!passedModules.has(person.email)) passedModules.set(person.email, new Set());
        passedModules.get(person.email).add(moduleOf(lessonId));
      }
      testRows.push({
        email: person.email,
        name: person.name,
        module: moduleOf(lessonId),
        first: list.length ? list[0].score : null,
        firstAt: list.length ? list[0].attempted_at : null,
        best,
        attempts: list.length || "before attempt logging",
        lastAt: list.length ? list[list.length - 1].attempted_at : legacy?.updated_at ?? null,
        passed: passed ? "yes" : "no",
      });
    }
  }

  // --- pre-test / post-test (same questions, post = first test attempt) ---
  const prePostRows = [];
  const gainsByModule = {};
  for (const pre of pretests.rows) {
    const lessonId = quizModules[pre.module_id];
    const firstAttempt = (attemptsByKey.get(`${pre.participant_email}|${lessonId}`) ?? [])[0];
    const questionIds = Object.keys(pre.answers ?? {});
    const post = firstAttempt ? partialScore(firstAttempt.answers, questionIds) : null;
    const gain = post === null ? null : post - pre.score;
    if (gain !== null) (gainsByModule[pre.module_id] ??= []).push(gain);
    prePostRows.push({
      email: pre.participant_email,
      name: nameOf[pre.participant_email] ?? "",
      module: pre.module_id,
      pre: pre.score,
      preAt: pre.taken_at,
      post,
      postAt: firstAttempt?.attempted_at ?? null,
      gain,
      full: firstAttempt?.score ?? null,
    });
  }

  // --- surveys ---
  const surveyByKey = new Map();
  for (const r of surveys.rows) {
    const key = `${r.participant_email}|${r.scope}`;
    if (!surveyByKey.has(key)) surveyByKey.set(key, { email: r.participant_email, scope: r.scope, values: {}, comment: "", at: r.answered_at });
    const entry = surveyByKey.get(key);
    if (r.question_id === "comment") entry.comment = r.text_value ?? "";
    else entry.values[r.question_id] = r.value;
    if (r.answered_at > entry.at) entry.at = r.answered_at;
  }
  const qualityRows = [];
  const qualityByModule = {};
  const impactRows = [];
  const impactValues = [];
  for (const entry of surveyByKey.values()) {
    if (entry.scope.startsWith("module:")) {
      const module = entry.scope.slice("module:".length);
      const vals = QUALITY_IDS.map((id) => entry.values[id]).filter((v) => v != null);
      const mean = avg(vals);
      if (mean !== null) (qualityByModule[module] ??= []).push(mean);
      qualityRows.push({
        email: entry.email,
        name: nameOf[entry.email] ?? "",
        module,
        ...Object.fromEntries(QUALITY_IDS.map((id) => [id, entry.values[id] ?? null])),
        average: round1(mean),
        comment: entry.comment,
        at: entry.at,
      });
    } else if (entry.scope === "course") {
      IMPACT_IDS.forEach((id) => entry.values[id] != null && impactValues.push(entry.values[id]));
      impactRows.push({
        email: entry.email,
        name: nameOf[entry.email] ?? "",
        ...Object.fromEntries(IMPACT_IDS.map((id) => [id, entry.values[id] ?? null])),
        comment: entry.comment,
        followUp: people.find((p) => p.email === entry.email)?.follow_up_consent ? "yes" : "no",
        at: entry.at,
      });
    }
  }

  // --- lesson progress ---
  const lessonMap = new Map();
  const touch = (email, lessonId) => {
    const key = `${email}|${lessonId}`;
    if (!lessonMap.has(key)) lessonMap.set(key, { email, name: nameOf[email] ?? "", lesson: lessonId });
    return lessonMap.get(key);
  };
  for (const p of progress.rows) Object.assign(touch(p.participant_email, p.lesson_id), { completed: p.completed ? "yes" : "no", quiz: p.quiz_score });
  for (const v of videos.rows) {
    Object.assign(touch(v.participant_email, v.lesson_id), {
      videoMinutes: round1(v.watched_seconds / 60),
      watchedToEnd: v.watched ? "yes" : "no",
      seeks: v.seek_count,
    });
  }
  for (const c of checkpoints.rows) {
    Object.assign(touch(c.participant_email, c.lesson_id), { cpQuestions: c.questions, cpFirstTry: c.first_try_correct });
  }
  const lessonRows = [...lessonMap.values()].sort((a, b) =>
    a.email === b.email ? a.lesson.localeCompare(b.lesson, "en", { numeric: true }) : a.email.localeCompare(b.email),
  );
  const lessonsCompleted = {};
  for (const p of progress.rows) if (p.completed) lessonsCompleted[p.participant_email] = (lessonsCompleted[p.participant_email] ?? 0) + 1;

  // --- participants ---
  const participantRows = people.map((p) => {
    const passed = passedModules.get(p.email)?.size ?? 0;
    return {
      name: p.name,
      email: p.email,
      country: p.country,
      institution: p.institution,
      role: p.role,
      gender: p.gender,
      ageRange: p.age_range,
      registered: p.consent_at,
      verified: p.email_verified ? "yes" : "no",
      wantsCertificate: p.wants_certificate ? "yes" : "no",
      lessons: lessonsCompleted[p.email] ?? 0,
      modulesPassed: passed,
      certificate: p.wants_certificate && p.email_verified && passed === quizLessonIds.length ? "yes" : "no",
      followUp: p.follow_up_consent == null ? "" : p.follow_up_consent ? "yes" : "no",
    };
  });

  // --- workbook ---
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "AGRI-TOUR MOOC";
  workbook.created = new Date();

  const completedCourse = participantRows.filter((r) => r.modulesPassed === quizLessonIds.length).length;
  const byCountry = {};
  for (const r of participantRows) byCountry[r.country || "(not given)"] = (byCountry[r.country || "(not given)"] ?? 0) + 1;
  const indicatorRows = [
    { indicator: "Registered participants", value: people.length, note: "All registrations in the database" },
    { indicator: "Participants with confirmed email", value: participantRows.filter((r) => r.verified === "yes").length },
    {
      indicator: "Participants who passed all module tests",
      value: completedCourse,
      note: people.length ? `${Math.round((completedCourse / people.length) * 100)}% of registered participants` : "",
    },
    ...Object.entries(byCountry).map(([country, n]) => ({ indicator: `Registered — ${country}`, value: n })),
    ...Object.keys(quizModules).map((m) => ({
      indicator: `Average learning gain ${m} (percentage points)`,
      value: round1(avg(gainsByModule[m] ?? [])),
      note: `${(gainsByModule[m] ?? []).length} participants with pre-test and test`,
    })),
    ...Object.keys(quizModules).map((m) => ({
      indicator: `Average course quality ${m} (1–5)`,
      value: round1(avg(qualityByModule[m] ?? [])),
      note: `${(qualityByModule[m] ?? []).length} responses`,
    })),
    {
      indicator: "Impact statements: share agreeing (4 or 5)",
      value: impactValues.length ? `${Math.round((impactValues.filter((v) => v >= 4).length / impactValues.length) * 100)}%` : null,
      note: `${impactRows.length} participants answered`,
    },
    {
      indicator: "Registration rate and drop-out points",
      value: null,
      note: "From web analytics (Umami): registrations ÷ visitors who pressed “Start the course”; step views per lesson",
    },
  ];
  addSheet(workbook, "Indicators", [["Indicator", "indicator", 52], ["Value", "value", 14], ["Note", "note", 60]], indicatorRows);

  addSheet(
    workbook,
    "Participants",
    [
      ["Name", "name", 24], ["Email", "email", 30], ["Country", "country"], ["Institution", "institution", 28],
      ["Role", "role", 22], ["Gender", "gender", 12], ["Age range", "ageRange", 12], ["Registered", "registered", 20],
      ["Email confirmed", "verified", 10], ["Wants certificate", "wantsCertificate", 10], ["Lessons completed", "lessons", 10],
      ["Modules passed", "modulesPassed", 10], ["Certificate issued", "certificate", 10], ["Follow-up consent", "followUp", 10],
    ],
    participantRows,
  );
  addSheet(
    workbook,
    "Test results",
    [
      ["Name", "name", 24], ["Email", "email", 30], ["Module", "module", 8], ["First score %", "first", 10],
      ["First attempt", "firstAt", 20], ["Best score %", "best", 10], ["Attempts", "attempts", 10],
      ["Last attempt", "lastAt", 20], [`Passed (≥${passScore}%)`, "passed", 10],
    ],
    testRows,
  );
  addSheet(
    workbook,
    "Pre-test and post-test",
    [
      ["Name", "name", 24], ["Email", "email", 30], ["Module", "module", 8], ["Pre-test %", "pre", 10],
      ["Pre-test date", "preAt", 20], ["Post-test % (same questions, first test attempt)", "post", 18],
      ["Post-test date", "postAt", 20], ["Learning gain (pp)", "gain", 12], ["Full test, first attempt %", "full", 12],
    ],
    prePostRows,
  );
  addSheet(
    workbook,
    "Course quality",
    [
      ["Name", "name", 24], ["Email", "email", 30], ["Module", "module", 8],
      ...QUALITY_IDS.map((id) => [QUALITY_LABELS[id], id, 14]), ["Average", "average", 9], ["Comment", "comment", 50],
      ["Answered", "at", 20],
    ],
    qualityRows,
  );
  addSheet(
    workbook,
    "Course impact",
    [
      ["Name", "name", 24], ["Email", "email", 30], ...IMPACT_IDS.map((id) => [IMPACT_LABELS[id], id, 18]),
      ["Comment", "comment", 50], ["Follow-up consent", "followUp", 10], ["Answered", "at", 20],
    ],
    impactRows,
  );
  addSheet(
    workbook,
    "Lesson progress",
    [
      ["Name", "name", 24], ["Email", "email", 30], ["Lesson", "lesson", 9], ["Completed", "completed", 10],
      ["Test score %", "quiz", 10], ["Video minutes", "videoMinutes", 10], ["Watched to end", "watchedToEnd", 10],
      ["Seeks", "seeks", 8], ["In-video questions", "cpQuestions", 10], ["Correct at first try", "cpFirstTry", 10],
    ],
    lessonRows,
  );
  return workbook;
}
