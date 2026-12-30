import crypto from "node:crypto";
import express from "express";
import cors from "cors";
import { pool, migrate } from "./db.js";
import { buildExportWorkbook } from "./export.js";

const PASS_SCORE = 70;
// The lesson that holds each module's proficiency test (its last lesson). Most modules have 5 content
// lessons + the test (m<N>-l6); a module whose partner delivered 6 learning units has the test as
// m<N>-l7. Keep in step with src/data/course-content.ts — the certificate depends on this list.
const QUIZ_LESSON_IDS = ["m1-l6", "m2-l6", "m3-l6", "m4-l6", "m5-l7", "m6-l7", "m7-l7", "m8-l7"];
const VERIFICATION_TOKEN_TTL_HOURS = 48;

function generateToken() {
  return crypto.randomBytes(32).toString("hex");
}

function generateCertificateId() {
  return crypto.randomBytes(9).toString("base64url");
}

/** Fire-and-log: a failed verification email should never crash registration. */
async function sendVerificationEmail(email, name, token) {
  const apiKey = process.env.RESEND_API_KEY;
  const frontendUrl = (process.env.FRONTEND_URL || "").replace(/\/+$/, "");
  if (!apiKey || !frontendUrl) {
    console.warn("sendVerificationEmail: RESEND_API_KEY or FRONTEND_URL not set — skipping email send.");
    return false;
  }
  const verifyUrl = `${frontendUrl}/?verify=${encodeURIComponent(token)}&email=${encodeURIComponent(email)}`;
  const from = process.env.EMAIL_FROM || "AGRI-TOUR MOOC <onboarding@resend.dev>";
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        from,
        to: [email],
        subject: "Confirm your email — AGRI-TOUR MOOC",
        html:
          `<p>Hi ${escapeHtmlForEmail(name)},</p>` +
          `<p>Thanks for registering for the AGRI-TOUR MOOC. Confirm your email to unlock the module tests ` +
          `and certificate:</p>` +
          `<p><a href="${verifyUrl}">Confirm my email</a></p>` +
          `<p>This link expires in ${VERIFICATION_TOKEN_TTL_HOURS} hours. If you didn't request this, you can ` +
          `ignore this email.</p>`,
      }),
    });
    if (!res.ok) {
      console.error("sendVerificationEmail: Resend API error:", res.status, await res.text().catch(() => ""));
      return false;
    }
    return true;
  } catch (err) {
    console.error("sendVerificationEmail: threw:", err);
    return false;
  }
}

