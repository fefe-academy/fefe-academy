#!/usr/bin/env node
/**
 * Check that the formula cheatsheets are in step with the formula data.
 *
 * The check does not render the PDFs and compare them, because a PDF is
 * not byte-stable between renders: it carries a timestamp, and the
 * browser's own version changes the bytes. That would make the check
 * fail on the runner for no reason.
 *
 * Instead, the builder records a hash of everything the sheets are built
 * from — the formulas, the topic titles, the units, the levels and the
 * subjects — in public/cheatsheets/manifest.json. This check recomputes
 * that hash and compares it. If a formula changed and the sheets were
 * not rebuilt, the hash is different and the build fails.
 *
 *   node scripts/check-cheatsheets.mjs
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const OUT = join(ROOT, "public/cheatsheets");
const MANIFEST = join(OUT, "manifest.json");

if (!existsSync(MANIFEST)) {
  console.log("no cheatsheet manifest yet");
  process.exit(0);
}

// The hash is computed by the builder, so there is one implementation of
// it and not two. The builder is imported rather than copied.
const { inputHash, sheetsFor } = await import("./build-cheatsheets.mjs");

const manifest = JSON.parse(readFileSync(MANIFEST, "utf8"));
const current = inputHash();

let problems = 0;
if (manifest.inputHash !== current) {
  console.log(`  the cheatsheets are out of date with the formula data`);
  console.log(`     the manifest records ${manifest.inputHash}, the data gives ${current}`);
  console.log(`     run "npm run cheatsheets" and commit the result`);
  problems++;
}

// every sheet the manifest names has to be there
for (const file of manifest.sheets ?? []) {
  if (!existsSync(join(OUT, file))) {
    console.log(`  ${file}: the manifest names it but it is not there`);
    problems++;
  }
}
// and there is no sheet that the manifest does not name
for (const file of readdirSync(OUT).filter((f) => f.endsWith(".pdf"))) {
  if (!(manifest.sheets ?? []).includes(file)) {
    console.log(`  ${file}: it is not in the manifest`);
    problems++;
  }
}

if (problems) {
  console.log(`\n${problems} CHEATSHEET PROBLEM${problems === 1 ? "" : "S"}`);
  process.exit(1);
}
console.log(`the cheatsheets are up to date (${manifest.sheets.length} files, ${manifest.formulas} formulas)`);
