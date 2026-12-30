/**
 * Builds the offline PDFs offered on the site — two per module, from src/data/course-content.ts:
 *   public/downloads/agri-tour-<module id>-lessons.pdf    the lesson texts (scripts)
 *   public/downloads/agri-tour-<module id>-materials.pdf  worksheets with space to write, glossary, case studies…
 *
 * They are generated on every deploy (never committed), so they always match the site. The graded test and the
 * answers to quick checks are left out. Needs Chrome, Chromium or Edge; set CHROME_PATH if it isn't found.
 */
import { execFile } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";
import { transform } from "esbuild";

const run = promisify(execFile);
const root = resolve(import.meta.dirname, "..");
const publicDir = join(root, "public");
const outDir = join(publicDir, "downloads");
const SITE = "https://mooc.agri-tour.eu";

const chrome = [
  process.env.CHROME_PATH,
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
].find((p) => p && existsSync(p));
if (!chrome) throw new Error("No Chrome, Chromium or Edge found — set CHROME_PATH.");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const video = (id) => `https://www.youtube.com/watch?v=${id}`;
const link = (url) => `<a href="${esc(url)}">${esc(url)}</a>`;

/** Print version of lesson/material HTML: no quick-check slots, folded sections open, images loaded at once. */
const printable = (html) =>
  html
    .replace(/<div class="micro-quiz-slot"[^>]*><\/div>/g, "")
    .replace(/<details(?![^>]*\bopen\b)/g, "<details open")
    .replace(/ loading="lazy"/g, "");

const CSS = `
@page { size: A4; margin: 18mm 17mm; }
* { box-sizing: border-box; }
body { font: 10.5pt/1.5 Arial, "Liberation Sans", "DejaVu Sans", sans-serif; color: #111; margin: 0; }
h1 { font-size: 22pt; line-height: 1.2; color: #005bac; margin: 0 0 4mm; }
h2 { font-size: 16pt; line-height: 1.25; color: #005bac; margin: 0 0 4mm; }
h3 { font-size: 12.5pt; margin: 6mm 0 2mm; }
h4 { font-size: 11pt; margin: 4mm 0 1mm; }
h2, h3, h4 { break-after: avoid; }
p, li, dd { orphans: 3; widows: 3; }
a { color: #005bac; overflow-wrap: anywhere; }
section { break-before: page; }
table { width: 100%; border-collapse: collapse; margin: 3mm 0; font-size: 9.5pt; }
th, td { border: 1px solid #bbb; padding: 1.5mm 2mm; text-align: left; vertical-align: top; }
th { background: #eef4fa; }
tr, figure { break-inside: avoid; }
figure { margin: 4mm 0; }
img { max-width: 100%; max-height: 200mm; }
figcaption, .muted { color: #555; font-size: 9pt; }
summary { font-weight: bold; list-style: none; }
dt { font-weight: bold; break-after: avoid; }
dd { margin: 0 0 2mm; }
.logos { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14mm; }
.logos img { height: 16mm; }
.box { border: 1px solid #bbb; border-radius: 2mm; padding: 3mm 4mm; margin: 5mm 0; break-inside: avoid; }
.field { break-inside: avoid; margin: 0 0 4mm; }
.field b { display: block; margin-bottom: 1mm; }
.field i { display: block; height: 8mm; border-bottom: 1px solid #999; }
.check { list-style: none; padding: 0; }
.check li::before { content: "\\2610\\00a0\\00a0"; }
`;

