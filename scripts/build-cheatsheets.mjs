#!/usr/bin/env node
/**
 * Build the formula cheatsheets: one PDF per level, and one for the whole
 * course.
 *
 * The formulas are already structured data (src/data/formulas.json), so the
 * cheatsheet is a rendering of that data and not a second place to maintain
 * it. The maths is rendered with KaTeX at build time, exactly as the site
 * renders it, so a formula looks the same in the PDF as it does on the page.
 *
 *   node scripts/build-cheatsheets.mjs
 *
 * The output goes to public/cheatsheets/ and is committed, so the site can
 * serve it and the deploy does not need a PDF toolchain.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import katex from "katex";
import { createHash } from "node:crypto";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const OUT = process.env.FEFE_CHEATSHEET_OUT || join(ROOT, "public/cheatsheets");
const WORK = join(ROOT, ".astro/cheatsheets");

const formulas = JSON.parse(readFileSync(join(ROOT, "src/data/formulas.json"), "utf8")).formulas;
const levels = JSON.parse(readFileSync(join(ROOT, "src/data/levels.json"), "utf8")).levels;
const units = JSON.parse(readFileSync(join(ROOT, "src/data/units.json"), "utf8")).units;
const subjects = JSON.parse(readFileSync(join(ROOT, "src/data/subjects.json"), "utf8")).subjects;

/* --- the topics, so each formula can name the lesson it belongs to ----- */
const topicTitles = new Map();
for (const file of readdirSync(join(ROOT, "src/content/topics"))) {
  if (!file.endsWith(".md")) continue;
  const raw = readFileSync(join(ROOT, "src/content/topics", file), "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) continue;
  const id = file.replace(/\.md$/, "");
  const title = (m[1].match(/^title:\s*"([^"]*)"/m) || [])[1] || "";
  const level = Number((m[1].match(/^level:\s*(\d+)/m) || [])[1]);
  const subject = (m[1].match(/^subject:\s*"?([\w-]+)"?/m) || [])[1];
  const unit = (m[1].match(/^unit:\s*"?([\w-]+)"?/m) || [])[1];
  const order = Number((m[1].match(/^order:\s*(\d+)/m) || [])[1]);
  topicTitles.set(id.toLowerCase(), { id, title, level, subject, unit, order });
}

const unitTitle = (id) => units.find((u) => u.id === id)?.title ?? "";
const subjectName = (id) => subjects.find((s) => s.id === id)?.name ?? id;
const levelName = (id) => levels.find((l) => l.id === id)?.name ?? "";

/* --- the maths -------------------------------------------------------- */
function render(latex) {
  try {
    return katex.renderToString(latex, {
      throwOnError: false,
      displayMode: false,
      output: "html",
    });
  } catch {
    return `<code>${latex}</code>`;
  }
}

/* KaTeX's stylesheet, with the font URLs made absolute so that
   WeasyPrint can resolve them when it renders the PDF. */
const katexCss = (() => {
  const cssPath = join(ROOT, "node_modules/katex/dist/katex.min.css");
  const fontDir = join(ROOT, "node_modules/katex/dist/fonts");
  let css = readFileSync(cssPath, "utf8");
  css = css.replace(/url\(fonts\/([^)]+?)\)/g, (_m, f) => `url(file://${join(fontDir, f)})`);
  return css;
})();

/**
 * A hash of everything the sheets are built from: the formulas and the
 * topic titles. If any of it changes, the sheets have to be rebuilt.
 */
export function inputHash() {
  const payload = JSON.stringify({
    formulas: formulas
      .map((f) => [f.topic, f.latex, f.symbol, f.meaning, f.units, f.when])
      .sort(),
    topics: [...topicTitles.entries()].sort(),
    units: units.map((u) => [u.id, u.title]),
    levels: levels.map((l) => [l.id, l.name]),
    subjects: subjects.map((s) => [s.id, s.name]),
  });
  return createHash("sha256").update(payload).digest("hex").slice(0, 32);
}

const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

