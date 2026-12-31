#!/usr/bin/env node
/**
 * Build the problem sets: one printable PDF per unit that has problems.
 *
 * The problems and their solutions live in src/content/problems/, one
 * Markdown file per lesson, and the lesson page shows the same file. A
 * set collects the problems of every lesson of a unit, in reading order,
 * with the solutions on their own pages at the end.
 *
 *   node scripts/build-problem-sets.mjs            every set that changed
 *   node scripts/build-problem-sets.mjs maths-5-a  only the named units
 *
 * The output goes to public/problem-sets/ and is committed, so the deploy
 * needs no PDF toolchain. The manifest records a hash per set: a set whose
 * problems have not changed is not built again, and the content check
 * fails when a set is out of date.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { createHash } from "node:crypto";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const TOPICS = join(ROOT, "src/content/topics");
const PROBLEMS = join(ROOT, "src/content/problems");
const OUT = join(ROOT, "public/problem-sets");
const WORK = join(ROOT, ".astro/problem-sets");
const MANIFEST = join(OUT, "manifest.json");
/** Raise this when the look of the sheets changes, so all are built again. */
const DESIGN = 1;

const json = (path) => JSON.parse(readFileSync(join(ROOT, path), "utf8"));
const field = (front, key) => (front.match(new RegExp(`^${key}:\\s*"?([^"\\n]*)"?$`, "m")) || [])[1]?.trim();

