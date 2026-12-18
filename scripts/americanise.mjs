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
