#!/usr/bin/env node
/**
 * Build the exercise sheets: one printable PDF per lesson that has one.
 *
 * The questions and their answers live in src/data/exercises/, one JSON
 * file per lesson, named after the lesson. The PDF is a rendering of that
 * file, so a correction is made once, in the data, and the sheet is built
 * again. The title comes from the lesson itself, so the sheet cannot go
 * on using an old one.
 *
 *   node scripts/build-exercise-sheets.mjs
 *
 * The output goes to public/exercises/, under the file name the lesson's
 * front matter gives in `exerciseSheet`, and it is committed, so the site
 * can serve it and the deploy does not need a PDF toolchain.
 *
 * A sheet looks like this:
 *
 *   { "topic": "physics-1-B-010-…",
 *     "objectives": ["…"],
 *     "note": "a line of advice under the Questions heading",
 *     "questions": [
 *       { "ask": "…", "lines": 4, "answer": "**The result.** The steps." },
 *       { "ask": "…", "table": [["time (s)", "0", "2"]], "bonus": true,
 *         "parts": [{ "ask": "…", "lines": 0, "graph": true, "answer": "…" }] }
 *     ] }
 *
 * `lines` is the number of ruled lines to write on, and `graph` adds a
 * block of squared paper for a sketch. In an answer, **…** is bold and a
 * line break starts a new line.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const SHEETS = join(ROOT, "src/data/exercises");
const TOPICS = join(ROOT, "src/content/topics");
const OUT = join(ROOT, "public/exercises");
const WORK = join(ROOT, ".astro/exercises");

const units = JSON.parse(readFileSync(join(ROOT, "src/data/units.json"), "utf8")).units;
const subjects = JSON.parse(readFileSync(join(ROOT, "src/data/subjects.json"), "utf8")).subjects;

/* --- the lessons, for the title, the number and the file name ---------- */
const lessons = readdirSync(TOPICS)
  .filter((f) => f.endsWith(".md"))
  .map((file) => {
    const front = readFileSync(join(TOPICS, file), "utf8").match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? "";
    const field = (key) => {
      const value = front.match(new RegExp(`^${key}:\\s*(.*?)\\s*$`, "m"))?.[1] ?? "null";
      return value === "null" ? "" : value.replace(/^"|"$/g, "");
    };
    return {
      id: file.replace(/\.md$/, ""),
      title: field("title"),
      subject: field("subject"),
      level: Number(field("level")),
      unit: field("unit"),
      order: Number(field("order")),
      sheet: field("exerciseSheet"),
    };
  });

/** The lesson's number inside its own subject and level, as the site counts it. */
function lessonNumber(lesson) {
  const rank = (l) => units.find((u) => u.subject === l.subject && u.level === l.level && u.letter === l.unit)?.order ?? 0;
  return (
    lessons
      .filter((l) => l.subject === lesson.subject && l.level === lesson.level)
      .sort((a, b) => rank(a) - rank(b) || a.order - b.order)
      .findIndex((l) => l.id === lesson.id) + 1
  );
}

/** Every sheet with the lesson it belongs to, in the order of the file names. */
function readSheets() {
  return readdirSync(SHEETS)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .map((file) => {
      const sheet = JSON.parse(readFileSync(join(SHEETS, file), "utf8"));
      const lesson = lessons.find((l) => l.id === sheet.topic);
      if (!lesson) throw new Error(`${file}: the lesson "${sheet.topic}" does not exist`);
      if (!lesson.sheet) throw new Error(`${file}: the lesson has no exerciseSheet in its front matter`);
      return { ...sheet, lesson: { ...lesson, number: lessonNumber(lesson) } };
    });
}

/**
 * A hash of everything the sheets are built from. The builder records it
 * in the manifest and the content check compares it, so a sheet that was
 * not rebuilt after a correction fails the build.
 */
export function inputHash() {
  return createHash("sha256").update(JSON.stringify(readSheets())).digest("hex").slice(0, 32);
}

/* --- the page ---------------------------------------------------------- */
const UNITS = "km/h|km|m/s²|m/s|m²|m|cm³|cm/s|cm|mm|kg|g|s|h|min|N/kg|N|K|°C";

