#!/usr/bin/env node
/**
 * Tests for src/lib/progress.js.
 *
 * The rule the owner made non-negotiable is the one this file exists to
 * protect: the recommendation is ALWAYS the next unread lesson in the
 * course's own reading order, never a curated pick and never a jump to
 * some other part of the course.
 *
 * Run: node scripts/test-progress.mjs
 */
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  orderShapes,
  nextLesson,
  nextLessonInSubject,
  lessonsToday,
  weeklyRecap,
  subjectTrack,
} from "../src/lib/progress.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

let failed = 0;
function ok(name, cond, extra = "") {
  if (cond) {
    console.log(`  ok    ${name}`);
  } else {
    console.log(`  FAIL  ${name} ${extra}`);
    failed++;
  }
}

/* ------------------------------------------------- the real course order */

// Build the shapes exactly as the site sees them, then check that
// orderShapes() reproduces readingOrder() — subject rank, level, unit
// order, lesson order — for every lesson.
const units = JSON.parse(readFileSync(join(ROOT, "src/data/units.json"), "utf8")).units;
const subjects = JSON.parse(readFileSync(join(ROOT, "src/data/subjects.json"), "utf8")).subjects;
const unitRank = new Map(units.map((u) => [`${u.subject}|${u.level}|${u.letter ?? u.unit}`, u.order]));
const subjRank = new Map(subjects.map((s) => [s.id, s.order]));

const topics = readdirSync(join(ROOT, "src/content/topics"))
  .filter((f) => f.endsWith(".md"))
  .map((f) => {
    const raw = readFileSync(join(ROOT, "src/content/topics", f), "utf8");
    const fm = raw.match(/^---\n([\s\S]*?)\n---/)[1];
    const g = (k) => (fm.match(new RegExp(`^${k}:\\s*"?([^"\\n]*)"?$`, "m")) || [])[1];
    return {
      slug: f.replace(/\.md$/, "").toLowerCase(),
      subject: g("subject"),
      level: Number(g("level")),
      unit: g("unit"),
      order: Number(g("order")),
      status: g("status"),
    };
  })
  .filter((t) => t.status === "available");

const siteOrder = [...topics]
  .sort(
    (a, b) =>
      subjRank.get(a.subject) - subjRank.get(b.subject) ||
      a.level - b.level ||
      unitRank.get(`${a.subject}|${a.level}|${a.unit}`) -
        unitRank.get(`${b.subject}|${b.level}|${b.unit}`) ||
      a.order - b.order,
  )
  .map((t) => t.slug.toLowerCase());

const shapes = topics.map(({ slug, subject, level, unit, order }) => ({ slug, subject, level, unit, order }));
const ordered = orderShapes(shapes).map((s) => s.slug);

console.log("the course order");
ok(`orderShapes() matches readingOrder() on all ${topics.length} lessons`,
   JSON.stringify(ordered) === JSON.stringify(siteOrder));
ok("the first lesson of the course is physics 1-A-001",
   ordered[0].startsWith("physics-1-a-001"));
ok("every unit is contiguous in the order",
   (() => {
     const seen = new Map();
     let last = "";
     for (const s of orderShapes(shapes)) {
       const u = `${s.subject}-${s.level}-${s.unit}`;
       if (u !== last) {
         if (seen.has(u)) return false; // came back to a unit we left
         seen.set(u, true);
         last = u;
       }
     }
     return true;
   })());

/* ------------------------------------------------------- the next lesson */

console.log("\nthe next lesson is always the next in the order");
const done0 = new Set();
const r0 = nextLesson(shapes, done0);
ok("nothing finished -> the very first lesson", r0.lesson.slug === ordered[0]);
ok("position is 1 of N", r0.position === 1 && r0.total === ordered.length);

const done5 = new Set(ordered.slice(0, 5));
ok("five finished -> the sixth", nextLesson(shapes, done5).lesson.slug === ordered[5]);

