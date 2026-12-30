/**
 * Turns the podcast scripts (podcast/<lesson id>.txt, one "SPEAKER: text" per line) into MP3 files with the
 * ElevenLabs Text to Dialogue API:
 *   public/podcasts/<lesson id>.mp3, a transcript next to it, and the list the site reads: src/data/podcasts.json
 *
 * Only new or changed scripts are generated, because every generation costs ElevenLabs credits.
 *   node scripts/build-podcasts.mjs --check   only checks the scripts and counts characters (free, no key needed)
 *   node scripts/build-podcasts.mjs           needs ELEVENLABS_API_KEY (GitHub Actions secret, see podcasts.yml)
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const scriptDir = join(root, "podcast");
const outDir = join(root, "public/podcasts");
const manifestPath = join(root, "src/data/podcasts.json");
const API = process.env.ELEVENLABS_API_BASE ?? "https://api.elevenlabs.io";
const checkOnly = process.argv.includes("--check");
/** Constant bitrate, so pieces can simply be joined and the length follows from the file size. */
const FORMAT = "mp3_44100_64";
const BYTES_PER_SECOND = 64_000 / 8;
/** ElevenLabs recommends at most 2,000 characters per dialogue request. */
const MAX_CHARS = 1_900;

const { model, only, MAYA, LEO } = JSON.parse(readFileSync(join(scriptDir, "voices.json"), "utf8"));
const voices = { MAYA, LEO };

function parse(id) {
  const turns = [];
  let title = id;
  readFileSync(join(scriptDir, `${id}.txt`), "utf8").split(/\r?\n/).forEach((line, i) => {
    if (!line.trim()) return;
    if (line.startsWith("#")) return void (title = line.slice(1).trim());
    const m = /^([A-Z]+):\s+(.+)$/.exec(line);
    if (!m || !(m[1] in voices)) throw new Error(`${id}.txt line ${i + 1}: expected "MAYA: …" or "LEO: …"`);
    turns.push({ speaker: m[1], text: m[2].trim() });
  });
  if (!turns.length) throw new Error(`${id}.txt is empty`);
  return { title, turns };
}

/** Splits the dialogue between turns into requests of at most MAX_CHARS. */
function chunk(turns) {
  const chunks = [[]];
  let size = 0;
  for (const t of turns) {
    if (t.text.length > MAX_CHARS) throw new Error(`Turn too long: ${t.text.slice(0, 60)}…`);
    if (size + t.text.length > MAX_CHARS) {
      chunks.push([]);
      size = 0;
    }
    chunks.at(-1).push(t);
    size += t.text.length;
  }
  return chunks;
}

/** Drops an ID3 header, so that joined pieces are one clean MP3 stream. */
function audioOnly(buf) {
  if (buf.subarray(0, 3).toString("latin1") !== "ID3") return buf;
  const size = (buf[6] << 21) | (buf[7] << 14) | (buf[8] << 7) | buf[9];
  return buf.subarray(10 + size);
}

async function speak(turns) {
  const res = await fetch(`${API}/v1/text-to-dialogue?output_format=${FORMAT}`, {
    method: "POST",
    headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY, "content-type": "application/json" },
    body: JSON.stringify({
      model_id: model,
      language_code: "en",
      inputs: turns.map((t) => ({ text: t.text, voice_id: voices[t.speaker] })),
    }),
    signal: AbortSignal.timeout(300_000),
  });
  if (!res.ok) throw new Error(`ElevenLabs ${res.status}: ${(await res.text()).slice(0, 500)}`);
  return audioOnly(Buffer.from(await res.arrayBuffer()));
}

const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
const todo = [];
for (const file of readdirSync(scriptDir).filter((f) => f.endsWith(".txt")).sort()) {
  const id = file.slice(0, -4);
  /** "only" in voices.json limits (paid) generation to the listed episodes; --check still checks every script. */
  if (!checkOnly && only && !only.includes(id)) continue;
  const script = parse(id);
  const hash = createHash("sha256").update(JSON.stringify([model, voices, FORMAT, script.turns])).digest("hex").slice(0, 16);
  const chars = script.turns.reduce((n, t) => n + t.text.length, 0);
  const current = manifest[id]?.hash === hash && existsSync(join(outDir, `${id}.mp3`));
  console.log(`${id}: ${chars} characters, ${chunk(script.turns).length} requests${current ? " — up to date" : ""}`);
  if (!current) todo.push({ id, hash, chars, ...script });
}
console.log(`To generate: ${todo.length} episodes, ${todo.reduce((n, t) => n + t.chars, 0)} characters`);

if (!checkOnly && todo.length) {
  if (!process.env.ELEVENLABS_API_KEY) throw new Error("ELEVENLABS_API_KEY is not set.");
  for (const [name, voice] of Object.entries(voices)) if (!voice) throw new Error(`No voice ID for ${name} in podcast/voices.json.`);
  mkdirSync(outDir, { recursive: true });
  for (const { id, hash, title, turns } of todo) {
    const parts = [];
    for (const c of chunk(turns)) parts.push(await speak(c));
    const mp3 = Buffer.concat(parts);
    writeFileSync(join(outDir, `${id}.mp3`), mp3);
    const names = { MAYA: "Maya", LEO: "Leo" };
    writeFileSync(
      join(outDir, `${id}.txt`),
      `AGRI-TOUR podcast\n${title}\n(AI-generated voices)\n\n${turns.map((t) => `${names[t.speaker]}: ${t.text.replace(/\[[^\]]*\]\s*/g, "")}`).join("\n\n")}\n`,
    );
    // Saved after every episode, so a later failure never makes us pay for this one again.
    manifest[id] = { hash, seconds: Math.round(mp3.length / BYTES_PER_SECOND) };
    writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
    console.log(`${id}.mp3  ${manifest[id].seconds} s, ${Math.round(mp3.length / 1024)} kB`);
  }
}
