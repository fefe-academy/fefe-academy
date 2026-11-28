# FEFE Academy

The website for **Free Education For Everyone** — a five-level course
in physics and chemistry, open to anyone.

**The plan is [`PLAN.md`](PLAN.md).** The structure and the course map
are settled; the content is filling in lesson by lesson.

## What this will be

| | |
|---|---|
| **The course** | Level 1 to Level 5, physics and chemistry, one topic page per lesson |
| **A topic page** | the video, the theory, the formulas, the animations, the problems and their solutions |
| **The technology** | Astro, Tailwind, KaTeX, Pagefind — a static site on GitHub Pages |
| **The domain** | `fefe.academy` |

## Going live

[`docs/DOMAIN.md`](docs/DOMAIN.md) has the two things you need: the
deploy key to paste into the repository's settings, and the exact DNS
records to replace in Squarespace so `fefe.academy` points here.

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
docs/DOMAIN.md             the deploy key and the DNS records
src/                       the Astro project
  data/                    levels, subjects, units
  content/topics/          one Markdown file per topic
  components/              VideoBlock, StatusPill, TopicCard, UnitBlock
  layouts/                 the page shell
  pages/                   home, levels, level, subject, topic, search
  styles/global.css        the design system, in two themes
public/                    brand, favicon, the CNAME
scripts/
  build-topics.mjs         writes the topic files from the roadmap
  check-content.mjs        the content lint, run before every build
.github/workflows/deploy.yml   builds and deploys to GitHub Pages
```

## Working on it

```bash
npm install        # once
npm run dev        # the site at http://localhost:4321
npm run check      # the content lint
npm run build      # the lint, the build, and the search index
npm run topics     # rewrite the topic files from the roadmap
```

## The course so far

- **Level 1 · Physics** — 72 lessons, verified and mapped. Lessons 001
  and 002 are produced.
- **Level 1 · Chemistry**, and Levels 2 to 5 in both subjects — the
  draft map is in [`PLAN.md`](PLAN.md), section 8.
