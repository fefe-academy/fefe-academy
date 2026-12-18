#!/usr/bin/env node
/**
 * Build the unit quizzes from the material the course already has.
 *
 * Every lesson ends with five "**A: question** answer" pairs under
 * `## Your turn`. Those are the questions; a quiz for a unit is five of
 * them, each turned into a choice of four: the answer the lesson gives,
 * and three other answers from the same unit.
 *
 * Nothing is invented here. The distractors are real answers to other
 * questions in the same unit, which is what makes them plausible: they
 * use the right vocabulary and are the right length. A distractor is
 * rejected if it looks like it could answer the same question (too much
 * overlap with the correct answer), so a learner is not marked wrong for
 * picking a statement that is also true.
 *
 * Anything a quiz needs is dropped if the material cannot support an
 * honest question: a unit with fewer than five good questions simply has
 * no quiz, and the script says so.
 *
 *   node scripts/build-quizzes.mjs
 *
 * Writes:
 *   src/data/quizzes.json          the quizzes, for the page
 *   supabase/seed/quiz_keys.sql    the answer key, for the server
 */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const SRC = join(ROOT, "src/content/topics");
const OUT = join(ROOT, "src/data/quizzes.json");
const OUT_SQL = join(ROOT, "supabase/seed/quiz_keys.sql");

const units = new Map(); // unitId -> lesson records (in reading order)

function field(front, key) {
  const m = front.match(new RegExp(`^${key}:\\s*"?(.*?)"?$`, "m"));
  return m ? m[1].trim() : null;
}

/** The five "**q** a" pairs of one lesson under "Your turn". */
function yourTurn(body) {
  const i = body.indexOf("## Your turn");
  const j = body.indexOf("## What to take away");
  if (i < 0 || j < 0 || j < i) return [];
  const seg = body.slice(i, j);
  const out = [];
  for (const para of seg.split(/\n\s*\n/)) {
    const p = para.trim();
    if (!p || p === "## Your turn") continue;
    // The question is the opening **bold** span. Match lazily so the
    // closing marker is the end of THAT span, not a later bold answer.
    const m = p.match(/^\*\*([\s\S]*?)\*\*\s*([\s\S]*)$/);
    if (!m) continue;
    out.push({
      q: m[1].replace(/\s+/g, " ").trim(),
      a: m[2].replace(/\s+/g, " ").trim(),
    });
  }
  return out;
}

for (const file of readdirSync(SRC).filter((f) => f.endsWith(".md")).sort()) {
  const raw = readFileSync(join(SRC, file), "utf8");
  const fm = raw.match(/^---\n([\s\S]*?)\n---/);
  if (!fm) continue;
  const status = field(fm[1], "status");
  if (status !== "available") continue; // a quiz on a lesson you cannot read is a tease

  const subject = field(fm[1], "subject");
  const level = field(fm[1], "level");
  const unit = field(fm[1], "unit");
  const order = Number(field(fm[1], "order") ?? 0);
  const unitId = `${subject}-${level}-${unit}`;
  const slug = file.replace(/\.md$/, "");

  if (!units.has(unitId)) units.set(unitId, []);
  units.get(unitId).push({
    slug,
    order,
    items: yourTurn(raw.slice(fm[0].length)),
  });
}

/* --------------------------------------------------------------- helpers */

const STOP = new Set(
  "the a an is are was were of to in and or that this it be for on with as by from which not but if then so than at its has have had can could would should will does do did there their they them what when where why how one two also into out up down more most some any all each other such only just very own same too s t".split(
    " ",
  ),
);

function words(s) {
  return new Set(
    s
      .toLowerCase()
      .replace(/\$[^$]*\$/g, " ") // maths is not a word
      .replace(/[^a-z\s-]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2 && !STOP.has(w)),
  );
}

function overlap(a, b) {
  const A = words(a);
  const B = words(b);
  if (!A.size || !B.size) return 0;
  let n = 0;
  for (const w of A) if (B.has(w)) n++;
  return n / (A.size + B.size - n);
}

/** A question readable as a question: not a fragment, not "Q1". */
function goodQuestion(q) {
  return q.length >= 14 && /\?$/.test(q) && q.split(" ").length >= 4;
}

/** An answer that can stand alone as an option. */
function goodAnswer(a) {
  if (a.length < 40 || a.length > 260) return false;
  const low = a.toLowerCase();
  if (low.startsWith("yes.") || low.startsWith("no.")) return false;
  if (low.startsWith("it is not") || low.startsWith("not ")) return false;
  return true;
}

/** A stable pseudo-shuffle so re-running the script does not reshuffle. */
function seeded(unitId) {
  let h = 2166136261;
  for (let i = 0; i < unitId.length; i++) {
    h ^= unitId.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (mod) => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return Math.abs(h) % mod;
  };
}

/* ----------------------------------------------------------- build a quiz */

const quizzes = {};
const skipped = [];
let totalQs = 0;

