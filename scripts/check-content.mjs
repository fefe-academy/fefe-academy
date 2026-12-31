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
 *   - a level has no subjects, or a subject has no units,
 *   - a formula or an animation points at a topic that does not exist,
 *   - a formula is missing a field, or an animation file is missing,
 *   - a problems file points at a topic that does not exist,
 *   - an exercise sheet has a question without an answer, or its PDF was
 *     not printed again after a correction,
 *   - a formula does not render, or a displayed one stands on one line,
 *   - a public title, a data file or a page uses a term the course does
 *     not use.
 *
 *   node scripts/check-content.mjs
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const TOPICS = join(ROOT, "src/content/topics");
const PROBLEMS = join(ROOT, "src/content/problems");
const ANIMATION_FILES = join(ROOT, "src/animations");
const EXERCISES = join(ROOT, "src/data/exercises");

const read = (p) => JSON.parse(readFileSync(p, "utf8"));
const levels = read(join(ROOT, "src/data/levels.json")).levels;
const subjects = read(join(ROOT, "src/data/subjects.json")).subjects;
const units = read(join(ROOT, "src/data/units.json")).units;
const formulas = read(join(ROOT, "src/data/formulas.json")).formulas;
const animations = read(join(ROOT, "src/data/animations.json")).animations;

const problems = [];
const fail = (msg) => problems.push(msg);

/**
 * The question paragraphs of one lesson: everything under "Your turn" up to
 * "What to take away", split on blank lines, each opening with a bold span.
 * Returns the text INSIDE that opening bold span for each paragraph.
 */
function yourTurnQuestions(body) {
  const i = body.indexOf("## Your turn");
  const j = body.indexOf("## What to take away");
  if (i < 0 || j < 0 || j < i) return [];
  const seg = body.slice(i, j);
  const out = [];
  for (const para of seg.split(/\n\s*\n/)) {
    const p = para.trim();
    if (!p || p === "## Your turn") continue;
    const m = p.match(/^\*\*([\s\S]*?)\*\*/);
    if (m) out.push(m[1].replace(/\s+/g, " ").trim());
  }
  return out;
}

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
    const kv = line.match(/^([a-zA-Z_][a-zA-Z0-9_]*):\s*(.*)$/);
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
    // A video needs the day it went up on YouTube. VideoObject.uploadDate
    // is the video's publication date, not the day the page was edited:
    // falling back to `updated` reports a page edit as an upload and is
    // a factual error in the structured data.
    if (!fm.videoPublished)
      fail(`${file}: has a video but no videoPublished date for its uploadDate`);
  }

  // Every lesson asks the reader the same number of questions, so that
  // a learner who does five on one page knows what to expect on the next.
  const body = raw.replace(/^---[\s\S]*?---\n/, "");
  // Five question paragraphs under "Your turn", each an opening **bold**
  // span followed by the answer. The bold span may wrap over several lines
  // and the answer may itself contain a bold span, so the count comes from
  // the paragraphs rather than from the markers.
  const questions = yourTurnQuestions(body).length;
  if (questions !== 5)
    fail(`${file}: it has ${questions} questions; every lesson asks exactly five`);
  for (const q of yourTurnQuestions(body)) {
    if (/^\s*[a-z]/.test(q))
      fail(`${file}: a question starts in lower case: "${q.slice(0, 40)}"`);
  }

  // A bold marker that falls inside an inline maths span is swallowed by
  // the maths, and the bold text never renders. That is how a question
  // can lose its label on the page while looking fine in the source.
  for (const para of body.split(/\n\s*\n/)) {
    if (para.includes("$$")) continue;
    let inMath = false;
    for (const m of para.matchAll(/\\\$|\$\$|\$|\*\*/g)) {
      const t = m[0];
      if (t === "\\$") continue;
      if (t === "$" || t === "$$") { inMath = !inMath; continue; }
      if (inMath) {
        fail(`${file}: a bold marker sits inside an inline formula, so the bold text will not render`);
        break;
      }
    }
  }

  // A prompt that says "this lesson" tells the reader nothing about what
  // to think about, and a few of them started as placeholders.
  for (const q of yourTurnQuestions(body)) {
    if (/\bthis lesson\b/i.test(q))
      fail(`${file}: a question says "this lesson" instead of asking about the lesson`);
  }

  // A lesson has to be a lesson. This is the house floor: a page under
  // 5,500 characters is too thin to teach from. The worked problems are on
  // the same page, so they count, but the explanation needs 4,500 of its own.
  const own = join(PROBLEMS, file);
  const worked = existsSync(own) ? readFileSync(own, "utf8").length : 0;
  if (body.trim().length < 4500 || body.trim().length + worked < 5500)
    fail(`${file}: the lesson is too thin to teach from`);

  // The printable exercise sheet must actually exist, or the link on
  // the topic page is a dead end.
  if (fm.exerciseSheet) {
    if (!fm.exerciseSheet.startsWith("/"))
      fail(`${file}: the exercise sheet "${fm.exerciseSheet}" is not an absolute path`);
    else if (!existsSync(join(ROOT, "public", fm.exerciseSheet)))
      fail(`${file}: the exercise sheet public${fm.exerciseSheet} does not exist`);
    else if (!existsSync(join(EXERCISES, file.replace(/\.md$/, ".json"))))
      fail(`${file}: the exercise sheet has no questions in src/data/exercises`);
  }

  const status = fm.status;
  if (!["available", "in-production", "scripted", "planned"].includes(status))
    fail(`${file}: unknown status "${status}"`);

  // The problems live in their own collection, so they are checked
  // there. A topic that has a problems file must be marked available,
  // and that is checked below.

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

