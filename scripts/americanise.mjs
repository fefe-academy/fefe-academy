#!/usr/bin/env node
/**
 * Put the lessons into American English.
 *
 * The course is written in American English, and the words that differ
 * between the two are easy to let slip in from a source. This walks the
 * lesson files and fixes them, and the content lint then stops the same
 * ones from coming back.
 *
 *   node scripts/americanise.mjs [--check]
 */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const TOPICS = join(ROOT, "src/content/topics");

const BRITISH = new Map(Object.entries({
  metre: "meter", colour: "color", behaviour: "behavior", favour: "favor",
  centre: "center", vapour: "vapor", analyse: "analyze", recognise: "recognize",
  memorise: "memorize", organise: "organize", realise: "realize", grey: "gray",
  aluminium: "aluminum", sulphur: "sulfur", sulphate: "sulfate",
  sulphuric: "sulfuric", defence: "defense", offence: "offense",
  licence: "license", programme: "program", catalogue: "catalog",
  travelling: "traveling", modelling: "modeling", artefact: "artifact",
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
}));

/* Some names are spelled in British English on purpose, because that is
 * the organisation's own name and not our word to change. The guard must
 * leave them alone, and the fixer must not rewrite them either. */
const PROTECTED = [
  "United Nations Environment Programme",
  "World Organisation for Animal Health",
];

function protect(text) {
  const held = [];
  let out = text;
  for (const phrase of PROTECTED) {
    while (out.includes(phrase)) {
      const i = out.indexOf(phrase);
      const token = `\u0000HELD${held.length}\u0000`;
      held.push(phrase);
      out = out.slice(0, i) + token + out.slice(i + phrase.length);
    }
  }
  return { out, held };
}

function americanise(word) {
  const lower = word.toLowerCase();
  if (BRITISH.has(lower)) return BRITISH.get(lower);
  for (const [suffix, tail] of [
    ["s", "s"], ["es", "es"], ["ed", "ed"], ["ing", "ing"],
    ["isation", "ization"], ["ised", "ized"], ["ising", "izing"],
  ]) {
    if (!lower.endsWith(suffix)) continue;
    const base = lower.slice(0, -suffix.length);
    if (!BRITISH.has(base)) continue;
    const fixed = BRITISH.get(base) + tail;
    return word[0] === word[0].toUpperCase()
      ? fixed[0].toUpperCase() + fixed.slice(1)
      : fixed;
  }
  return null;
}

const check = process.argv.includes("--check");
let changed = 0;
let files = 0;
for (const file of readdirSync(TOPICS).filter((f) => f.endsWith(".md"))) {
  const path = join(TOPICS, file);
  const raw = readFileSync(path, "utf8");
  const body = raw.replace(/^---[\s\S]*?---\n/, "");
  const { out: heldBody, held } = protect(body);
  let hits = 0;
  const fixedBody = heldBody.replace(/[A-Za-z]+/g, (word) => {
    const fixed = americanise(word);
    if (!fixed || fixed === word) return word;
    hits++;
    return fixed;
  });
  const restored = held.reduce(
    (text, phrase, i) => text.replaceAll(`\u0000HELD${i}\u0000`, phrase),
    fixedBody,
  );
  if (!hits) continue;
  files++;
  changed += hits;
  if (check) {
    console.log(`${file}: ${hits}`);
  } else {
    writeFileSync(path, raw.replace(body, restored));
  }
}
console.log(
  check
    ? `${files} files with ${changed} British spellings`
    : `${changed} spellings fixed in ${files} files`,
);