for (const unitId of [...units.keys()].sort()) {
  const lessons = units.get(unitId).sort((a, b) => a.order - b.order);

  // every answer in the unit is a distractor candidate
  const pool = [];
  for (const l of lessons) {
    for (const it of l.items) {
      if (goodAnswer(it.a) && goodQuestion(it.q)) {
        pool.push({ ...it, slug: l.slug });
      }
    }
  }

  // prefer one question per lesson, in reading order, then fill from the rest
  const picked = [];
  const used = new Set();
  const take = (it) => {
    if (used.has(it.a)) return false;
    used.add(it.a);
    picked.push(it);
    return true;
  };
  for (const l of lessons) {
    const it = pool.find((p) => p.slug === l.slug);
    if (it) take(it);
  }
  for (const it of pool) {
    if (picked.length >= 5) break;
    take(it);
  }
  if (picked.length < 5) {
    skipped.push([unitId, `only ${picked.length} usable questions`]);
    continue;
  }

  const rand = seeded(unitId, 1000);
  const quiz = [];
  let ok = true;

  for (const it of picked.slice(0, 5)) {
    // Three distractors, chosen to be PLAUSIBLE rather than merely different.
    // A "why" question answered with a calculation is obviously wrong and
    // teaches nothing, so a distractor has to be the same kind of answer:
    // a maths expression if the right answer is one, a sentence if it is
    // one. Within that, the closer in wording the better — until it is so
    // close that it could also be true, which would mark a right answer
    // wrong.
    const hasMath = (s) => /\$/.test(s);
    const rightIsMath = hasMath(it.a);
    const cands = pool
      .filter((p) => p.a !== it.a && p.q !== it.q)
      .map((p) => ({
        ...p,
        sim: overlap(p.a, it.a),
        sameKind: hasMath(p.a) === rightIsMath,
        // a question in the same lesson is about the same topic, so its
        // answer is the most plausible wrong option there is
        sameLesson: p.slug === it.slug,
        // how much this option is on the same topic as the question:
        // the vocabulary of the question and of the right answer
        topic: overlap(p.a, it.q + " " + it.a),
        lengthGap: Math.abs(p.a.length - it.a.length),
      }))
      .filter((p) => p.sim < 0.3) // could not also be true
      .sort(
        (x, y) =>
          Number(y.sameLesson) - Number(x.sameLesson) || // same lesson first
          Number(y.sameKind) - Number(x.sameKind) || // the same kind of answer
          y.topic - x.topic || // on the same topic as the question
          x.lengthGap - y.lengthGap || // of a similar size
          y.sim - x.sim,
      );

    const chosen = [];
    for (const c of cands) {
      if (chosen.length >= 3) break;
      if (chosen.some((x) => overlap(x.a, c.a) > 0.5)) continue;
      // do not offer an answer that answers this question too
      if (overlap(c.a, it.q) > 0.45) continue;
      chosen.push(c);
    }
    if (chosen.length < 3) {
      ok = false;
      break;
    }

    const options = [it.a, chosen[0].a, chosen[1].a, chosen[2].a];
    // place the right answer by the seeded shuffle, so it is not always first
    const at = rand(4);
    const answer = at;
    [options[0], options[answer]] = [options[answer], options[0]];

    quiz.push({
      q: it.q,
      options,
      answer,
      from: it.slug, // which lesson the material came from
    });
  }

  if (!ok) {
    skipped.push([unitId, "not enough distinct distractors"]);
    continue;
  }
  quizzes[unitId] = quiz;
  totalQs += quiz.length;
}

/* The page gets the question and the four options and NOT the answer:
   the answer is only in the server's quiz_keys table, and submit_quiz()
   marks the paper. Shipping the key in the page would let anyone read it
   from the source, and there is no need — the page has nothing to mark. */
const page = {};
for (const [unit, quiz] of Object.entries(quizzes)) {
  page[unit] = quiz.map(({ q, options, from }) => ({ q, options, from }));
}

writeFileSync(
  OUT,
  JSON.stringify(
    {
      note: "GENERATED by scripts/build-quizzes.mjs from the ## Your turn blocks. Do not edit by hand. The answers are NOT here: they live in the server's quiz_keys table.",
      units: Object.keys(quizzes).length,
      quizzes: page,
    },
    null,
    1,
  ) + "\n",
);

/* The answer key as an upsert. The browser never sees this: quiz_keys has
   no read grant and no policy, and submit_quiz() reads it as its owner. */
const q = (s) => "'" + String(s).replace(/'/g, "''") + "'";
const rows = Object.entries(quizzes)
  .map(([unit, quiz]) => `  (${q(unit)}, ${q(quiz.map((x) => x.answer).join(","))})`)
  .join(",\n");

writeFileSync(
  OUT_SQL,
  `-- The answer key for every unit quiz.
--
-- GENERATED by scripts/build-quizzes.mjs. Do not edit by hand: change the
-- quizzes and re-run the script.
--
-- Idempotent: re-running updates a unit's key to match the content.
-- Server-only: no grant and no policy, so no browser can read it.

insert into public.quiz_keys (unit_id, answer_key)
values
${rows}
on conflict (unit_id) do update set answer_key = excluded.answer_key;
`,
);

console.log(
  `wrote ${Object.keys(quizzes).length} unit quizzes (${totalQs} questions) to src/data/quizzes.json`,
);
console.log(`units with no quiz: ${skipped.length}`);
for (const [u, why] of skipped.slice(0, 12)) console.log(`  ${u}: ${why}`);
