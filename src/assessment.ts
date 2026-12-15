/**
 * Measurement instruments for project reporting (usability review, section 8.4):
 * - a pre-test at the start of each module: the same questions are part of the module test, so
 *   the difference between the two scores measures the learning produced by the module;
 * - quality questions at the end of each module (1–5 scale);
 * - impact questions at the end of the course (1–5 scale) + consent to a follow-up email.
 * Everything is kept in the browser and, for registered learners, sent to the backend.
 */
import type { Lesson, Module, QuizQuestion } from "./course";
import { loadJson, saveJson } from "./storage";

export const PRETEST_SIZE = 5;

export interface AnswerRecord {
  selected: number;
  correct: boolean;
}
export type AnswerMap = Record<string, AnswerRecord>;

export interface LikertItem {
  id: string;
  text: string;
}

export const LIKERT_LABELS = ["Completely disagree", "Disagree", "Neither agree nor disagree", "Agree", "Completely agree"];

export const QUALITY_QUESTIONS: LikertItem[] = [
  { id: "clear", text: "The contents of this module were clear." },
  { id: "useful", text: "The contents are useful for my studies or my work." },
  { id: "relevant", text: "The examples are relevant to the Pacific context." },
  { id: "engaging", text: "The videos and activities kept my attention." },
  { id: "recommend", text: "I would recommend this module to a colleague." },
];

export const IMPACT_QUESTIONS: LikertItem[] = [
  { id: "able-to-design", text: "I feel more able to design an agritourism or food experience." },
  { id: "intend-to-apply", text: "I intend to apply what I learned in my studies or work." },
  { id: "career-interest", text: "The course increased my interest in a career in agriculture, food or tourism." },
];

export function testLessonOf(module: Module): Lesson | undefined {
  return module.lessons.find((l) => l.quiz);
}

/** Evenly spread questions of the module test (e.g. 1, 3, 5, 7, 9 of 10), so every unit is represented. */
export function pretestQuestions(module: Module): QuizQuestion[] {
  const questions = testLessonOf(module)?.quiz?.questions ?? [];
  const n = Math.min(PRETEST_SIZE, questions.length);
  return Array.from({ length: n }, (_, i) => questions[Math.floor((i * questions.length) / n)]);
}

export function scoreOf(questions: QuizQuestion[], answers: AnswerMap): { correct: number; score: number } {
  const correct = questions.filter((q) => answers[q.id]?.correct).length;
  return { correct, score: questions.length ? Math.round((correct / questions.length) * 100) : 0 };
}

// --- local storage -----------------------------------------------------------

interface PretestRecord {
  score: number;
  answers: AnswerMap;
  takenAt: string;
}
interface TestAttempt {
  score: number;
  answers: AnswerMap;
  attemptedAt: string;
}
interface SurveyRecord {
  values: Record<string, number>;
  comment: string;
  answeredAt: string;
}

const PRETEST_KEY = "course-pretests";
const TEST_ATTEMPTS_KEY = "course-test-attempts";
const SURVEY_KEY = "course-surveys";

export function getPretest(moduleId: string): PretestRecord | undefined {
  return loadJson<Record<string, PretestRecord>>(PRETEST_KEY, {})[moduleId];
}

export function savePretest(moduleId: string, record: PretestRecord) {
  const all = loadJson<Record<string, PretestRecord>>(PRETEST_KEY, {});
  all[moduleId] = record;
  saveJson(PRETEST_KEY, all);
}

export function getTestAttempts(lessonId: string): TestAttempt[] {
  return loadJson<Record<string, TestAttempt[]>>(TEST_ATTEMPTS_KEY, {})[lessonId] ?? [];
}

export function addTestAttempt(lessonId: string, attempt: TestAttempt) {
  const all = loadJson<Record<string, TestAttempt[]>>(TEST_ATTEMPTS_KEY, {});
  (all[lessonId] ??= []).push(attempt);
  saveJson(TEST_ATTEMPTS_KEY, all);
}

/** scope: "module:m1" … "module:m8" for quality questions, "course" for the impact questions. */
export function getSurvey(scope: string): SurveyRecord | undefined {
  return loadJson<Record<string, SurveyRecord>>(SURVEY_KEY, {})[scope];
}

export function saveSurvey(scope: string, record: SurveyRecord) {
  const all = loadJson<Record<string, SurveyRecord>>(SURVEY_KEY, {});
  all[scope] = record;
  saveJson(SURVEY_KEY, all);
}