/** The problems of one file: [{ title, ask, solution }]. */
export function parseProblems(raw) {
  return raw
    .replace(/^---\n[\s\S]*?\n---\n/, "")
    .split(/^### (?=\d+\. )/m)
    .slice(1)
    .map((block) => {
      const title = block.slice(0, block.indexOf("\n")).replace(/^\d+\. /, "").trim();
      const body = block.slice(block.indexOf("\n"));
      const [ask, rest = ""] = body.split(/<details>\s*<summary>Solution<\/summary>/);
      return { title, ask: ask.trim(), solution: rest.replace(/<\/details>[\s\S]*$/, "").trim() };
    });
}

/** Every unit with problems, with its lessons in order. */
export function problemSets() {
  const subjects = json("src/data/subjects.json").subjects;
  const units = json("src/data/units.json").units;
  const byUnit = new Map();
  for (const file of readdirSync(PROBLEMS).filter((f) => f.endsWith(".md"))) {
    if (!existsSync(join(TOPICS, file))) continue;
    const front = readFileSync(join(TOPICS, file), "utf8").match(/^---\n([\s\S]*?)\n---\n/)[1];
    const key = `${field(front, "subject")}-${field(front, "level")}-${field(front, "unit")}`;
    if (!byUnit.has(key)) byUnit.set(key, []);
    byUnit.get(key).push({
      title: field(front, "title"),
      order: Number(field(front, "order")),
      problems: parseProblems(readFileSync(join(PROBLEMS, file), "utf8")),
    });
  }
  return units
    .filter((u) => byUnit.has(`${u.subject}-${u.level}-${u.letter}`))
    .map((u) => {
      const set = {
        id: `${u.subject}-${u.level}-${u.letter}`.toLowerCase(),
        subject: subjects.find((s) => s.id === u.subject).name,
        level: u.level,
        letter: u.letter,
        title: u.title,
        lessons: byUnit.get(`${u.subject}-${u.level}-${u.letter}`).sort((a, b) => a.order - b.order),
      };
      const hash = createHash("sha256").update(DESIGN + JSON.stringify(set)).digest("hex").slice(0, 16);
      return { ...set, hash };
    });
}

/** What is wrong with the sets on disk, as a list of sentences. */
export function outOfDate() {
  if (!existsSync(MANIFEST)) return ["the problem sets have not been built"];
  const built = JSON.parse(readFileSync(MANIFEST, "utf8")).sets;
  const wrong = [];
  const sets = problemSets();
  for (const s of sets)
    if (built[s.id] !== s.hash || !existsSync(join(OUT, `${s.id}.pdf`))) wrong.push(`${s.id} is out of date`);
  for (const id of Object.keys(built)) if (!sets.some((s) => s.id === id)) wrong.push(`${id} has no problems any more`);
  return wrong;
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function page(set, md) {
  const running = `FEFE ${set.subject} · Level ${set.level} · Unit ${set.letter}`.toUpperCase();
  let n = 0;
  const numbered = set.lessons.map((l) => ({ ...l, problems: l.problems.map((p) => ({ ...p, n: ++n })) }));
  const list = (part) =>
    numbered
      .map(
        (l) => `<h2>${esc(l.title)}</h2>${l.problems
          .map(
            (p) => `<section class="problem"><span class="number">${p.n}.</span><h3>${md(p.title, true)}</h3>${md(p[part])}</section>`,
          )
          .join("")}`,
      )
      .join("");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(set.title)}: problem set</title>
<link rel="stylesheet" href="file://${join(ROOT, "node_modules/katex/dist/katex.min.css")}">
<style>
  @page {
    size: A4; margin: 24mm 18mm 20mm;
    @top-left-corner { content: ""; background: #011E63; height: 14mm; margin-bottom: 10mm; }
    @top-left { content: "${running} · PROBLEMS"; width: 100%; background: #011E63; color: #fff;
                height: 14mm; margin-bottom: 10mm; font: 700 8pt "DejaVu Sans", sans-serif; letter-spacing: 0.04em; }
    @top-right-corner { content: ""; background: #011E63; height: 14mm; margin-bottom: 10mm; }
    @bottom-left { content: "© FEFE Academy · All rights reserved · fefe.academy/license";
                   color: #5a5a5a; font: 7pt "DejaVu Sans", sans-serif; }
    @bottom-right { content: "Free Education For Everyone · page " counter(page) " of " counter(pages);
                    color: #5a5a5a; font: 7pt "DejaVu Sans", sans-serif; }
  }
  @page solutions { @top-left { content: "${running} · SOLUTIONS"; } }
  html { font: 9.4pt/1.62 "DejaVu Sans", "Liberation Sans", sans-serif; color: #14181f; }
  body, p, h1, h2, h3 { margin: 0; }
  .katex { font-size: 1.2em; }
  .katex-display { margin: 2mm 0; text-align: left; }
  .katex-display > .katex { text-align: left; }
  .wordmark { font-weight: 800; font-size: 17pt; line-height: 1; }
  .wordmark .f1 { color: #009AFE; } .wordmark .f2 { color: #30F974; }
  .wordmark .f3 { color: #FEC402; } .wordmark .f4 { color: #FB37A5; }
  h1 { font-size: 16pt; line-height: 1.25; color: #011E63; margin-top: 4mm; }
  .sub, .note { color: #5a6270; }
  .note { margin-top: 3mm; }
  h2 { font-size: 11pt; color: #011E63; margin: 7mm 0 0; padding-bottom: 1mm; border-bottom: 0.3mm solid #c4cedf; break-after: avoid; }
  h3 { font-size: 9.4pt; font-weight: 700; break-after: avoid; }
  .problem { position: relative; padding-left: 9mm; margin-top: 3.6mm; break-inside: avoid; }
  .number { position: absolute; left: 0; top: 0; font-weight: 700; color: #011E63; }
  .problem p + p { margin-top: 1.4mm; }
  .problem ul, .problem ol { margin: 1mm 0; padding-left: 5mm; }
  .problem table { border-collapse: collapse; margin: 2mm 0; }
  .problem th, .problem td { border: 0.25mm solid #9fb0c8; padding: 0.8mm 2.5mm; }
  .problem img { max-width: 100%; }
  .solutions { page: solutions; break-before: page; }
  .solutions > h1 { margin-top: 0; }
</style>
</head>
<body>
<header>
  <div class="wordmark"><span class="f1">F</span><span class="f2">E</span><span class="f3">F</span><span class="f4">E</span></div>
  <h1>${esc(set.title)}</h1>
  <p class="sub">${esc(set.subject)} · Level ${set.level} · Unit ${set.letter} · Problem set</p>
  <p class="note">The problems get harder toward the end of each lesson. Work on paper, write the units on every line, and look at the solutions, at the back, only when you have an answer or are stuck.</p>
</header>
${list("ask")}
<div class="solutions"><h1>Solutions</h1>
${list("solution")}
</div>
</body>
</html>`;
}

async function build(only) {
  const { unified } = await import("unified");
  const { default: remarkParse } = await import("remark-parse");
  const { default: remarkGfm } = await import("remark-gfm");
  const { default: remarkMath } = await import("remark-math");
  const { default: remarkRehype } = await import("remark-rehype");
  const { default: rehypeKatex } = await import("rehype-katex");
  const { default: rehypeStringify } = await import("rehype-stringify");
  const pipe = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkRehype)
    .use(rehypeKatex, { output: "html" })
    .use(rehypeStringify);
  const md = (text, inline) => {
    const html = String(pipe.processSync(text));
    return inline ? html.replace(/^<p>|<\/p>\s*$/g, "") : html;
  };

  mkdirSync(OUT, { recursive: true });
  mkdirSync(WORK, { recursive: true });
  const sets = problemSets();
  const old = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, "utf8")).sets : {};
  const todo = sets.filter((s) =>
    only.length ? only.includes(s.id) : old[s.id] !== s.hash || !existsSync(join(OUT, `${s.id}.pdf`)),
  );
  const run = promisify(execFile);
  const queue = [...todo];
  const worker = async (w) => {
    for (let s = queue.shift(); s; s = queue.shift()) {
      const html = join(WORK, `${s.id}.html`);
      writeFileSync(html, page(s, md));
      await run("google-chrome", [
        "--headless", "--disable-gpu", "--no-sandbox", "--allow-file-access-from-files",
        `--user-data-dir=${join(WORK, "profile" + w)}`,
        "--no-pdf-header-footer", "--print-to-pdf=" + join(OUT, `${s.id}.pdf`), "file://" + html,
      ]);
      old[s.id] = s.hash;
      console.log(`  ${s.id}.pdf  ${(readFileSync(join(OUT, `${s.id}.pdf`)).length / 1024).toFixed(0)} kB`);
    }
  };
  await Promise.all([1, 2, 3, 4].map(worker));
  for (const id of Object.keys(old)) {
    if (sets.some((s) => s.id === id)) continue;
    delete old[id];
    rmSync(join(OUT, `${id}.pdf`), { force: true });
  }
  const sorted = Object.fromEntries(Object.entries(old).sort(([a], [b]) => (a < b ? -1 : 1)));
  writeFileSync(MANIFEST, JSON.stringify({ generatedFrom: "src/content/problems/*.md", sets: sorted }, null, 1) + "\n");
  console.log(`problem sets: ${sets.length}, built now: ${todo.length}`);
}

if (process.argv[1]?.endsWith("build-problem-sets.mjs")) await build(process.argv.slice(2).map((a) => a.toLowerCase()));