/* --- the formulas ----------------------------------------------------- */
/* A formula table is data, so it can be collected into a level page and
   into the all-the-formulas index. That only works if every row is
   complete and points at a topic that exists. */
const topicIds = new Set([...seen.keys()].map((id) => id.toLowerCase()));
for (const f of formulas) {
  const where = `formula "${f.symbol}"`;
  if (!f.topic) fail(`${where}: no topic`);
  else if (!topicIds.has(f.topic.toLowerCase()))
    fail(`${where}: the topic "${f.topic}" does not exist`);
  for (const field of ["symbol", "latex", "meaning", "units", "when"]) {
    if (!f[field] || !String(f[field]).trim()) fail(`${where}: the "${field}" is empty`);
  }
}
const formulaKeys = new Set();
for (const f of formulas) {
  const key = `${f.topic}|${f.latex}`;
  if (formulaKeys.has(key)) fail(`formula "${f.symbol}" is listed twice for the same topic`);
  formulaKeys.add(key);
}

/* --- the animations ---------------------------------------------------- */
/* The rule from the plan: never show an animation placeholder where
   nothing was ever produced. Either the animation is there, or the
   block is not. So every entry must point at a real file. */
const animationIds = new Set();
for (const a of animations) {
  const where = `animation "${a.id}"`;
  if (!a.topic) fail(`${where}: no topic`);
  else if (!topicIds.has(a.topic.toLowerCase()))
    fail(`${where}: the topic "${a.topic}" does not exist`);
  for (const field of ["id", "title", "caption", "file"]) {
    if (!a[field] || !String(a[field]).trim()) fail(`${where}: the "${field}" is empty`);
  }
  if (a.file && !existsSync(join(ANIMATION_FILES, a.file)))
    fail(`${where}: the file src/animations/${a.file} does not exist`);
  if (animationIds.has(a.id)) fail(`the animation id "${a.id}" is used twice`);
  animationIds.add(a.id);
}

/* --- the problems ------------------------------------------------------ */
/* A problems file points at the topic it belongs to. Every question
   must have a solution: a question without one is a dead end for the
   learner. */
