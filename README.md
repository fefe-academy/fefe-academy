# FEFE Academy

The website for **Free Education For Everyone** — a five-level course
in physics and chemistry, open to anyone.

**The plan is [`PLAN.md`](PLAN.md).** Nothing is built yet; the plan is
the thing to read and argue with first.

## What this will be

| | |
|---|---|
| **The course** | Level 1 to Level 5, physics and chemistry, one topic page per lesson |
| **A topic page** | the video, the theory, the formulas, the animations, the problems and their solutions |
| **The technology** | Astro, Tailwind, KaTeX, Pagefind — a static site on GitHub Pages |
| **The domain** | `fefe.academy` |

## The ground rules

- **No school years, no curriculum, no syllabus, ever.** The site says
  "Level 2". The internal mapping lives in the production repository
  and is not published.
- **Everything is free and readable by anyone.** No accounts, no
  tracking, no third-party scripts except the search.
- **Honest about what exists.** Every topic shows its state.

## The layout

```
PLAN.md                    the plan
src/                       the Astro project (Phase 1)
  data/                    levels, subjects, units
  content/topics/          one Markdown file per topic
  components/              VideoBlock, FormulaTable, Problems…
  pages/                   home, levels, level, subject, topic, search
public/                    brand, fonts, exercise PDFs
.github/workflows/         the Pages deploy
CNAME                      fefe.academy
```

## The course so far

- **Level 1 · Physics** — 72 lessons, verified, mapped and ready.
  Lessons 001 and 002 are produced.
- **Level 1 · Chemistry**, and Levels 2 to 5 in both subjects — to be
  drafted against the syllabus.

The full map is in [`PLAN.md`](PLAN.md), section 8.