function escapeHtmlForEmail(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

const SYSTEM_PROMPT =
  "You are grading a short learner summary for the AGRI-TOUR agritourism MOOC, to decide whether the lesson " +
  "can be marked complete — the learner cannot mark it complete themselves, only you can. Call the " +
  "evaluate_summary tool with your judgment. Set passed=true only if the summary shows genuine understanding " +
  "of the lesson's key ideas in the learner's own words — not a near-empty response, a copy of the prompt, or " +
  "something clearly off-topic. Be a fair but real check: vague or generic summaries should not pass. Write " +
  "feedback directly to the learner (120-180 words, plain English): confirm what they got right, note " +
  "anything inaccurate or missing, and if it didn't pass, say plainly what to add or fix to pass next time.";

const EVALUATE_SUMMARY_TOOL = {
  name: "evaluate_summary",
  description: "Record the grading decision for a learner's lesson summary.",
  input_schema: {
    type: "object",
    properties: {
      passed: {
        type: "boolean",
        description: "True only if the summary demonstrates real understanding of the lesson's key ideas.",
      },
      feedback: {
        type: "string",
        description: "Brief, encouraging, specific feedback for the learner (120-180 words).",
      },
    },
    required: ["passed", "feedback"],
  },
};

const app = express();
// Writes are tied to whatever email the client sends (no further auth layer),
// the same openness model the earlier Supabase anon-key setup had — so CORS
// is intentionally permissive rather than a real security boundary.
app.use(cors());
app.use(express.json({ limit: "100kb" }));

app.get("/health", (_req, res) => res.json({ ok: true }));

app.post("/api/participants", async (req, res) => {
  const { email, name, wantsCertificate, consentAt } = req.body ?? {};
  if (!email || !name) return res.status(400).json({ error: "email and name are required" });
  const profile = ["country", "institution", "role", "gender", "ageRange"].map((key) => {
    const value = req.body?.[key];
    return typeof value === "string" && value.trim() ? value.trim().slice(0, 200) : null;
  });
  try {
    const existing = await pool.query(
      `select email_verified, certificate_id from participants where email = $1`,
      [email],
    );
    const alreadyVerified = existing.rows[0]?.email_verified === true;
    const certificateId = existing.rows[0]?.certificate_id || generateCertificateId();

    let emailSent = false;
    if (alreadyVerified) {
      await pool.query(
        `update participants set name = $2, wants_certificate = $3, consent_at = $4,
           country = coalesce($5, country), institution = coalesce($6, institution), role = coalesce($7, role),
           gender = coalesce($8, gender), age_range = coalesce($9, age_range)
         where email = $1`,
        [email, name, Boolean(wantsCertificate), consentAt || new Date().toISOString(), ...profile],
      );
    } else {
      const token = generateToken();
      const expires = new Date(Date.now() + VERIFICATION_TOKEN_TTL_HOURS * 3600 * 1000).toISOString();
      await pool.query(
        `insert into participants
           (email, name, wants_certificate, consent_at, certificate_id, verification_token, verification_token_expires,
            country, institution, role, gender, age_range)
         values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
         on conflict (email) do update set
           name = $2, wants_certificate = $3, consent_at = $4,
           certificate_id = coalesce(participants.certificate_id, $5),
           verification_token = $6, verification_token_expires = $7,
           country = coalesce($8, participants.country), institution = coalesce($9, participants.institution),
           role = coalesce($10, participants.role), gender = coalesce($11, participants.gender),
           age_range = coalesce($12, participants.age_range)`,
        [email, name, Boolean(wantsCertificate), consentAt || new Date().toISOString(), certificateId, token, expires, ...profile],
      );
      emailSent = await sendVerificationEmail(email, name, token);
    }
    res.json({ ok: true, emailVerified: alreadyVerified, emailSent, certificateId });
  } catch (err) {
    console.error("participants upsert failed:", err);
    res.status(500).json({ error: "database error" });
  }
});

app.get("/api/verify-email", async (req, res) => {
  const { token, email } = req.query;
  if (!token || !email) return res.status(400).json({ error: "token and email are required" });
  try {
    const result = await pool.query(
      `update participants
       set email_verified = true, verification_token = null, verification_token_expires = null
       where email = $1 and verification_token = $2 and verification_token_expires > now()
       returning name, email`,
      [email, token],
    );
    if (result.rows.length === 0) {
      return res.status(400).json({ error: "This verification link is invalid or has expired." });
    }
    res.json({ ok: true, name: result.rows[0].name, email: result.rows[0].email });
  } catch (err) {
    console.error("verify-email failed:", err);
    res.status(500).json({ error: "database error" });
  }
});

app.get("/api/participants/:email/status", async (req, res) => {
  try {
    const result = await pool.query(
      `select email_verified, certificate_id from participants where email = $1`,
      [req.params.email],
    );
    if (result.rows.length === 0) return res.status(404).json({ error: "not found" });
    res.json({ emailVerified: result.rows[0].email_verified, certificateId: result.rows[0].certificate_id });
  } catch (err) {
    console.error("participant status lookup failed:", err);
    res.status(500).json({ error: "database error" });
  }
});

/** Public, read-only: what a LinkedIn/Facebook visitor sees when they open a shared certificate link. */
app.get("/api/certificate/:certificateId", async (req, res) => {
  try {
    const participantResult = await pool.query(
      `select email, name, wants_certificate, email_verified, consent_at
       from participants where certificate_id = $1`,
      [req.params.certificateId],
    );
    if (participantResult.rows.length === 0) return res.status(404).json({ error: "not found" });
    const participant = participantResult.rows[0];

    const progressResult = await pool.query(
      `select lesson_id, completed, quiz_score from progress
       where participant_email = $1 and lesson_id = any($2::text[])`,
      [participant.email, QUIZ_LESSON_IDS],
    );
    const byLesson = Object.fromEntries(progressResult.rows.map((r) => [r.lesson_id, r]));
    const modulesPassed = QUIZ_LESSON_IDS.filter(
      (id) => byLesson[id]?.completed === true && (byLesson[id]?.quiz_score ?? 0) >= PASS_SCORE,
    ).length;
    const earned = participant.wants_certificate && participant.email_verified && modulesPassed === QUIZ_LESSON_IDS.length;

    if (!earned) return res.status(404).json({ error: "Certificate not found or not yet earned." });

    res.json({
      name: participant.name,
      courseTitle: "Agritourism applied in the Pacific",
      modulesPassed,
      totalModules: QUIZ_LESSON_IDS.length,
      issuedAt: participant.consent_at,
    });
  } catch (err) {
    console.error("certificate lookup failed:", err);
    res.status(500).json({ error: "database error" });
  }
});

app.post("/api/progress", async (req, res) => {
  const { email, lessonId, completed, quizScore } = req.body ?? {};
  if (!email || !lessonId) return res.status(400).json({ error: "email and lessonId are required" });
  try {
    await pool.query(
      `insert into progress (participant_email, lesson_id, completed, quiz_score, updated_at)
       values ($1, $2, $3, $4, now())
       on conflict (participant_email, lesson_id)
       do update set
         completed = coalesce($3, progress.completed),
         quiz_score = coalesce($4, progress.quiz_score),
         updated_at = now()`,
      [email, lessonId, completed ?? null, quizScore ?? null],
    );
    res.json({ ok: true });
  } catch (err) {
    console.error("progress upsert failed:", err);
    res.status(500).json({ error: "database error" });
  }
});

app.post("/api/checkpoint-answers", async (req, res) => {
  const { email, lessonId, checkpointId, selectedIndex, correct, attempt, answeredAt } = req.body ?? {};
  if (!email || !lessonId || !checkpointId) return res.status(400).json({ error: "missing fields" });
  try {
    await pool.query(
      `insert into checkpoint_answers
         (participant_email, lesson_id, checkpoint_id, selected_index, correct, attempt, answered_at)
       values ($1, $2, $3, $4, $5, $6, $7)`,
      [email, lessonId, checkpointId, selectedIndex, Boolean(correct), attempt, answeredAt || new Date().toISOString()],
    );
    res.json({ ok: true });
  } catch (err) {
    console.error("checkpoint_answers insert failed:", err);
    res.status(500).json({ error: "database error" });
  }
});

app.post("/api/video-watch", async (req, res) => {
  const { email, lessonId, watchedSeconds, seekCount, watched } = req.body ?? {};
  if (!email || !lessonId) return res.status(400).json({ error: "missing fields" });
  try {
    await pool.query(
      `insert into video_watch (participant_email, lesson_id, watched_seconds, seek_count, watched, updated_at)
       values ($1, $2, $3, $4, coalesce($5, false), now())
       on conflict (participant_email, lesson_id)
       do update set
         watched_seconds = $3,
         seek_count = $4,
         watched = coalesce($5, video_watch.watched),
         updated_at = now()`,
      [email, lessonId, watchedSeconds ?? 0, seekCount ?? 0, watched ?? null],
    );
    res.json({ ok: true });
  } catch (err) {
    console.error("video_watch upsert failed:", err);
    res.status(500).json({ error: "database error" });
  }
});

/** Answers are stored as {questionId: {selected, correct}} — keep only well-formed entries. */
function cleanAnswers(answers) {
  if (!answers || typeof answers !== "object") return {};
  const out = {};
  for (const [id, a] of Object.entries(answers).slice(0, 50)) {
    if (a && typeof a === "object" && Number.isInteger(a.selected)) {
      out[String(id).slice(0, 80)] = { selected: a.selected, correct: Boolean(a.correct) };
    }
  }
  return out;
}

function validScore(score) {
  return Number.isFinite(score) && score >= 0 && score <= 100;
}

app.post("/api/test-attempts", async (req, res) => {
  const { email, lessonId, score, passed, answers, attemptedAt } = req.body ?? {};
  if (!email || !lessonId || !validScore(score)) return res.status(400).json({ error: "missing fields" });
  try {
    await pool.query(
      `insert into test_attempts (participant_email, lesson_id, score, passed, answers, attempted_at)
       values ($1, $2, $3, $4, $5, $6)`,
      [email, lessonId, Math.round(score), Boolean(passed), JSON.stringify(cleanAnswers(answers)), attemptedAt || new Date().toISOString()],
    );
    res.json({ ok: true });
  } catch (err) {
    console.error("test_attempts insert failed:", err);
    res.status(500).json({ error: "database error" });
  }
});

app.post("/api/pretests", async (req, res) => {
  const { email, moduleId, score, answers, takenAt } = req.body ?? {};
  if (!email || !moduleId || !validScore(score)) return res.status(400).json({ error: "missing fields" });
  try {
    // Only the first pre-test counts: it must reflect knowledge before the module.
    await pool.query(
      `insert into pretests (participant_email, module_id, score, answers, taken_at)
       values ($1, $2, $3, $4, $5)
       on conflict (participant_email, module_id) do nothing`,
      [email, moduleId, Math.round(score), JSON.stringify(cleanAnswers(answers)), takenAt || new Date().toISOString()],
    );
    res.json({ ok: true });
  } catch (err) {
    console.error("pretests insert failed:", err);
    res.status(500).json({ error: "database error" });
  }
});

app.post("/api/surveys", async (req, res) => {
  const { email, scope, values, comment, followUpConsent } = req.body ?? {};
  if (!email || typeof scope !== "string" || !/^(module:m\d+|course)$/.test(scope)) {
    return res.status(400).json({ error: "missing fields" });
  }
  const client = await pool.connect();
  try {
    await client.query("begin");
    for (const [questionId, value] of Object.entries(values ?? {}).slice(0, 20)) {
      const v = Number(value);
      if (!Number.isInteger(v) || v < 1 || v > 5) continue;
      await client.query(
        `insert into survey_responses (participant_email, scope, question_id, value, answered_at)
         values ($1, $2, $3, $4, now())
         on conflict (participant_email, scope, question_id) do update set value = $4, answered_at = now()`,
        [email, scope, String(questionId).slice(0, 60), v],
      );
    }
    if (typeof comment === "string" && comment.trim()) {
      await client.query(
        `insert into survey_responses (participant_email, scope, question_id, text_value, answered_at)
         values ($1, $2, 'comment', $3, now())
         on conflict (participant_email, scope, question_id) do update set text_value = $3, answered_at = now()`,
        [email, scope, comment.trim().slice(0, 1500)],
      );
    }
    if (scope === "course" && typeof followUpConsent === "boolean") {
      await client.query(`update participants set follow_up_consent = $2 where email = $1`, [email, followUpConsent]);
    }
    await client.query("commit");
    res.json({ ok: true });
  } catch (err) {
    await client.query("rollback").catch(() => {});
    console.error("survey insert failed:", err);
    res.status(500).json({ error: "database error" });
  } finally {
    client.release();
  }
});

app.post("/api/evaluate-summary", async (req, res) => {
  const { lessonId, lessonTitle, prompt, summary, email } = req.body ?? {};

  if (typeof summary !== "string" || summary.trim().length < 20) {
    return res.status(400).json({ error: "Summary is too short." });
  }
  if (summary.length > 2000) {
    return res.status(400).json({ error: "Summary is too long." });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return res.status(500).json({ error: "AI feedback is not configured on this server." });

  const userPrompt =
    `Lesson: "${lessonTitle ?? "Untitled lesson"}"\n` +
    `Task given to the learner: "${prompt ?? ""}"\n\n` +
    `Learner's summary:\n"""\n${summary}\n"""`;

  let feedback;
  let passed;
  try {
    const aiRes = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 500,
        system: SYSTEM_PROMPT,
        tools: [EVALUATE_SUMMARY_TOOL],
        tool_choice: { type: "tool", name: "evaluate_summary" },
        messages: [{ role: "user", content: userPrompt }],
      }),
    });

    if (!aiRes.ok) {
      console.error("Anthropic API error:", aiRes.status, await aiRes.text());
      return res.status(502).json({ error: "AI feedback service is unavailable right now." });
    }

    const aiData = await aiRes.json();
    const toolUse = aiData.content?.find((block) => block.type === "tool_use");
    if (!toolUse || typeof toolUse.input?.feedback !== "string" || typeof toolUse.input?.passed !== "boolean") {
      console.error("evaluate-summary: unexpected Anthropic response shape:", JSON.stringify(aiData));
      return res.status(502).json({ error: "AI feedback service returned an unexpected result." });
    }
    feedback = toolUse.input.feedback;
    passed = toolUse.input.passed;
  } catch (err) {
    console.error("evaluate-summary: Anthropic call threw:", err);
    return res.status(502).json({ error: "AI feedback service is unavailable right now." });
  }

  if (email && lessonId) {
    try {
      await pool.query(
        `insert into summary_reviews (participant_email, lesson_id, summary_text, ai_feedback, passed) values ($1, $2, $3, $4, $5)`,
        [email, lessonId, summary, feedback, passed],
      );
    } catch (err) {
      console.error("summary_reviews insert failed:", err);
    }
  }

  res.json({ feedback, passed });
});