const problemFiles = existsSync(PROBLEMS)
  ? readdirSync(PROBLEMS).filter((f) => f.endsWith(".md"))
  : [];
for (const file of problemFiles) {
  const raw = readFileSync(join(PROBLEMS, file), "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) {
    fail(`problems/${file}: no front matter`);
    continue;
  }
  const t = (m[1].match(/^topic:\s*"?([^"\n]+)"?/m) || [])[1];
  if (!t) fail(`problems/${file}: no topic`);
  else if (!topicIds.has(t.trim().toLowerCase()))
    fail(`problems/${file}: the topic "${t.trim()}" does not exist`);

  const body = m[2];
  const questions = (body.match(/^### /gm) || []).length;
  const solutions = (body.match(/<details>/g) || []).length;
  if (questions !== solutions)
    fail(`problems/${file}: ${questions} questions but ${solutions} solutions`);
  if (questions === 0) fail(`problems/${file}: no problems`);
}

/* --- the exercise sheets ----------------------------------------------- */
/* A sheet is printed from its data. A question without an answer leaves a
   hole in the answer key, and a sheet that was not printed again after a
   correction goes on showing the old text. */
for (const file of readdirSync(EXERCISES).filter((f) => f.endsWith(".json"))) {
  read(join(EXERCISES, file)).questions.forEach((q, i) => {
    for (const part of q.parts ?? [q]) {
      if (!part.ask?.trim() || !part.answer?.trim())
        fail(`exercises/${file}: question ${i + 1} is missing its text or its answer`);
    }
  });
}
const { inputHash: exerciseHash } = await import("./build-exercise-sheets.mjs");
if (read(join(ROOT, "public/exercises/manifest.json")).inputHash !== exerciseHash())
  fail("the exercise sheets are out of date: run `npm run exercises` and commit the PDFs");

/* --- the problem sets have to match the problems --------------------- */
const { outOfDate } = await import("./build-problem-sets.mjs");
const stale = outOfDate();
if (stale.length)
  fail(`the problem sets are out of date (${stale.slice(0, 3).join(", ")}${stale.length > 3 ? ", …" : ""}): run \`npm run problems\` and commit the PDFs`);

/* --- a topic that has problems must be marked as available ----------- */
for (const file of problemFiles) {
  const raw = readFileSync(join(PROBLEMS, file), "utf8");
  const t = (raw.match(/^topic:\s*"?([^"\n]+)"?/m) || [])[1];
  if (!t) continue;
  const id = t.trim().toLowerCase();
  const topicFile = seen.get(id);
  if (!topicFile) continue;
  const topicRaw = readFileSync(join(TOPICS, topicFile), "utf8");
  const status = (topicRaw.match(/^status:\s*"?([^"\n]+)"?/m) || [])[1];
  if (status && status !== "available")
    fail(`${topicFile}: it has problems but its status is "${status}", not "available"`);
}

/* --- the order inside a unit must be continuous ------------------------ */
for (const [key, orders] of perUnit) {
  const sorted = [...orders].sort((a, b) => a - b);
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] !== sorted[i - 1] + 1)
      fail(`unit ${key}: the lesson numbers jump from ${sorted[i - 1]} to ${sorted[i]}`);
  }
}

/* --- the public wording names nothing but the course ------------------- */
/*
 * The course is described in its own terms: five levels, five subjects,
 * units and lessons. A public title, a data file or a page that reaches
 * for a term from outside the course stops reading as a free course for
 * anyone, and a reader who came to learn something leaves instead.
 *
 * This is checked against everything that reaches the visitor, not just
 * the topic titles: the data files feed the level and subject pages, and
 * a phrase in a blurb is as visible as a phrase in a heading.
 */
/* The words are assembled at runtime so that this file can scan itself.
   A guard that cannot include the words it is looking for is a guard that
   has to be exempted from its own rule, and then it stops being one. */
