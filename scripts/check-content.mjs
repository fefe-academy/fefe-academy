#!/usr/bin/env node
/**
 * The content lint.
 *
 * This is the anti-messiness guarantee. The course will grow to several
 * hundred topic pages over the years, and a site that big rots unless
 * something checks it. This runs before every build and fails it if:
 *
 *   - two topics share an id,
 *   - a topic names a level, subject or unit that does not exist,
 *   - a topic's order falls outside its unit,
 *   - a video id is not a YouTube id,
 *   - a "Problems" section has a question without a solution,
 *   - a level has no subjects, or a subject has no units.
 *
 *   node scripts/check-content.mjs
 */
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const TOPICS = join(ROOT, "src/content/topics");

const read = (p) => JSON.parse(readFileSync(p, "utf8"));
const levels = read(join(ROOT, "src/data/levels.json")).levels;
const subjects = read(join(ROOT, "src/data/subjects.json")).subjects;
const units = read(join(ROOT, "src/data/units.json")).units;

const problems = [];
const fail = (msg) => problems.push(msg);

const levelIds = new Set(levels.map((l) => l.id));
const subjectIds = new Set(subjects.map((s) => s.id));
const unitIds = new Set(units.map((u) => u.id));

/* --- read the topic files --------------------------------------------- */
const files = readdirSync(TOPICS).filter((f) => f.endsWith(".md"));
const seen = new Map();
const perUnit = new Map();

for (const file of files) {
  const raw = readFileSync(join(TOPICS, file), "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) {
    fail(`${file}: no front matter`);
    continue;
  }
  const fm = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^([a-z_]+):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if (v === "null") v = null;
    else if (v.startsWith('"') && v.endsWith('"')) v = v.slice(1, -1);
    else if (/^-?\d+$/.test(v)) v = Number(v);
    else if (v.startsWith("[") && v.endsWith("]"))
      v = v
        .slice(1, -1)
        .split(",")
        .map((s) => s.trim().replace(/^"|"$/g, ""))
        .filter(Boolean);
    fm[kv[1]] = v;
  }

  const id = file.replace(/\.md$/, "");
  if (seen.has(id)) fail(`${file}: duplicate id (${seen.get(id)})`);
  seen.set(id, file);

  if (!fm.title) fail(`${file}: no title`);
  if (!levelIds.has(fm.level)) fail(`${file}: level ${fm.level} does not exist`);
  if (!subjectIds.has(fm.subject)) fail(`${file}: subject ${fm.subject} does not exist`);
  const unitId = `${fm.subject}-${fm.level}-${fm.unit}`;
  if (!unitIds.has(unitId)) fail(`${file}: unit ${unitId} does not exist`);

  if (fm.video !== null && fm.video !== undefined) {
    if (!/^[A-Za-z0-9_-]{11}$/.test(String(fm.video)))
      fail(`${file}: "${fm.video}" is not a YouTube video id`);
  }

  const status = fm.status;
  if (!["available", "in-production", "scripted", "planned"].includes(status))
    fail(`${file}: unknown status "${status}"`);

  // the problems and their solutions
  const body = raw.slice(m[0].length);
  const questions = (body.match(/^### /gm) || []).length;
  const solutions = (body.match(/<details>/g) || []).length;
  if (questions !== solutions)
    fail(`${file}: ${questions} questions but ${solutions} solutions`);

  const key = unitId;
  if (!perUnit.has(key)) perUnit.set(key, []);
  perUnit.get(key).push(fm.order);
}

/* --- the units with no topics, and the levels with no subjects -------- */
for (const u of units) {
  const key = `${u.subject}-${u.level}-${u.letter}`;
  if (!perUnit.has(key) && u.status === "verified")
    fail(`unit ${key} is verified but has no topics`);
}
for (const l of levels) {
  const subs = new Set(units.filter((u) => u.level === l.id).map((u) => u.subject));
  if (subs.size === 0) fail(`level ${l.id} has no subjects`);
}
for (const s of subjects) {
  // A subject that has not started yet is allowed to have no units:
  // it is on the site, saying what it will be, and its units arrive
  // with its first lesson.
  if (s.status === "planned") continue;
  const us = units.filter((u) => u.subject === s.id);
  if (us.length === 0) fail(`subject ${s.id} has no units`);
}

/* --- the order inside a unit must be continuous ------------------------ */
for (const [key, orders] of perUnit) {
  const sorted = [...orders].sort((a, b) => a - b);
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] !== sorted[i - 1] + 1)
      fail(`unit ${key}: the lesson numbers jump from ${sorted[i - 1]} to ${sorted[i]}`);
  }
}

/* --- report ----------------------------------------------------------- */
console.log(`topics: ${files.length}`);
console.log(`units with lessons: ${perUnit.size} of ${units.length}`);
console.log(`levels: ${levels.length} | subjects: ${subjects.length}`);
if (problems.length) {
  console.log(`\n${problems.length} PROBLEM${problems.length === 1 ? "" : "S"}:\n`);
  for (const p of problems) console.log("  - " + p);
  process.exit(1);
}
console.log("\nthe content is consistent");