const page = (title, body) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title>
<base href="${pathToFileURL(publicDir).href}/"><style>${CSS}</style></head><body>${body}</body></html>`;

const cover = (module, kind, text) => `
<div class="logos"><img src="agritour-logo.jpg" alt="AGRI-TOUR"><img src="eu-cofunded.webp" alt="Co-funded by the European Union"></div>
<h1>${esc(module.title)}</h1>
<p><strong>${kind}</strong></p>
<p>${esc(module.intro)}</p>
<div class="box">${text}</div>`;

function lessonsHtml(module) {
  const lessons = module.lessons.map((l) => {
    const task = l.aiSummaryPrompt
      ? `<div class="box"><strong>Written task</strong><p>${esc(l.aiSummaryPrompt)}</p></div>`
      : "";
    const vid = l.video ? `<p class="muted">Video (when you are online): ${link(video(l.video.youtubeId))}</p>` : "";
    const test = l.quiz ? `<div class="box">Take the module test online: ${link(`${SITE}/#/lesson/${l.id}`)}</div>` : "";
    return `<section><h2>${esc(l.title)}</h2>${vid}${printable(l.content)}${task}${test}</section>`;
  });
  return page(
    `${module.title} — lesson texts`,
    cover(
      module,
      "Lesson texts for offline study",
      `Read these texts when internet access is limited. Watch the videos and take the module test on ${link(SITE)} when you are online.`,
    ) + lessons.join(""),
  );
}

function materialHtml(m) {
  const parts = [`<h2>${esc(m.title)}</h2>`];
  if (m.body) parts.push(printable(m.body));
  if (m.checklistItems) parts.push(`<ul class="check">${m.checklistItems.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`);
  if (m.worksheetFields)
    parts.push(...m.worksheetFields.map((f) => `<div class="field"><b>${esc(f)}</b><i></i><i></i><i></i></div>`));
  if (m.url) parts.push(`<p>${link(new URL(m.url, `${SITE}/`).href)}</p>`);
  return `<section>${parts.join("")}</section>`;
}

function materialsHtml(module) {
  // Items that are only a link share one page instead of taking a page each.
  const isLinkOnly = (m) => m.url && !m.body && !m.checklistItems && !m.worksheetFields;
  const links = module.supplementaryMaterials.filter(isLinkOnly);
  const linkList = links.length
    ? `<h2>Online materials</h2><ul>${links.map((m) => `<li>${esc(m.title)}<br>${link(new URL(m.url, `${SITE}/`).href)}</li>`).join("")}</ul>`
    : "";
  const refs = module.references.length
    ? `<h2>References</h2><ul>${module.references.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>`
    : "";
  return page(
    `${module.title} — worksheets and materials`,
    cover(
      module,
      "Worksheets and supplementary materials",
      `Print these pages or fill them in on your device. The course is at ${link(SITE)}.`,
    ) +
      module.supplementaryMaterials.filter((m) => !isLinkOnly(m)).map(materialHtml).join("") +
      (linkList || refs ? `<section>${linkList}${refs}</section>` : ""),
  );
}

async function makePdf({ name, html }, profile) {
  const htmlPath = join(work, `${name}.html`);
  const pdfPath = join(outDir, `${name}.pdf`);
  writeFileSync(htmlPath, html);
  await run(
    chrome,
    [
      "--headless=new", "--disable-gpu", "--no-sandbox", "--no-first-run", `--user-data-dir=${profile}`,
      "--no-pdf-header-footer", `--print-to-pdf=${pdfPath}`, pathToFileURL(htmlPath).href,
    ],
    { timeout: 120_000 },
  );
  if (!existsSync(pdfPath) || statSync(pdfPath).size < 5_000) throw new Error(`${name}.pdf was not created`);
  console.log(`${name}.pdf  ${Math.round(statSync(pdfPath).size / 1024)} kB`);
}

const work = mkdtempSync(join(tmpdir(), "agri-tour-"));
try {
  const source = readFileSync(join(root, "src/data/course-content.ts"), "utf8");
  const { code } = await transform(source, { loader: "ts", format: "esm" });
  writeFileSync(join(work, "content.mjs"), code);
  const { course } = await import(pathToFileURL(join(work, "content.mjs")).href);

  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
  const jobs = course.modules.flatMap((module) => [
    { name: `agri-tour-${module.id}-lessons`, html: lessonsHtml(module) },
    { name: `agri-tour-${module.id}-materials`, html: materialsHtml(module) },
  ]);
  // A few at a time; each worker has its own browser profile so the instances don't block each other.
  const worker = async (id) => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await makePdf(job, join(work, `profile${id}`));
  };
  await Promise.all([1, 2, 3, 4].map(worker));
} finally {
  try {
    rmSync(work, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  } catch {
    console.warn(`Temporary folder left behind (still in use): ${work}`);
  }
}