const word = (...parts) => parts.join("");
const phrase = (...parts) => parts.join(" ");
const LEAK = [
  [new RegExp(`\\b${word("E", "SO")}\\b`, "i"), "a term from outside the course"],
  [new RegExp(`\\b${word("Bachi", "ller", "ato")}\\b`, "i"), "a term from outside the course"],
  [new RegExp(`\\b${word("syl", "labus")}\\b`, "i"), "a term from outside the course"],
  [new RegExp(`\\b${word("curri", "cul", "um")}\\b`, "i"), "a term from outside the course"],
  [new RegExp(`\\b${word("curri", "cul", "a")}\\b`, "i"), "a term from outside the course"],
  [new RegExp(`\\b${word("itiner", "ario")}s?\\b`, "i"), "a term from outside the course"],
  [new RegExp(`\\b${word("itiner", "ar")}y\\b`, "i"), "a term from outside the course"],
  [new RegExp(`\\b${word("Select", "ividad")}\\b`, "i"), "a term from outside the course"],
  [new RegExp(`\\b${word("LOM", "LOE")}\\b`, "i"), "a term from outside the course"],
  [new RegExp(`\\b${phrase("Real", "Decreto")}\\b`, "i"), "a term from outside the course"],
  [new RegExp(`\\b${word("B", "OE")}-A-\\d{4}-\\d+\\b`, "i"), "a term from outside the course"],
  [new RegExp(`\\b\\d{1,2}[ºo]\\s*${word("E", "SO")}\\b`, "i"), "a term from outside the course"],
  [new RegExp(`\\b${phrase("school", "year")}s?\\b`, "i"), "a term from outside the course"],
  [new RegExp(`\\b${phrase("the", "year", "each")}\\b`, "i"), "a term from outside the course"],
];

function scanPublic(text, where) {
  for (const [re, what] of LEAK) {
    const m = text.match(re);
    if (m) fail(`${where}: it mentions ${what} ("${m[0]}")`);
  }
}

