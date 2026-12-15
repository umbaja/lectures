/**
 * Turns a lesson into a guided sequence of steps — one stimulus per screen (usability review, sections 4–7):
 * title + video, then the text in short blocks (one <h3> section each) with each quick check placed right after
 * the block it belongs to, then the written summary, the module test, the module feedback, and a completion step.
 */
import type { Lesson, QuizQuestion } from "./course";

export type Step =
  | { kind: "video" }
  | { kind: "reading"; html: string; heading: string }
  | { kind: "quick-check"; question: QuizQuestion }
  | { kind: "summary" }
  | { kind: "test" }
  | { kind: "feedback" }
  | { kind: "complete" };

export const STEP_LABELS: Record<Step["kind"], string> = {
  video: "Video",
  reading: "Reading",
  "quick-check": "Quick check",
  summary: "Summary",
  test: "Module test",
  feedback: "Your feedback",
  complete: "Finish",
};

const BLOCK_TAGS = new Set(["div", "details", "section", "table", "ul", "ol", "dl", "blockquote", "figure", "article"]);

/**
 * Splits lesson HTML before every top-level <h3>. Headings nested inside another block (e.g. a <details>) never
 * start a new step, so the markup of each block stays well-formed. Text before the first heading joins the
 * first block.
 */
export function splitIntoBlocks(html: string): string[] {
  const cuts: number[] = [];
  let depth = 0;
  const tagRe = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)\b[^>]*?(\/?)>/g;
  let m: RegExpExecArray | null;
  while ((m = tagRe.exec(html))) {
    const [, closing, rawName, selfClosing] = m;
    const name = rawName.toLowerCase();
    if (!closing && name === "h3" && depth === 0) cuts.push(m.index);
    if (BLOCK_TAGS.has(name) && !selfClosing) depth += closing ? -1 : 1;
    if (depth < 0) depth = 0;
  }
  if (cuts.length === 0) return html.trim() ? [html.trim()] : [];
  const blocks: string[] = [];
  const lead = html.slice(0, cuts[0]).trim();
  cuts.forEach((start, i) => {
    const end = i + 1 < cuts.length ? cuts[i + 1] : html.length;
    blocks.push(html.slice(start, end).trim());
  });
  if (lead) blocks[0] = `${lead}\n${blocks[0]}`;
  return blocks.filter(Boolean);
}

function headingOf(block: string): string {
  const m = /<h3[^>]*>([\s\S]*?)<\/h3>/i.exec(block);
  return m ? m[1].replace(/<[^>]+>/g, "").trim() : "";
}

export interface StepContext {
  /** Show the module feedback step (registered learners, last lesson of a module). */
  includeFeedback: boolean;
}

export function buildLessonSteps(lesson: Lesson, ctx: StepContext): Step[] {
  const steps: Step[] = [];
  if (lesson.video) steps.push({ kind: "video" });

  const quizzesById = new Map((lesson.microQuizzes ?? []).map((q) => [q.id, q]));
  const placed = new Set<string>();
  const slotRe = /<div class="micro-quiz-slot" data-micro-quiz-id="([^"]+)"><\/div>/g;

  for (const block of splitIntoBlocks(lesson.content)) {
    const found: QuizQuestion[] = [];
    const html = block.replace(slotRe, (_, id: string) => {
      const q = quizzesById.get(id);
      if (q) found.push(q);
      return "";
    });
    if (html.replace(/<[^>]+>/g, "").trim()) steps.push({ kind: "reading", html, heading: headingOf(html) });
    for (const q of found) {
      steps.push({ kind: "quick-check", question: q });
      placed.add(q.id);
    }
  }
  // Quick checks whose placeholder is missing from the text still get their own step.
  for (const q of lesson.microQuizzes ?? []) {
    if (!placed.has(q.id)) steps.push({ kind: "quick-check", question: q });
  }

  if (lesson.aiSummaryPrompt) steps.push({ kind: "summary" });
  if (lesson.quiz) steps.push({ kind: "test" });
  if (ctx.includeFeedback) steps.push({ kind: "feedback" });
  steps.push({ kind: "complete" });
  return steps;
}