/* --- the page --------------------------------------------------------- */
function page({ title, subtitle, groups }) {
  const body = groups
    .map(
      (g) => `
      <section class="group">
        <h2>${esc(g.heading)}</h2>
        ${g.note ? `<p class="note">${esc(g.note)}</p>` : ""}
        <table>
          <thead>
            <tr><th class="c-sym">The formula</th><th class="c-what">What it means</th><th class="c-units">Units</th><th class="c-when">When you use it</th></tr>
          </thead>
          <tbody>
            ${g.rows
              .map(
                (r) => `<tr>
                  <td class="c-sym">${r.latexHtml}</td>
                  <td class="c-what">${esc(r.meaning)}</td>
                  <td class="c-units">${esc(r.units)}</td>
                  <td class="c-when">${esc(r.when)}</td>
                </tr>`
              )
              .join("\n")}
          </tbody>
        </table>
      </section>`
    )
    .join("\n");

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
<style>
  /* KaTeX's own stylesheet, with its fonts resolved to absolute paths so
     WeasyPrint can find them. */
  ${katexCss}
  @page { size: A4 landscape; margin: 14mm 12mm; }
  html { font-family: "DejaVu Sans", "Liberation Sans", sans-serif; font-size: 8.4pt; color: #10203a; }
  body { margin: 0; }
  header { border-bottom: 2.5px solid #011E63; padding-bottom: 6px; margin-bottom: 12px; }
  .wordmark { font-weight: 800; font-size: 15pt; letter-spacing: -0.01em; color: #011E63; }
  .wordmark .f1 { color: #009AFE; } .wordmark .f2 { color: #30F974; }
  .wordmark .f3 { color: #FEC402; } .wordmark .f4 { color: #FB37A5; }
  h1 { font-size: 17pt; margin: 5px 0 2px; color: #011E63; }
  .sub { color: #4a5a72; font-size: 9pt; margin: 0; }
  h2 { font-size: 11pt; color: #011E63; margin: 13px 0 3px; }
  .note { color: #4a5a72; font-size: 8pt; margin: 0 0 4px; }
  table { width: 100%; border-collapse: collapse; margin-bottom: 6px; }
  th { text-align: left; font-size: 7.4pt; text-transform: uppercase; letter-spacing: 0.06em;
       color: #011E63; border-bottom: 1.2px solid #9fb0c8; padding: 3px 5px; }
  td { border-bottom: 0.6px solid #d8e0ec; padding: 4px 5px; vertical-align: top; }
  td.c-sym { width: 26%; font-size: 9pt; }
  td.c-units { width: 10%; color: #4a5a72; }
  td.c-when { width: 30%; color: #33415c; }
  .katex { font-size: 1.02em; }
  footer { margin-top: 14px; border-top: 0.8px solid #c3cede; padding-top: 5px;
           color: #6b7a92; font-size: 7.4pt; }
  a { color: #009AFE; text-decoration: none; }
</style>
</head>
<body>
<header>
  <div class="wordmark"><span class="f1">F</span><span class="f2">E</span><span class="f3">F</span><span class="f4">E</span> Academy</div>
  <h1>${esc(title)}</h1>
  <p class="sub">${esc(subtitle)}</p>
</header>
${body}
<footer>
  Every lesson on <a href="https://fefe.academy">fefe.academy</a> is free. This sheet is the formula list only:
  the explanations and the questions with their answers are on the lesson pages.
  © FEFE Academy. All rights reserved: free to read, not to copy or republish.
  <a href="https://fefe.academy/license/">fefe.academy/license</a>
</footer>
</body>
</html>`;
}

/* --- the grouping ----------------------------------------------------- */
function rowsFor(topicIds) {
  const place = new Map(topicIds.map((t, i) => [t.toLowerCase(), i]));
  return formulas
    .filter((f) => place.has(f.topic.toLowerCase()))
    .sort((a, b) => place.get(a.topic.toLowerCase()) - place.get(b.topic.toLowerCase()))
    .map((f) => ({ ...f, latexHtml: render(f.latex) }));
}

/** The lessons of one level, in reading order. */
function topicsOfLevel(level) {
  return units.filter((u) => u.level === level).flatMap(topicsOfUnit);
}

/**
 * The lessons of one unit, in reading order. The unit comes from the front
 * matter and never from the file name: most lessons don't have it there, and
 * a lesson that moved keeps its old name.
 */
function topicsOfUnit(u) {
  return [...topicTitles.values()]
    .filter((t) => t.level === u.level && t.subject === u.subject && t.unit === u.letter)
    .sort((a, b) => a.order - b.order);
}

function build() {
  mkdirSync(OUT, { recursive: true });
  mkdirSync(WORK, { recursive: true });

  const jobs = [];

  // one per level
  for (const l of levels) {
    const topics = topicsOfLevel(l.id);
    const rows = rowsFor(topics.map((t) => t.id));
    if (rows.length === 0) continue;
    const groups = [];
    for (const u of units.filter((u) => u.level === l.id)) {
      const r = rowsFor(topicsOfUnit(u).map((t) => t.id));
      if (r.length) groups.push({ heading: `${u.subject === "physics" ? "Physics" : subjectName(u.subject)} · ${u.title}`, rows: r });
    }
    jobs.push({
      file: `fefe-academy-level-${l.id}-${l.name.toLowerCase()}-formula-cheatsheet.pdf`,
      html: page({
        title: `Level ${l.id} · ${l.name}: the formula cheatsheet`,
        subtitle: `The formulas of Level ${l.id} ${l.name}, in one table. ${rows.length} formulas.`,
        groups,
      }),
    });
  }

  // the whole course
  {
    const all = [...topicTitles.values()].map((t) => t.id);
    const rows = rowsFor(all);
    const groups = [];
    for (const l of levels) {
      const topics = topicsOfLevel(l.id);
      for (const u of units.filter((u) => u.level === l.id)) {
        const r = rowsFor(topicsOfUnit(u).map((t) => t.id));
        if (r.length)
          groups.push({
            heading: `Level ${l.id} · ${l.name} · ${subjectName(u.subject)} · ${u.title}`,
            rows: r,
          });
      }
    }
    jobs.push({
      file: "fefe-academy-complete-formula-cheatsheet.pdf",
      html: page({
        title: "The complete formula cheatsheet",
        subtitle: `The formulas of the whole course, level by level. ${rows.length} formulas.`,
        groups,
      }),
    });
  }

  // The manifest records what the sheets were built from, so the check can
  // tell whether they are still in step with the data. It is a hash of
  // the inputs, not of the PDFs, because a PDF is not byte-stable
  // between renders.
  const manifest = {
    generatedFrom: "src/data/formulas.json + the topic files",
    formulas: formulas.length,
    sheets: jobs.map((j) => j.file),
    inputHash: inputHash(),
  };
  writeFileSync(join(OUT, "manifest.json"), JSON.stringify(manifest, null, 1) + "\n");

  const made = [];
  for (const job of jobs) {
    const htmlPath = join(WORK, job.file.replace(/\.pdf$/, ".html"));
    writeFileSync(htmlPath, job.html);
    const pdfPath = join(OUT, job.file);
    // Chrome prints the HTML to a PDF. It is the same engine that renders
    // the site, so the maths looks identical in the sheet and on the page.
    try {
      execFileSync(
        "google-chrome",
        [
          "--headless",
          "--disable-gpu",
          "--no-sandbox",
          "--no-pdf-header-footer",
          "--print-to-pdf=" + pdfPath,
          "file://" + htmlPath,
        ],
        { stdio: "pipe" }
      );
    } catch (e) {
      console.error(`  ${job.file}: chrome failed: ${String(e.stderr ?? e).slice(0, 400)}`);
      continue;
    }
    const size = readFileSync(pdfPath).length;
    made.push({ file: job.file, size });
  }

  for (const m of made) console.log(`  ${m.file}  ${(m.size / 1024).toFixed(0)} kB`);
  console.log(`cheatsheets: ${made.length}`);
}

// Building is a side effect, so it only happens when the script is run
// directly, not when it is imported for its hash.
if (process.argv[1] && process.argv[1].endsWith("build-cheatsheets.mjs")) build();