// a gap: finish 1 and 3, the answer is still 2 — never skip ahead
const gap = new Set([ordered[0], ordered[2]]);
ok("with a gap -> the earliest unread, not the furthest read",
   nextLesson(shapes, gap).lesson.slug === ordered[1]);

const allButOne = new Set(ordered.slice(0, ordered.length - 1));
ok("one left -> that one", nextLesson(shapes, allButOne).lesson.slug === ordered[ordered.length - 1]);
ok("all done -> no lesson", nextLesson(shapes, new Set(ordered)).lesson === null);

// the successor of ANY lesson is the next element of the order, for every
// lesson in the course (not a sample): the recommendation can never point
// somewhere else.
let offBy = 0;
for (let i = 0; i < ordered.length - 1; i++) {
  const d = new Set(ordered.slice(0, i + 1));
  if (nextLesson(shapes, d).lesson.slug !== ordered[i + 1]) offBy++;
}
ok(`for all ${ordered.length - 1} prefixes the successor is the next element`, offBy === 0, `(${offBy} wrong)`);

console.log("\ninside one subject");
const phys = ordered.filter((s) => s.startsWith("physics-"));
const rp = nextLessonInSubject(shapes, new Set(), "physics");
ok("physics start -> its first lesson", rp.lesson.slug === phys[0] && rp.movedOn === false);
const physDone = new Set(phys);
const rm = nextLessonInSubject(shapes, physDone, "physics");
ok("physics finished -> moves on to another subject", rm.movedOn === true && rm.lesson.subject !== "physics");
ok("what it moves on to is the next unread lesson in the whole course",
   rm.lesson.slug === nextLesson(shapes, physDone).lesson.slug);
// a finished subject must not send the learner backwards
const idx = ordered.indexOf(rm.lesson.slug);
ok("and that lesson is ahead of every physics lesson", idx >= phys.length);

/* ------------------------------------------------------------- the day */

console.log("\nthe daily count");
const now = new Date("2026-12-18T15:00:00");
const rows = [
  { slug: "a", completed_at: "2026-12-18T09:00:00" },
  { slug: "b", completed_at: "2026-12-18T11:30:00" },
  { slug: "c", completed_at: "2026-12-17T23:59:00" },
  { slug: "d", completed_at: "2026-12-18T00:01:00" },
];
ok("counts only today", lessonsToday(rows, now) === 3, `(got ${lessonsToday(rows, now)})`);
ok("empty rows -> 0", lessonsToday([], now) === 0);
ok("a missing date is not today", lessonsToday([{ slug: "x", completed_at: null }], now) === 0);

console.log("\nthe weekly recap");
const week = [
  { slug: "a", completed_at: "2026-12-15T10:00:00" }, // Tue
  { slug: "b", completed_at: "2026-12-16T10:00:00" },
  { slug: "c", completed_at: "2026-12-10T10:00:00" }, // prev week
];
const small = [
  { slug: "a", subject: "physics", level: 1, unit: "A" },
  { slug: "b", subject: "physics", level: 1, unit: "A" },
];
ok("a quiet week says nothing", weeklyRecap([{ slug: "c", completed_at: "2026-12-10T10:00:00" }], small, 2, now).text === null);
const w = weeklyRecap(week, small, 5, now);
ok("a week with lessons counts them", w.lessons === 2);
ok("a unit finished inside the week is counted", w.units === 1);
ok("the sentence reads like a sentence", /^This week: 2 lessons/.test(w.text ?? ""), `(${w.text})`);

console.log("\nthe mastery spine");
const tr = subjectTrack(shapes, new Set([phys[0]]), "physics");
ok("returns one row per level (five)", tr.levels.length === 5);
ok("the sum of the level totals is the subject total",
   tr.levels.reduce((n, l) => n + l.total, 0) === tr.total);
ok("one done is counted once", tr.done === 1);
ok("no level is marked complete yet", tr.levels.every((l) => !l.complete));

console.log(failed === 0 ? "\nall progress tests passed" : `\n${failed} FAILED`);
process.exit(failed === 0 ? 0 : 1);
