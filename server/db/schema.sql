-- AGRI-TOUR MOOC — backend schema (Railway Postgres).
-- Applied automatically on every server startup (see src/db.js) — every
-- statement is safe to re-run.

create table if not exists participants (
  email text primary key,
  name text not null,
  wants_certificate boolean not null default false,
  consent_at timestamptz not null default now()
);

-- Email confirmation (so a certificate can't be claimed under an email the
-- registrant doesn't actually control) and a short public id used to build a
-- shareable certificate link (LinkedIn "Add to Profile", Facebook, etc.)
-- without exposing the participant's email in the URL.
alter table participants add column if not exists email_verified boolean not null default false;
alter table participants add column if not exists verification_token text;
alter table participants add column if not exists verification_token_expires timestamptz;
alter table participants add column if not exists certificate_id text unique;

create table if not exists progress (
  participant_email text not null references participants(email),
  lesson_id text not null,
  completed boolean,
  quiz_score int,
  updated_at timestamptz not null default now(),
  primary key (participant_email, lesson_id)
);

-- One row per attempt: a registered learner may answer the same in-video
-- checkpoint more than once (a wrong answer rewinds them for another try).
create table if not exists checkpoint_answers (
  id bigint generated always as identity primary key,
  participant_email text not null references participants(email),
  lesson_id text not null,
  checkpoint_id text not null,
  selected_index int not null,
  correct boolean not null,
  attempt int not null,
  answered_at timestamptz not null default now()
);

-- Running total per lesson's video: how long they actually watched, and how
-- many times they jumped the seek bar more than a couple of seconds.
create table if not exists video_watch (
  participant_email text not null references participants(email),
  lesson_id text not null,
  watched_seconds int not null default 0,
  seek_count int not null default 0,
  watched boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (participant_email, lesson_id)
);

create table if not exists summary_reviews (
  id bigint generated always as identity primary key,
  participant_email text not null references participants(email),
  lesson_id text not null,
  summary_text text not null,
  ai_feedback text not null,
  passed boolean,
  created_at timestamptz not null default now()
);

-- Safe to re-run: adds the column if an earlier version of this file already
-- created the table without it.
alter table summary_reviews add column if not exists passed boolean;

-- Profile collected at registration for project reporting (usability review, section 8).
-- Gender and age range are optional.
alter table participants add column if not exists country text;
alter table participants add column if not exists institution text;
alter table participants add column if not exists role text;
alter table participants add column if not exists gender text;
alter table participants add column if not exists age_range text;
alter table participants add column if not exists follow_up_consent boolean;

-- Every attempt of a module test with all answers ({questionId: {selected, correct}}), so first score, best
-- score, number of attempts and the post-test part of the learning gain can be derived.
create table if not exists test_attempts (
  id bigint generated always as identity primary key,
  participant_email text not null references participants(email),
  lesson_id text not null,
  score int not null,
  passed boolean not null,
  answers jsonb not null default '{}'::jsonb,
  attempted_at timestamptz not null default now()
);

-- Pre-test at the start of a module: a subset of the module test's questions, asked before the first lesson.
create table if not exists pretests (
  participant_email text not null references participants(email),
  module_id text not null,
  score int not null,
  answers jsonb not null default '{}'::jsonb,
  taken_at timestamptz not null default now(),
  primary key (participant_email, module_id)
);

-- Quality questions per module (scope 'module:m1' …) and impact questions at the end of the course
-- (scope 'course'), 1–5 scale, plus an optional comment (question_id 'comment', text_value).
create table if not exists survey_responses (
  participant_email text not null references participants(email),
  scope text not null,
  question_id text not null,
  value smallint,
  text_value text,
  answered_at timestamptz not null default now(),
  primary key (participant_email, scope, question_id)
);
