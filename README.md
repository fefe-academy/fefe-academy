# FEFE Academy

The website for **Free Education For Everyone**, a five-level course in
physics, chemistry, biology, geology and mathematics, open to anyone.

All 799 lessons are published. The plan the site was built from is
[`PLAN.md`](PLAN.md).

## What is here

| | |
|---|---|
| **The course** | Level 1 to Level 5, five subjects, one page per lesson |
| **A lesson page** | the explanation with its drawings, problems worked out step by step from Level 2 on, a table of formulas where the lesson uses any, five questions with their answers, and a video, an animation or an exercise sheet where there is one |
| **The technology** | Astro, Tailwind, KaTeX and Pagefind, built into a static site on GitHub Pages |
| **The domain** | `fefe.academy` |

## Going live

[`docs/DOMAIN.md`](docs/DOMAIN.md) has the two things you need: the
deploy key to paste into the repository's settings, and the exact DNS
records to replace in Squarespace so `fefe.academy` points here.

## The ground rules

- **The course is described in its own terms.** Five levels, five
  subjects, units and lessons. That is the whole vocabulary.
- **Everything is free and readable by anyone.** No lesson needs an
  account. An optional account keeps progress and quiz results in
  Supabase, and Cloudflare Web Analytics counts visits without cookies.
- **Honest about what exists.** Each lesson page shows only what is
  ready, and the home page says how many lessons have a video.
- **Free to read, not free to take.** All rights reserved. See the
  `LICENSE` file and `/license/` on the site.

## The layout

```
PLAN.md                    the plan
docs/DOMAIN.md             the deploy key and the DNS records
src/                       the Astro project
  data/                    levels, subjects, units, formulas, quizzes, exercises
  content/topics/          one Markdown file per lesson
  content/problems/        worked problems, for the lessons that have them
  components/              the video, formula table, quiz and progress blocks
  layouts/                 the page shell
  pages/                   home, levels, subjects, lessons, search, account
  styles/global.css        the design system, in two themes
public/                    brand, figures, exercise sheets, cheat sheets, the CNAME
scripts/
  check-content.mjs        the content lint, run before every build
  build-cheatsheets.mjs    the formula PDFs, from src/data/formulas.json
  build-exercise-sheets.mjs  the exercise PDFs, from src/data/exercises/
  build-problem-sets.mjs   the problem-set PDFs, one per unit, from src/content/problems/
  build-quizzes.mjs        the unit quizzes, from each lesson's questions
  build-lesson-catalog.mjs the lesson list the accounts use
supabase/                  the database migrations and the seed files
.github/workflows/deploy.yml   builds and deploys to GitHub Pages
```

## Working on it

```bash
npm install         # once
npm run dev         # the site at http://localhost:4321
npm run check       # the content lint
npm run build       # the lint, the build, and the search index
npm run quizzes     # rebuild the quizzes after changing a lesson's questions
npm run cheatsheets # rebuild the formula PDFs after changing a formula
npm run exercises   # rebuild the exercise PDFs after changing a question
npm run problems    # rebuild the problem-set PDFs after changing a problem
npm run catalog     # rebuild the lesson list after changing a title
npm test            # the tests of the progress and badge rules
```

## The course so far

| Subject | Lessons |
|---|---|
| Physics | 221 |
| Chemistry | 179 |
| Biology | 134 |
| Mathematics | 184 |
| Geology | 81 |

Physics lessons 001 to 005 of Level 1 have a video, and the first 22
exercise sheets are in `public/exercises/`. Every unit with problems has a
printable problem set in `public/problem-sets/`.