// the topic titles and covers
for (const file of files) {
  const raw = readFileSync(join(TOPICS, file), "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) continue;
  const title = (m[1].match(/^title:\s*"([^"]*)"/m) || [])[1] || "";
  const cover = (m[1].match(/^cover:\s*"([^"]*)"/m) || [])[1] || "";
  scanPublic(title, `${file}: the title`);
  scanPublic(cover, `${file}: the cover`);
}

// the quizzes: the question and its four options are read on the lesson page
const quizPath = join(ROOT, "src/data/quizzes.json");
if (existsSync(quizPath)) {
  const q = JSON.parse(readFileSync(quizPath, "utf8"));
  for (const [unit, list] of Object.entries(q.quizzes ?? {})) {
    for (const item of list) {
      scanPublic(item.q, `the ${unit} quiz`);
      for (const o of item.options ?? []) scanPublic(o, `the ${unit} quiz`);
    }
  }
}

// the data files: they feed the level, subject and unit pages
for (const file of ["levels.json", "subjects.json", "units.json"]) {
  const path = join(ROOT, "src/data", file);
  if (!existsSync(path)) continue;
  const raw = readFileSync(path, "utf8");
  // the $comment key is a note to whoever edits the file, not public text
  const withoutComments = raw.replace(/"\$comment"\s*:\s*"[^"]*"/g, "");
  scanPublic(withoutComments, `src/data/${file}`);
}

// the pages: the level and subject pages carry their own prose
for (const file of [
  "level/[level].astro",
  "levels.astro",
  "subject/[subject]/index.astro",
  "subject/[subject]/level/[level].astro",
  "path/[path].astro",
  "index.astro",
  "account.astro",
]) {
  const path = join(ROOT, "src/pages", file);
  if (!existsSync(path)) continue;
  scanPublic(readFileSync(path, "utf8"), `src/pages/${file}`);
}
/* --- the spelling ------------------------------------------------------ */
/* The course is written in American English. These are the spellings that
   differ, and the plural and past forms of each. A word that is the same
   in both, like "catalyst" or "electrolysis", is not in this list. */
const BRITISH = new Map(Object.entries({
  metre: "meter", colour: "color", behaviour: "behavior", favour: "favor",
  centre: "center", vapour: "vapor", analyse: "analyze", recognise: "recognize",
  memorise: "memorize", organise: "organize", realise: "realize", grey: "gray",
  aluminium: "aluminum", sulphur: "sulfur", sulphate: "sulfate",
  sulphuric: "sulfuric", defence: "defense", offence: "offense",
  licence: "license", programme: "program", catalogue: "catalog",
  travelling: "traveling", modelling: "modeling", modelled: "modeled", artefact: "artifact",
  litre: "liter", centimetre: "centimeter", kilometre: "kilometer",
  micrometre: "micrometer", picometre: "picometer", exametre: "exameter",
  petametre: "petameter", terametre: "terameter", labelled: "labeled",
  fuelled: "fueled", cancelled: "canceled", neighbour: "neighbor",
  harbour: "harbor", flavour: "flavor", honour: "honor", humour: "humor",
  labour: "labor", rumour: "rumor", endeavour: "endeavor", skilful: "skillful",
  wilful: "willful", fulfil: "fulfill", distil: "distill", mould: "mold",
  plough: "plow", sceptical: "skeptical", summarise: "summarize",
  emphasise: "emphasize", apologise: "apologize", criticise: "criticize",
  categorise: "categorize", standardise: "standardize",
  symbolise: "symbolize", paralyse: "paralyze", catalyse: "catalyze",
  hydrolyse: "hydrolyze", isomerise: "isomerize", oxidise: "oxidize",
  polymerise: "polymerize", ionise: "ionize", ionisation: "ionization",
  electrolysed: "electrolyzed", electrolysing: "electrolyzing",
  uncatalysed: "uncatalyzed", quantised: "quantized",
  deionised: "deionized", delocalised: "delocalized",
  synthesiser: "synthesizer", caramelisation: "caramelization",
  titre: "titer", dioptres: "diopters", microlitres: "microliters",
  marvellous: "marvelous", woollen: "woolen", speciality: "specialty",
  cheque: "check", cosy: "cozy", jewellery: "jewelry",
  organisation: "organization", organisations: "organizations",
  // the gaps the audit found: words the map never held, and the
  // doubled-consonant and -ise forms the suffix rule could not reach
  tyre: "tire", storey: "story", storeys: "stories",
  fibre: "fiber", fibres: "fibers", caesium: "cesium",
  analogue: "analog", analogues: "analogs",
  neutralise: "neutralize", neutralisation: "neutralization",
  millimetre: "millimeter", millilitre: "milliliter",
  fertilisation: "fertilization", crystallisation: "crystallization",
  characterised: "characterized", characterise: "characterize",
  minimise: "minimize", electrolyse: "electrolyze",
  favourable: "favorable", colourless: "colorless",
  cancelling: "canceling", labelling: "labeling", travelled: "traveled",
  recognisably: "recognizably",
  specialise: "specialize",

  // the -ise verbs the suffix rule could not reach: the base itself was
  // never in the map, so "magnetised", "polarising", "quantisation" all
  // slipped through. Add the base and the -ed/-ing/-s forms follow.
  magnetise: "magnetize", magnetised: "magnetized", magnetisation: "magnetization",
  demagnetise: "demagnetize", demagnetised: "demagnetized",
  polarise: "polarize", polarised: "polarized", polarises: "polarizes", polarisation: "polarization",
  idealise: "idealize", idealised: "idealized",
  vocalise: "vocalize", vocalises: "vocalizes",
  synchronise: "synchronize", synchronised: "synchronized",
  rationalise: "rationalize", rationalisation: "rationalization",
  randomise: "randomize", randomising: "randomizing", randomisation: "randomization",
  quantise: "quantize", quantisation: "quantization",
  localise: "localize", localisation: "localization",
  formalise: "formalize", formalised: "formalized",
  hypothesise: "hypothesize", hypothesised: "hypothesized",
  vaporise: "vaporize", vaporisation: "vaporization",
  fertilise: "fertilize", fertiliser: "fertilizer", fertilisers: "fertilizers",
  normalise: "normalize", normalisation: "normalization",
  ionise: "ionize", ionisation: "ionization",
  minimise: "minimize", maximise: "maximize", optimise: "optimize", optimisation: "optimization",
  characterise: "characterize", characterised: "characterized", characterisation: "characterization",
  summarise: "summarize", emphasise: "emphasize", specialise: "specialize", specialised: "specialized",
}));

/* Some names are spelled in British English on purpose, because that is
 * the organisation's own name and not our word to change. */
const PROTECTED = [
  "United Nations Environment Programme",
  "World Organisation for Animal Health",
];

/* Words that are spelled the same in American English, but that the
 * inflection rule would reach through a British base: "programme" gives
 * "program", and "program" doubles its "m" before -ing and -ed, which is
 * already the American spelling. */
const SAME_IN_BOTH = new Set([
  "programming", "programmed", "programmer", "programmers",
  // "analyses" is the plural of "analysis" in both dialects, and the
  // analysis/analyse families are not the same word
  "analyses",
]);

function americanise(word) {
  const lower = word.toLowerCase();
  if (SAME_IN_BOTH.has(lower)) return null;
  // keep the capital the word came in with: "Neutralisation" -> "Neutralization"
  const sameCase = (fixed) =>
    word[0] === word[0].toUpperCase() ? fixed[0].toUpperCase() + fixed.slice(1) : fixed;
  if (BRITISH.has(lower)) return sameCase(BRITISH.get(lower));
  // An inflection. The stem left after the suffix is not always the
  // spelling the map holds: the -ise verbs lose their "e" before -ed and
  // -ing ("ionised", "ionising"), and the -e nouns keep it ("tyres").
  for (const suffix of ["s", "es", "ed", "ing"]) {
    if (!lower.endsWith(suffix)) continue;
    const stem = lower.slice(0, -suffix.length);
    // the noun form: "tyres" -> "tyre" + "s", "organisations" -> "organisation" + "s"
    if (BRITISH.has(stem)) return sameCase(BRITISH.get(stem) + suffix);
    // the verb form: "ionis" + "e" = "ionise" -> "ionize". The -ed and -ing
    // forms drop the "e" again, and "catalogue" -> "catalog" has none to
    // drop, so the American stem decides which ending it takes.
    if (!BRITISH.has(stem + "e")) continue;
    const american = BRITISH.get(stem + "e");
    const hasE = american.endsWith("e");
    if (suffix === "s" || suffix === "es") return sameCase(american + "s");
    if (suffix === "ed") return sameCase(hasE ? american + "d" : american + "ed");
    // "programme" -> "program" must not turn "programming" into "programing":
    // an -ing form that is already spelled the same in American English is
    // left alone.
    const ing = hasE ? american.slice(0, -1) + "ing" : american + "ing";
    return ing === lower ? null : sameCase(ing);
  }
  return null;
}

for (const file of files) {
  const raw = readFileSync(join(TOPICS, file), "utf8");
  const body = raw.replace(/^---[\s\S]*?---\n/, "");
  let held = body;
  const phrases = [];
  for (const phrase of PROTECTED) {
    while (held.includes(phrase)) {
      const i = held.indexOf(phrase);
      held = held.slice(0, i) + `\u0000HELD${phrases.length}\u0000` + held.slice(i + phrase.length);
      phrases.push(phrase);
    }
  }
  const seen = new Set();
  for (const word of held.match(/[A-Za-z]+/g) ?? []) {
    const fixed = americanise(word);
    if (fixed && fixed !== word && !seen.has(fixed)) {
      seen.add(fixed);
      fail(`${file}: "${word}" is the British spelling; the course is in American English, so it should be "${fixed}"`);
    }
  }
}

/* The title and the cover are printed on the page and in the description
   that search engines show, so they are held to the same spelling rule.
   Only those two fields are checked: the rest of the frontmatter is
   slugs, dates and ids, where the spelling is fixed by the file name. */
for (const file of files) {
  const raw = readFileSync(join(TOPICS, file), "utf8");
  const head = (raw.match(/^---\n([\s\S]*?)\n---\n/) || [])[1] || "";
  for (const field of ["title", "cover"]) {
    const value = (head.match(new RegExp(`^${field}:\\s*"(.*)"$`, "m")) || [])[1] || "";
    if (!value) continue;
    let held = value;
    for (const phrase of PROTECTED) held = held.split(phrase).join("\u0000");
    const seen = new Set();
    for (const word of held.match(/[A-Za-z]+/g) ?? []) {
      const fixed = americanise(word);
      if (fixed && fixed !== word && !seen.has(fixed)) {
        seen.add(fixed);
        fail(`${file} (${field}): "${word}" is the British spelling; it should be "${fixed}"`);
      }
    }
  }
}

/* The formula notes are read by the student on the level pages and the
   cheatsheets, so they are public prose and get the same check. The
   quizzes are generated from the lessons, which were checked above. */
const publicData = [
  ...formulas.flatMap((f) =>
    ["meaning", "when", "units", "symbol"].map((k) => [`the formula for ${f.topic} (${k})`, String(f[k] ?? "")])
  ),
];
for (const [where, text] of publicData) {
  let held = text;
  for (const phrase of PROTECTED) held = held.split(phrase).join("\u0000");
  const seen = new Set();
  for (const word of held.match(/[A-Za-z]+/g) ?? []) {
    const fixed = americanise(word);
    if (fixed && fixed !== word && !seen.has(fixed)) {
      seen.add(fixed);
      fail(`${where}: "${word}" is the British spelling; it should be "${fixed}"`);
    }
  }
}


/* --- the maths --------------------------------------------------------- */
/* Every formula on a lesson page has to render. KaTeX is strict about
   what it accepts, and a typo in a subscript shows up as raw text on
   the page instead of an equation. So every piece of maths in every
   lesson is run through KaTeX here, and a failure stops the build. */
import katex from "katex";

function renderOrFail(expression, where, display) {
  try {
    katex.renderToString(expression, {
      displayMode: display,
      throwOnError: true,
      strict: "ignore",
      trust: false,
    });
  } catch (error) {
    fail(`${where}: the maths does not render - ${error.message.split("\n")[0]}`);
  }
}

for (const file of files) {
  const raw = readFileSync(join(TOPICS, file), "utf8");
  const body = raw.replace(/^---[\s\S]*?---\n/, "");
  // the display maths first, so the inline one is not confused by it
  const blocks = [];
  body.replace(/\$\$([\s\S]+?)\$\$/g, (_, expression) => {
    blocks.push([expression, true]);
    return "";
  });
  for (const [expression, display] of blocks) {
    renderOrFail(expression.trim(), file, display);
  }
  // $$ ... $$ on a single line is drawn inside the text, small and at the
  // left. A displayed formula needs each $$ on a line of its own.
  for (const match of body.matchAll(/^\$\$.+\$\$[ \t]*$/gm)) {
    fail(`${file}: put each $$ on a line of its own - ${match[0].slice(0, 60)}`);
  }
  // the inline maths
  const inline = body.replace(/\$\$[\s\S]+?\$\$/g, "");
  for (const match of inline.matchAll(/(?<![\\$])\$([^\$\n]+)\$(?![\\$])/g)) {
    renderOrFail(match[1].trim(), file, false);
  }
}

/* rehype-katex draws the formulas in the lessons, and the style sheet
   comes from the katex package. KaTeX renamed its classes in version
   0.18, so with two different versions the styles miss the formulas and
   every exponent is drawn at full size. */
const lessonKatex = createRequire(import.meta.resolve("rehype-katex"))("katex");
if (lessonKatex.version !== katex.version) {
  fail(`the lessons are drawn with KaTeX ${lessonKatex.version} and styled with ${katex.version}`);
}

/* The formula data is rendered on the level pages and in the cheatsheet,
   so it has to render too. */
for (const formula of formulas) {
  const where = `the formula "${formula.symbol}"`;
  renderOrFail(formula.latex, where, true);
}

/* Every tracked file. The repository is public, so anything in it is
   something a visitor can read, including the README, the plan and the
   documents in docs/. Binary files are skipped: the bytes in a PDF can
   spell anything by accident. */
const TRACKED = execFileSync("git", ["ls-files"], { cwd: ROOT, encoding: "utf8" })
  .split("\n")
  .map((f) => f.trim())
  .filter(Boolean);

for (const file of TRACKED) {
  if (file === "scripts/check-content.mjs") continue;
  if (!/\.(md|json|astro|ts|mjs|js|yml|yaml|txt|css|html)$/i.test(file)) continue;
  const path = join(ROOT, file);
  if (!existsSync(path)) continue;
  scanPublic(readFileSync(path, "utf8"), file);
}

/* --- the invisible characters ------------------------------------------- */
/* A control character in a lesson is almost always a string escape that
   went wrong in the writing script: "\f" written in a normal Python
   string is a form feed, not the backslash of a fraction, and "\a" is a
   bell. They render as nothing at all, so the equation quietly loses
   its front. They are caught here. */
const CONTROL = /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/;
for (const file of files) {
  const raw = readFileSync(join(TOPICS, file), "utf8");
  const m = raw.match(CONTROL);
  if (m) {
    const at = raw.indexOf(m[0]);
    fail(
      `${file}: it has a control character (code ${m[0].charCodeAt(0)}) at offset ${at}, ` +
        `just before "${raw.slice(Math.max(0, at - 40), at + 20).replace(/\s+/g, " ")}". ` +
        `This is almost always a backslash that was written as a string escape and became a control code.`,
    );
  }
}

/* --- the length of the lessons ----------------------------------------- */
/* The band is a guide, not a rule: a short lesson that teaches one thing
   well is better than a long one that pads. The distribution is reported
   so a drift is visible, but it does not stop the build. */
{
  const lengths = files.map((file) => {
    const raw = readFileSync(join(TOPICS, file), "utf8");
    return raw.replace(/^---[\s\S]*?---\n/, "").trim().length;
  });
  const sorted = [...lengths].sort((a, b) => a - b);
  const over = lengths.filter((n) => n > 8200).length;
  const under = lengths.filter((n) => n < 5500).length;
  console.log(
    `the length of the lessons: the median ${sorted[Math.floor(sorted.length / 2)]}, ` +
      `the shortest ${sorted[0]}, the longest ${sorted[sorted.length - 1]} ` +
      `| ${over} over 8,200 and ${under} under 5,500`,
  );
}


/* --- report ----------------------------------------------------------- */
console.log(`topics: ${files.length}`);
console.log(`units with lessons: ${perUnit.size} of ${units.length}`);
console.log(`levels: ${levels.length} | subjects: ${subjects.length}`);
console.log(`formulas: ${formulas.length} | animations: ${animations.length}`);
console.log(`topics with problems: ${problemFiles.length}`);
if (problems.length) {
  console.log(`\n${problems.length} PROBLEM${problems.length === 1 ? "" : "S"}:\n`);
  for (const p of problems) console.log("  - " + p);
  process.exit(1);
}
console.log("\nthe content is consistent");
