/**
 * The llms.txt files.
 *
 * llms.txt is a plain-text map of a site for a language model: the
 * title, one line on what the site is, then the links worth reading.
 * It is the machine-readable form of the question the home page
 * answers. Every link here is a real page a reader could open.
 *
 * Two files:
 *   /llms.txt      the index: what the course is, where to start, the
 *                  subject and level hubs, the reference pages.
 *   /llms-full.txt the index plus every lesson, grouped by subject
 *                  and level, so a model can find one exact lesson.
 */
import { getCollection } from "astro:content";
import { LEVELS, SUBJECTS, unitsFor, readingOrder } from "./course";

const SITE = "https://fefe.academy";

const SUMMARY =
  "A complete, free course in science: physics, chemistry, biology, geology and mathematics, in five levels. " +
  "Every lesson is written out as an explanation with examples, followed by five questions with their answers.";

const levelName = (id: number) => LEVELS.find((l) => l.id === id)?.name ?? `Level ${id}`;

/** subject → level → lessons in reading order */
async function catalogue() {
  const all = await getCollection("topics");
  const bySubject = SUBJECTS.slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .map((s) => ({
      subject: s,
      levels: LEVELS.map((l) => ({
        level: l,
        lessons: readingOrder(all.filter((t) => t.data.subject === s.id && t.data.level === l.id)),
      })).filter((x) => x.lessons.length > 0),
    }))
    .filter((s) => s.levels.length > 0);
  return { all, bySubject };
}

export async function llmsIndex(): Promise<string> {
  const { all, bySubject } = await catalogue();
  const lessons = all.filter((t) => t.data.status === "available").length;

  const lines: string[] = [];
  lines.push("# FEFE Academy");
  lines.push("");
  lines.push(`> ${SUMMARY}`);
  lines.push("");
  lines.push(`Self-contained pages, no login, no paywall. ${lessons} lessons.`);
  lines.push("");
  lines.push("## License");
  lines.push("");
  lines.push("All rights reserved. Every lesson is free to read here. Copying, republishing,");
  lines.push("translating, adapting, selling or training a model on this content is not permitted");
  lines.push(`without written permission. The terms are at [${SITE}/license/](${SITE}/license/)`);
  lines.push(`and the machine-readable reservation of text and data mining is at [${SITE}/.well-known/tdmrep.json](${SITE}/.well-known/tdmrep.json).`);
  lines.push("");
  lines.push("## Start here");
  lines.push("");
  lines.push(`- [Home](${SITE}/): what the Academy is and how the course is arranged`);
  lines.push(`- [About](${SITE}/about/): what the course is, who makes it, and why it is free`);
  lines.push(`- [Levels](${SITE}/levels/): the five levels, from Foundation to Pathways`);
  lines.push(`- [All the formulas](${SITE}/formulas/): the formulas from the lessons, their units and when to use them`);
  lines.push(`- [Exercises](${SITE}/exercises/): the printable exercise sheets`);
  lines.push("");
  lines.push("## Subjects");
  lines.push("");
  for (const g of bySubject) {
    lines.push(`- [${g.subject.name}](${SITE}/subject/${g.subject.id}/): ${g.subject.blurb ?? ""}`.trim());
  }
  lines.push("");
  lines.push("## The levels, for each subject");
  lines.push("");
  for (const g of bySubject) {
    for (const lg of g.levels) {
      lines.push(
        `- [${g.subject.name} · Level ${lg.level.id} · ${lg.level.name}](${SITE}/subject/${g.subject.id}/level/${lg.level.id}/): ${lg.level.tagline ?? ""}`.trim(),
      );
    }
  }
  lines.push("");
  lines.push("## How a lesson is written");
  lines.push("");
  lines.push("Each lesson opens with a question and answers it, with examples along the way. Then come five");
  lines.push("questions with their answers, a \"What to take away\" summary and, where the lesson uses them,");
  lines.push("a table of formulas. Each page shows the level it belongs to and the date it last changed.");
  lines.push("");
  lines.push(`Every lesson link is in [llms-full.txt](${SITE}/llms-full.txt).`);
  lines.push(`The machine-readable site map is [sitemap.xml](${SITE}/sitemap-index.xml).`);
  lines.push("");
  return lines.join("\n");
}

export async function llmsFull(): Promise<string> {
  const { bySubject } = await catalogue();

  const lines: string[] = [];
  lines.push("# FEFE Academy: every lesson");
  lines.push("");
  lines.push(`> ${SUMMARY}`);
  lines.push("");
  lines.push("Grouped by subject, then level, then unit. The text after the dash is the lesson's own one-line summary.");
  lines.push("");
  lines.push("All rights reserved: free to read, not to copy, republish or train on. See https://fefe.academy/license/");
  lines.push("");

  for (const g of bySubject) {
    lines.push(`## ${g.subject.name}`);
    lines.push("");
    for (const lg of g.levels) {
      lines.push(`### Level ${lg.level.id} · ${lg.level.name}`);
      lines.push("");
      let unit = "";
      for (const t of lg.lessons) {
        if (t.data.unit !== unit) {
          unit = t.data.unit;
          const u = unitsFor(lg.level.id, g.subject.id).find((x) => x.letter === unit);
          lines.push(`Unit ${unit}${u?.title ? ` — ${u.title}` : ""}`);
          lines.push("");
        }
        const cover = t.data.cover ? ` — ${t.data.cover}` : "";
        lines.push(`- [${t.data.title}](${SITE}/topic/${t.id}/)${cover}`);
      }
      lines.push("");
    }
  }
  return lines.join("\n");
}

export const PLAIN = { "content-type": "text/plain; charset=utf-8" };