// ---------------------------------------------------------------------------
// Admin dashboard (read-only). Protected by a shared secret: set ADMIN_TOKEN
// (at least 24 random characters) in Railway → Variables. The dashboard page
// (admin.html) sends it as "Authorization: Bearer <token>". Without
// ADMIN_TOKEN these endpoints are disabled rather than open.

const ADMIN_TOKEN_MIN_LENGTH = 24;

function requireAdmin(req, res, next) {
  const expected = process.env.ADMIN_TOKEN || "";
  if (expected.length < ADMIN_TOKEN_MIN_LENGTH) {
    return res.status(503).json({ error: "Admin access is not configured on the server (ADMIN_TOKEN)." });
  }
  const header = req.get("authorization") || "";
  const given = header.startsWith("Bearer ") ? header.slice(7) : "";
  const a = crypto.createHash("sha256").update(given).digest();
  const b = crypto.createHash("sha256").update(expected).digest();
  if (!given || !crypto.timingSafeEqual(a, b)) {
    return res.status(401).json({ error: "Invalid admin token." });
  }
  res.set("Cache-Control", "no-store");
  next();
}

/** Everything the dashboard needs in one round trip; the page aggregates it with the course structure. */
app.get("/api/admin/overview", requireAdmin, async (_req, res) => {
  try {
    const [participants, progress, videos, checkpoints, summaries] = await Promise.all([
      pool.query(
        `select p.email, p.name, p.wants_certificate, p.email_verified, p.consent_at as registered_at,
                p.country, p.institution, p.role,
                greatest(
                  p.consent_at,
                  (select max(updated_at) from progress where participant_email = p.email),
                  (select max(updated_at) from video_watch where participant_email = p.email),
                  (select max(answered_at) from checkpoint_answers where participant_email = p.email),
                  (select max(created_at) from summary_reviews where participant_email = p.email)
                ) as last_activity
         from participants p
         order by p.consent_at desc`,
      ),
      pool.query(`select participant_email, lesson_id, completed, quiz_score, updated_at from progress`),
      pool.query(`select participant_email, lesson_id, watched_seconds, seek_count, watched from video_watch`),
      pool.query(
        `select participant_email, lesson_id, checkpoint_id,
                count(*)::int as attempts,
                bool_or(correct) as ever_correct,
                (array_agg(correct order by attempt, answered_at))[1] as first_correct
         from checkpoint_answers
         group by participant_email, lesson_id, checkpoint_id`,
      ),
      pool.query(
        `select participant_email, lesson_id, count(*)::int as attempts, bool_or(passed) as passed
         from summary_reviews
         group by participant_email, lesson_id`,
      ),
    ]);
    res.json({
      generatedAt: new Date().toISOString(),
      passScore: PASS_SCORE,
      participants: participants.rows,
      progress: progress.rows,
      videoWatch: videos.rows,
      checkpoints: checkpoints.rows,
      summaries: summaries.rows,
    });
  } catch (err) {
    console.error("admin overview failed:", err);
    res.status(500).json({ error: "database error" });
  }
});