/** Escaped text in which a number stays with its unit or power of ten, and a result with its equals sign. */
const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(new RegExp(`(\\d) (?=(?:${UNITS})(?![A-Za-z]))`, "g"), "$1\u00a0")
    .replace(/ × (?=10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻ⁿ])/g, "\u00a0×\u00a0")
    .replace(/ = (?=[\d−])/g, "\u00a0=\u00a0")
    .replace(/(?<![A-Za-z])([A-Za-z]) = /g, "$1\u00a0=\u00a0");

/** Text with **bold** and line breaks. */
const rich = (s) => esc(s).replace(/\*\*([\s\S]+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>");

const letter = (i) => String.fromCharCode(97 + i);

/** The room to work in: squared paper for a sketch, then ruled lines. */
function space({ graph, lines = 0 }) {
  const squares = graph
    ? `<svg class="graph" viewBox="0 0 165 55" aria-hidden="true"><path d="${[
        ...Array.from({ length: 34 }, (_, i) => `M${i * 5} 0V55`),
        ...Array.from({ length: 12 }, (_, i) => `M0 ${i * 5}H165`),
      ].join("")}"/></svg>`
    : "";
  return squares + '<div class="rule"></div>'.repeat(lines);
}

const table = (rows) =>
  rows
    ? `<table>${rows
        .map(([head, ...cells]) => `<tr><th>${esc(head)}</th>${cells.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`)
        .join("")}</table>`
    : "";

const question = (q, i) => `
  <section class="question">
    <div class="ask"><span class="number">${i + 1}.</span>
      <p>${q.bonus ? "<strong>Bonus.</strong> " : ""}${esc(q.ask)}</p>${table(q.table)}
    </div>
    ${
      q.parts
        ? q.parts
            .map((p, j) => `<div class="part"><p><span class="letter">(${letter(j)})</span> ${esc(p.ask)}</p>${space(p)}</div>`)
            .join("")
        : `<div class="part">${space(q)}</div>`
    }
  </section>`;

const answer = (q, i) => `
  <section class="answer">
    <span class="number">${i + 1}.</span>
    ${
      q.parts
        ? q.parts.map((p, j) => `<p class="lettered"><span class="letter">(${letter(j)})</span> ${rich(p.answer)}</p>`).join("")
        : `<p>${rich(q.answer)}</p>`
    }
  </section>`;

function page({ lesson, objectives, note, questions }) {
  const subject = subjects.find((s) => s.id === lesson.subject)?.name ?? lesson.subject;
  const running = `FEFE ${subject} · Lesson ${lesson.number}`.toUpperCase();
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(lesson.title)}: exercise sheet</title>
<style>
  @page {
    size: A4; margin: 24mm 18mm 20mm;
    @top-left-corner { content: ""; background: #011E63; height: 14mm; margin-bottom: 10mm; }
    @top-left { content: "${running} · WORKSHEET"; width: 100%; background: #011E63; color: #fff;
                height: 14mm; margin-bottom: 10mm; font: 700 8pt "DejaVu Sans", sans-serif; letter-spacing: 0.04em; }
    @top-right-corner { content: ""; background: #011E63; height: 14mm; margin-bottom: 10mm; }
    @bottom-left { content: "© FEFE Academy · All rights reserved · fefe.academy/license";
                   color: #5a5a5a; font: 7pt "DejaVu Sans", sans-serif; }
    @bottom-right { content: "Free Education For Everyone · page " counter(page) " of " counter(pages);
                    color: #5a5a5a; font: 7pt "DejaVu Sans", sans-serif; }
  }
  @page answers { @top-left { content: "${running} · ANSWER KEY"; } }

  html { font: 9.4pt/1.5 "DejaVu Sans", "Liberation Sans", sans-serif; color: #14181f; }
  body, p, h1, h2, ul { margin: 0; }
  .wordmark { font-weight: 800; font-size: 17pt; line-height: 1; }
  .wordmark .f1 { color: #009AFE; } .wordmark .f2 { color: #30F974; }
  .wordmark .f3 { color: #FEC402; } .wordmark .f4 { color: #FB37A5; }
  h1 { font-size: 16pt; line-height: 1.25; color: #011E63; margin-top: 4mm; }
  .sub, .note { color: #5a6270; }
  h2 { font-size: 11pt; color: #011E63; margin: 6mm 0 1.5mm; break-after: avoid; }
  ul { padding-left: 5mm; }
  li { margin-bottom: 1mm; }
  .who { display: flex; gap: 8mm; margin-top: 6mm; }
  .who span { flex: 1; border-bottom: 0.3mm solid #7b8494; }
  .who span:last-child { flex: 0 0 48mm; }

  .question, .answer { position: relative; padding-left: 8mm; margin-top: 6mm; }
  .number { position: absolute; left: 0; top: 0; font-weight: 700; color: #011E63; }
  .ask { break-after: avoid; break-inside: avoid; }
  .part { margin-top: 2mm; break-inside: avoid; }
  .letter { color: #011E63; font-weight: 700; }
  .rule { height: 7.4mm; border-bottom: 0.25mm solid #8d96a6; }
  .graph { display: block; width: 165mm; margin: 2.5mm 0 1mm; }
  .graph path { fill: none; stroke: #b9c4d6; stroke-width: 0.2; }
  table { border-collapse: collapse; margin-top: 2mm; }
  th, td { border: 0.25mm solid #9fb0c8; padding: 1.2mm 3mm; text-align: center; }
  th { text-align: left; color: #011E63; }

  .answers { page: answers; break-before: page; line-height: 1.42; }
  .answers h2 { font-size: 15pt; margin: 0 0 1mm; }
  .answer { margin-top: 3.2mm; break-inside: avoid; }
  .answer p + p { margin-top: 1mm; }
  .lettered { padding-left: 7mm; text-indent: -7mm; }
</style>
</head>
<body>
<header>
  <div class="wordmark"><span class="f1">F</span><span class="f2">E</span><span class="f3">F</span><span class="f4">E</span></div>
  <h1>${esc(lesson.title)}</h1>
  <p class="sub">${esc(subject)} · Level ${lesson.level} · Lesson ${lesson.number} · Exercise sheet</p>
</header>
<h2>What you should be able to do after this lesson</h2>
<ul>${objectives.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>
<div class="who">Name <span></span> Date <span></span></div>
<h2>Questions</h2>
<p class="note">${esc(note)} The answers are on their own pages at the end. Try each question before you look.</p>
${questions.map(question).join("")}
<div class="answers">
  <h2>Answer key</h2>
  <p class="note">${esc(lesson.title)}${/[?!.]$/.test(lesson.title) ? "" : "."} The result is in bold, and the steps follow it.</p>
  ${questions.map(answer).join("")}
</div>
</body>
</html>`;
}

/* --- the build --------------------------------------------------------- */
function build() {
  mkdirSync(OUT, { recursive: true });
  mkdirSync(WORK, { recursive: true });

  const sheets = readSheets();
  for (const sheet of sheets) {
    const file = basename(sheet.lesson.sheet);
    const htmlPath = join(WORK, file.replace(/\.pdf$/, ".html"));
    writeFileSync(htmlPath, page(sheet));
    // Chrome prints the page to a PDF, as it does for the cheat sheets.
    execFileSync(
      "google-chrome",
      [
        "--headless",
        "--disable-gpu",
        "--no-sandbox",
        "--no-pdf-header-footer",
        "--print-to-pdf=" + join(OUT, file),
        "file://" + htmlPath,
      ],
      { stdio: "pipe" }
    );
    console.log(`  ${file}  ${(readFileSync(join(OUT, file)).length / 1024).toFixed(0)} kB`);
  }

  const manifest = {
    generatedFrom: "src/data/exercises/*.json + the lesson titles",
    sheets: sheets.map((s) => basename(s.lesson.sheet)),
    inputHash: inputHash(),
  };
  writeFileSync(join(OUT, "manifest.json"), JSON.stringify(manifest, null, 1) + "\n");
  console.log(`exercise sheets: ${sheets.length}`);
}

// Building is a side effect, so it only happens when the script is run
// directly, not when it is imported for its hash.
if (process.argv[1] && process.argv[1].endsWith("build-exercise-sheets.mjs")) build();