/** One learner's written summaries with the AI feedback (loaded only when a learner is opened). */
app.get("/api/admin/participants/:email/summaries", requireAdmin, async (req, res) => {
  try {
    const result = await pool.query(
      `select lesson_id, summary_text, ai_feedback, passed, created_at
       from summary_reviews where participant_email = $1 order by created_at desc`,
      [req.params.email],
    );
    res.json({ summaries: result.rows });
  } catch (err) {
    console.error("admin summaries failed:", err);
    res.status(500).json({ error: "database error" });
  }
});

/** All project data as an Excel workbook (one sheet per type of data) for reporting to the EACEA. */
app.get("/api/admin/export.xlsx", requireAdmin, async (_req, res) => {
  try {
    const workbook = await buildExportWorkbook(pool, { passScore: PASS_SCORE, quizLessonIds: QUIZ_LESSON_IDS });
    const date = new Date().toISOString().slice(0, 10);
    res.set("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.set("Content-Disposition", `attachment; filename="agritour-mooc-data-${date}.xlsx"`);
    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    console.error("admin export failed:", err);
    if (!res.headersSent) res.status(500).json({ error: "export failed" });
  }
});

const port = process.env.PORT || 3000;

migrate()
  .then(() => {
    console.log("Database schema is up to date.");
    app.listen(port, () => {
      console.log(`AGRI-TOUR API listening on port ${port}`);
      const from = process.env.EMAIL_FROM || "";
      if (!from || from.includes("@resend.dev")) {
        console.warn(
          "EMAIL_FROM is not set to an address on a Resend-verified domain — Resend will only deliver " +
            "confirmation emails to the Resend account owner, not to participants. See docs/deploy-railway-backend.md.",
        );
      }
    });
  })
  .catch((err) => {
    console.error("Migration failed — not starting the server:", err);
    process.exit(1);
  });
