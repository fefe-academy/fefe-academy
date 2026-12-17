# FEFE ACADEMY — the site, and the course map

**Status: live.** The site is at `fefe.academy`: 458 lessons across
five subjects and five levels. The order is **subject → level → lesson**
(see §3 and §13 — changed by the owner on 2026-12-13).
Owner: `fefe-academy` (GitHub user, not an org) · domain `fefe.academy`
Project home: `/home/grf/PycharmProjects/fefe-academy`
Written: 2026-11-26 · last revised 2026-12-17

---

## 0. What this document is

The owner asked for a plan before any code, because the site has to be
clean: five levels, six subjects eventually, and one topic page per
lesson, with a video, the theory, the formulas, the animations and the
problems with their solutions.

This document is that plan. It answers four questions:

1. **What is the structure of the site** (sections 3–7)?
2. **What is in the course, level by level** (section 8)?
3. **In what order is it built** (section 9)?
4. **What do I need from the owner** (section 10)?

Nothing here is decided by me alone where it matters. The four
decisions in section 10 are the ones that change the shape of the
work.

---

## 1. The governing rule: levels, and nothing else

The course is organised as five levels. A learner sees a level, a
subject, a unit and a lesson. That is the whole vocabulary of the site.

**The site describes the course in its own terms: five levels, five
subjects, units and lessons.** That is the entire vocabulary. The site
is a free educational course for anyone who wants to learn, and it says
nothing else about itself.

**The rule is enforced, not just intended.** The content lint rejects
any public title that leaks it, and this repository carries the public
names only.

**Consequence for the content:** a topic's public title says what it
teaches and nothing else. "Newton's Second Law: Force, Mass and
Acceleration" ✓. Anything with a code, a year or a block reference in it
✗.

**One thing this costs us:** the site cannot advertise itself as
covering a particular programme. It advertises "a complete five-level
course in science". That is a better sentence anyway.

---

## 2. The owner's requirements, itemised

Every line of the brief is answered by a specific part of the plan.

| the brief | where it is answered |
|---|---|
| A webpage in the FEFE theme | §7, the design system: the banner's own palette, navy ground, the four letter colours used categorically |
| Explaining all the topics we will make videos about | §8, the course map: 5 levels × 2 subjects, Level 1 physics already verified at 72 lessons |
| Starting where a lot of people start, without telling anybody | §1: Level 1, and nothing but the level names |
| Level 1 physics **and** Level 1 chemistry | §8.1 and §8.2 |
| A roadmap for Level 2 physics and chemistry | §8.3 |
| Level 3 physics and chemistry | §8.4 |
| Level 4 physics and chemistry | §8.5 |
| Level 5 physics and chemistry, which splits into the pathways | §8.6 |
| A GitHub project at github.com/fefe-academy | §9.1: the repo, the Actions workflow, the CNAME |
| GitHub Pages → fefe.academy | §9.1: the workflow, the domain, and the one DNS record the owner has to add |
| Saved in /home/grf/PycharmProjects | §9.1 |
| A plan first, not a messy website | this document, and §9's phases: the skeleton ships with every level and every topic visible before any content is written |
| All levels clearly accessible | §3.3: the level index is on the home page, not buried |
| The video at the beginning of the topic, embedded, or a placeholder | §4.1: the video block is the first thing under the title |
| Theory, formulas, animations | §4.2–§4.4 |
| Problems and solutions | §4.5, collapsible, no JavaScript needed |
| Biology, geology and maths later | §3.4 and §8.7: the data model has a subject axis from day one, so adding a subject is a data change and not a code change |
| Modern, works on a phone and a computer | §7.3: mobile-first, one breakpoint, tested at 360 px and 1440 px |

---

## 3. The information architecture

### 3.1 The shape

```
Physics ──► Level ──► Unit ──► Lesson ──► the video, the theory,
Chemistry     1        A            │       the formulas, the
Mathematics   2        B            │       animations, the
Biology       3        C            │       problems and their solutions
Geology       4                     │
              5 ──► (four paths)
```

Three axes, in this order: **subject → level → unit → topic**.

**This order was changed by the owner on 2026-12-13.** The first
version of this plan put the level first — "I am at level 2, what comes
next". The owner rejected that: a reader arrives wanting a *subject*,
not a level number, and starting from a level forces them to scroll
past four other subjects to find theirs. So the site now opens on the
five subjects, the subject page opens on its five levels, and the
subject-plus-level page lists every lesson for that subject at that
level.

The change is not cosmetic. It is one function, `readingOrder()` in
`src/lib/course.ts`, which is the single source of the reading order
for lesson numbering, previous/next, and every "lesson N of M" on the
site. Changing the order there changes it everywhere, which is why the
order is expressed in exactly one place.

`order` restarts inside each unit from Level 2 on (Unit A is 1–8, Unit B
is 9–16, Unit C is 17–30 in Physics Level 1, but Level 2 onwards each
unit starts again at 1). Anything that walks lessons must therefore
sort on the **tuple** — subject, level, unit, order — and never on
`order` alone: sorting on `order` alone interleaves the units, and the
lesson after "Sound 1" becomes "Light 1" instead of "Sound 2".

### 3.2 The pages

| route | what it is | step |
|---|---|---|
| `/` | **the five subjects** — physics, chemistry, mathematics, biology, geology — with lesson, unit and level counts | 1 |
| `/subject/physics/` | **the levels of that subject**, each a card leading to its lessons | 2 |
| `/subject/physics/level/2/` | **every lesson of that subject at that level**, grouped by unit | 3 |
| `/levels/` | the whole catalogue as a subject × level table: every subject against every level | map |
| `/level/1/` … `/level/5/` | "which subject?" — the subjects that run at this level, each leading to its own lesson list | legacy |
| `/subject/physics/level/5/sciences/` | one subject's Level 5 pathway: the lessons after the core | Level 5 |
| `/path/sciences/` | "which subject?" for a pathway — kept so old links resolve | legacy |
| `/topic/<subject>-<n>-<slug>/` | **the topic page** — see §4 | lesson |
| `/exercises/` | every exercise sheet, by level and subject | reference |
| `/search/` | full-text search across every topic | reference |
| `/about/` | what FEFE is, who makes it, how to support it | reference |

The three steps are the order, and each screen makes exactly one
decision: which subject, then which level, then which lesson.

`/level/N/` and `/subject/<name>/` already existed under the old order
and still resolve — they were rewritten rather than deleted, because a
link somewhere on the internet does not know the order changed. A level
page does not redirect to a subject: a link to `/level/2/` never said
which subject the reader wanted, and guessing would drop a chemistry
reader into the physics lessons.

### 3.3 Navigation: no dead ends

- The **subject switcher** is in the header on every page, always
  visible. Five items, and the current subject is marked. It replaced
  the level switcher on 2026-12-13, with the new order: the header is
  where the reader is, not where the course is.
- **One choice per step, and each choice offered once.** The reader
  chooses a subject on `/`, a level on the subject page, a lesson on
  the level page. Nothing repeats a choice already made: the level page
  carries no level tabs and no row of the other subjects, because the
  header already has the subject and the breadcrumb already has the
  level. Four button rows on a page that needs one list is what the
  owner rejected on 2026-12-13.
- **The breadcrumb is the way up, and it is a trail, not buttons.** Its
  last item is the current page, shown as text rather than a link.
- **Level 5 is the one exception, because it really does split.** After
  the core units the page offers the four pathways — that choice has
  not been made yet, so it is offered there and nowhere else. Each
  pathway opens `/subject/<subject>/level/5/<path>/`: one subject, one
  level, one pathway, then the lessons.
- **Reference pages do not re-offer the menu.** The footer is reference
  links only; it used to repeat the subject switcher and a list of the
  levels at the bottom of every page, which is the same choice a second
  time.
- **Previous and next walk the subject**, not the level or the unit:
  the last lesson of a unit leads into the next unit, and the last
  lesson of a level leads into the next level of the same subject.
  They never jump to another subject.

### 3.3b The level page is a topic page too

The brief asks for a title, a video, the theory, the formulas, the
animations and the problems **at every level as well as at every
topic**. So a level page carries the same blocks, one level up:

- the level's title and a sentence on what a learner can do at that
  level,
- an **intro video** for the level, with the same facade or placeholder
  as a topic (there is no reason to publish a level video before it
  exists — the placeholder states what it will cover),
- the theory of the level as a short **map**: what the units are, what
  order they come in, and what the level assumes you already know,
- the formulas that appear anywhere in the level, collected,
- the animations that recur across the level, collected,
- and then the units and their topics.

The formulas index and the animations index fall out of this for free:
the same blocks, filtered to a level. That is why the formula table is
a data file rather than a paragraph — §4.3.

### 3.4 The subject axis is designed in from the start

`subject` is a field in the data, not a hard-coded branch. On day one
the site ships Physics and Chemistry; when Biology, Geology and Maths
arrive, they are:

1. a new entry in `subjects.json`,
2. a new level entry in `levels.json`,
3. new topic files.

No template, no route, no CSS changes. The home page, the level pages,
the subject pages, the search and the sitemap all pick them up.

---

## 4. The topic page: the anatomy

This is the page the brief describes: *"a title, the video or the
placeholder, the theory formulas and animations if corresponding, and
some problems and solutions too."*

```
┌──────────────────────────────────────────────────────────────┐
│  Level 2 · Chemistry · Unit C · Lesson 14        [available] │
│  Chemical Equations and How to Balance Them                  │
├──────────────────────────────────────────────────────────────┤
│  ┌────────────────────────────────────────────────────────┐  │
│  │              ▶   THE VIDEO (or the placeholder)       │  │
│  └────────────────────────────────────────────────────────┘  │
│  caption: One YouTube embed, or a designed card with the    │
│  topic's title, its unit and its state.                     │
├──────────────────────────────────────────────────────────────┤
│  THE THEORY      long-form Markdown, KaTeX formulas inline  │
│  ────────────    figures, callouts, worked examples         │
├──────────────────────────────────────────────────────────────┤
│  THE FORMULAS    symbol | what it means | units | when to use │
├──────────────────────────────────────────────────────────────┤
│  THE ANIMATIONS  embedded interactive or looping visuals     │
├──────────────────────────────────────────────────────────────┤
│  PROBLEMS        4 numbered problems, each with a collapsible │
│                  solution and a worked final answer          │
├──────────────────────────────────────────────────────────────┤
│  ← Lesson 13     prerequisite · length · transcript · PDF    │
└──────────────────────────────────────────────────────────────┘
```

### 4.1 The video block: first, always

- **Published episode** → a `lite-youtube` facade: the FEFE thumbnail
  with a play button, and the YouTube iframe loads only when the
  visitor clicks. No YouTube cookies, no YouTube JavaScript on page
  load, and the page stays fast on a phone.
- **Not published yet** → a **designed placeholder**, not an empty
  grey box: the topic's title, the unit, a line of what the lesson
  will cover, and a small "in production" state. The placeholder is
  the same shape as the real embed, so the page never jumps when a
  lesson goes live.

The state is one field in the topic's front matter: `video: none` or
`video: <youtube id>`. Nothing else changes when a video is published.

### 4.2 The theory

Markdown, written once, rendered at build time. Not a CMS, not a
database — the content lives in the repository as files next to the
code, versioned with it, and reviewed in a pull request.

Inline formulas are KaTeX (`$F = ma$`). Figures are SVG in the
repository. Callouts (the "Common mistake" box, the "In the real
world" box) are a custom Markdown component.

### 4.3 The formulas

A small structured table, not a paragraph: **symbol | what it means |
units | when you use it**. This is the part a learner comes back to
before an exercise, so it gets its own block and its own anchor.

The formula table is a separate data file per topic (`formulas.yaml`),
so it can also be collected into a single "all the formulas in the
course" page later — a page I expect to be genuinely popular and
which costs almost nothing once the data is structured this way.

### 4.4 The animations

Where a topic has one, it is embedded in the page: an SVG with a
script, a looping animation, or a small interactive. If the animation
only exists as a video episode, the page links to that lesson instead
and says so. The brief says "if corresponding", and the rule is:
**never show an animation placeholder where nothing was ever
produced** — either the animation is there, or the block is not.

### 4.5 The problems and their solutions

Every topic carries 3–6 problems. Each is a `<details>` element: the
question is visible, the solution expands. This means:

- it works with JavaScript disabled,
- it works on a phone,
- it is indexable by the search,
- the whole page stays short.

The solutions are worked, not just final answers: the substitution, the
units, the sanity check at the end ("the value is about 2 m, which is
about the height of the table").

The exercise **PDF** that already exists in the production repository
is linked from the page and can also be hosted in the site repository
as a downloadable file.

### 4.6 Status

Four states, shown as a small pill: `available`, `in production`,
`scripted`, `planned`. The site is honest about what exists, which is
also the only way to ship 400+ topic pages without them looking broken.

---

## 5. The content model

Everything the site renders comes from two sources: **topic files**
(one Markdown file per topic, with front matter) and **the maps**
(`levels`, `subjects`, `units`).

```
fefe-academy/
├── PLAN.md                     ← this document
├── README.md
├── CNAME                       ← "fefe.academy"
├── package.json
├── astro.config.mjs
├── .github/workflows/deploy.yml
├── src/
│   ├── content.config.ts       ← the content collections
│   ├── data/
│   │   ├── levels.json         ← 5 levels: name, order, blurb
│   │   ├── subjects.json       ← physics, chemistry, (biology, geology, maths)
│   │   └── units.json          ← unit id, title, level, subject, order
│   ├── content/
│   │   └── topics/
│   │       ├── physics-1-001-what-is-physics.md
│   │       ├── physics-1-002-how-scientists-think.md
│   │       └── …
│   ├── components/             ← VideoBlock, FormulaTable, Problems,
│   │                              Animation, UnitList, LevelSwitcher…
│   ├── layouts/
│   └── pages/
│       ├── index.astro              ← step 1: the five subjects
│       ├── levels.astro             ← the subject × level map
│       ├── level/[level].astro      ← "which subject?" at this level
│       ├── subject/[subject]/index.astro        ← step 2: the levels
│       ├── subject/[subject]/level/[level].astro ← step 3: the lessons
│       ├── path/[path].astro
│       ├── topic/[...slug].astro
│       └── search.astro
├── public/
│   ├── brand/                  ← the banner, the logo, the favicon
│   ├── exercises/              ← the PDF sheets
│   └── fonts/
└── scripts/
    └── check-content.mjs       ← a build-time lint: every topic in a
                                  unit exists, no duplicate ids, every
                                  video id is 11 characters, every
                                  problem has a solution
```

**Front matter of a topic file:**

```yaml
---
title: How Scientists Think: Observations, Questions and Experiments
level: 1
subject: physics
unit: A
order: 2
status: available          # available | in-production | scripted | planned
video: 6Xm7vQe0mA          # or null
duration: "3:48"
prerequisites: [physics-1-001]
formulas: formulas.yaml
transcript: captions.vtt
---
```

**The build-time lint is the anti-messiness guarantee.** It fails the
build if a unit references a topic that does not exist, if two topics
share an id, if a video id is malformed, if a problem has no solution,
or if a level has no subject. With 400+ topic pages coming, this is
what keeps the site from rotting.

---

## 6. The stack, and why

**Astro 7 + Tailwind CSS 4 + KaTeX + Pagefind**, deployed to GitHub
Pages by a GitHub Actions workflow.

| choice | why |
|---|---|
| **Astro** | Static output: the whole site is HTML and CSS, so it is fast on a phone and free to host. Content collections give the Markdown-plus-front-matter model above with no CMS and no database. Interactive parts are islands, so the only JavaScript on a topic page is the search box and the video facade. |
| **Tailwind** | The design system lives in one config file with the FEFE palette as tokens. A new page is consistent by default instead of by discipline. |
| **KaTeX** | Formulas are the product here. KaTeX renders them at build time to HTML and CSS — no client-side maths library, no flash of unstyled formula, and the formulas are in the page source for the search index. |
| **Pagefind** | A static search index built after the site, so search works with no server and no third-party script. It indexes the rendered HTML, so it searches the formulas' rendered text too. |
| **lite-youtube** | The video facade. The thumbnail and a play button; the YouTube iframe only on click. |

**Why not the alternatives**

- **Jekyll** — native to Pages, but it is the least pleasant authoring
  experience of the four and its component model is dated.
- **Next.js** — needs a server for the good parts; the static export
  is workable but adds a build layer that earns nothing here.
- **Plain Vite + React** — perfectly good, but then the content is a
  data file the renderer walks, and every topic page becomes a code
  path. With 400+ topics, Markdown files are much easier to write,
  review and diff.

**One constraint to decide early:** GitHub Pages only serves **public**
repositories on the free plan. `fefe-academy` is currently private. So
either the repository becomes public (the course site is public anyway,
and the content is the point) or the site lives in a second, public
repository. See §10.

---

## 7. The design system

### 7.1 The palette, in two themes

Taken from the channel's own banner, not invented. Every colour is a
**token with a dark value and a light value**, so the two themes are
one design rather than two. Dark is the default.

| role | dark | light |
|---|---|---|
| the ground | `#011E63` navy | `#F7F8FC` paper |
| the raised surface | `#16235A` | `#FFFFFF` |
| the card surface | `#0B1020` | `#FFFFFF` |
| F — blue | `#009AFE` | `#0066C4` |
| E — green | `#30F974` | `#0B7A3E` |
| F — yellow | `#FEC402` | `#8A6100` |
| E — pink | `#FB37A5` | `#B01C72` |
| wave blue | `#0184FE` | `#0052B0` |
| body text | `#FFFFFF` | `#101828` |
| muted text | `#7FD4F5` | `#4A5568` |
| the border | `#2A3A7A` | `#D7DEEC` |

**The light theme is not the dark theme with the brightness turned
up.** The four accent colours are lighter and more saturated on navy
than they can be on white — the yellow and the green in particular
lose their contrast the moment the ground changes — so each one has
its own darker value for the light theme. The blue, the green, the
yellow and the pink keep their meaning across both themes, which is
the whole point of using them categorically.

The toggle is a single button in the header, it stores the choice in
`localStorage`, and the site's own CSS honours the stored choice
before the page paints, so there is no flash of the wrong theme on
load. Without JavaScript the dark theme renders, which is the default
and is the channel.

The four letter colours are used **categorically**, exactly as in the
videos: one colour per concept, the same colour for the same concept
across the whole site. Blue is the thing being explained, green is the
correct or positive state, yellow is the variable or the question, pink
is the surprising or counterintuitive part.

### 7.2 The levels

Five levels, four accent colours. The levels are numbered and named,
and the number does the work — the colour is a secondary cue:

| level | name | accent |
|---|---|---|
| 1 | Foundation | blue `#009AFE` |
| 2 | Core | green `#30F974` |
| 3 | Advanced | yellow `#FEC402` |
| 4 | Specialised | pink `#FB37A5` |
| 5 | Pathways | blue on a navy tile, with the four pathways in the four colours |

### 7.3 Mobile and desktop

Mobile-first, one breakpoint at 768 px, because the only layouts that
matter are the list and the topic page.

- The header is a single row: the wordmark, the subject switcher as a
  horizontal scroller, and a search icon.
- On a phone the subject switcher scrolls sideways rather than
  collapsing into a hamburger: the subject is the primary navigation and
  must never be two taps away.
- Topic cards are a single column; the video is always full width and
  16:9.
- The formula table becomes a stacked list on a phone, one row per
  symbol.
- Every tap target is at least 44 px.
- Type scales with `clamp()`, so the same layout works from 360 px to
  2560 px without a media query for each size.

### 7.4 Accessibility

- Contrast: every text colour is checked against its background at
  4.5:1 or better, **in both themes**. The pink on navy and the yellow
  on white are the two to watch — the light theme uses the darker
  values above precisely for that reason.
- The theme toggle carries a label and announces the state, and it
  respects `prefers-color-scheme` until the visitor chooses.
- Focus is visible on every interactive element; the play button is a
  real `<button>`.
- The video facade is a labelled button; the YouTube iframe is
  `title`d.
- `<details>` for the solutions, so they work with a keyboard and with
  a screen reader.
- Semantic headings, one `h1` per page, landmarks.
- A skip link to the content.

### 7.5 The components

`VideoBlock` · `FormulaTable` · `ProblemList` (collapsible solutions) ·
`Animation` · `TopicCard` · `UnitList` · `LevelSwitcher` ·
`SubjectTabs` · `StatusPill` · `Callout` · `Breadcrumbs` · `PrevNext` ·
`SearchBox` · `Footer` with the channel links.

---

## 8. The course map

### 8.1 Level 1 · Physics — **verified, 72 lessons**

This already exists and is checked: `14_DOCUMENTATION/PHYSICS_COURSE_ROADMAP.md`,
cross-checked against `course-map.md` on 2026-11-22 — 72 headings, 001
to 072, no gaps, no duplicates.

| unit | title | lessons |
|---|---|---|
| A | Scientific Thinking and Measurement | 001–008 |
| B | Motion | 009–016 |
| C | Forces and Interactions | 017–030 |
| D | Gravity | 031–036 |
| E | Energy | 037–045 |
| F | Heat and Temperature | 046–051 |
| G | Electricity | 052–062 |
| H | Magnetism and Electromagnetism | 063–068 |
| I | Physical Changes and Materials | 069–072 |

Lessons 001 and 002 are produced; 001 and 002 are the two masters in
this repository.

**Two gaps the roadmap itself records**, to be decided by the owner:
no lesson covers energy in an electromagnetic or chemical form until
045, and Unit I is only four lessons and sits far from where its
content belongs. Both are roadmap edits, not site work.

### 8.2 Level 1 · Chemistry — **written, 28 lessons**

The unit structure below is the one the site now uses. The lesson counts
grew as the teaching was written, and the unit titles were changed to
say what each unit actually holds rather than what it was planned to
hold.

| unit | title | lessons |
|---|---|---|
| A | What Matter Is Made Of: The Atom and the Elements | 3 |
| B | The Periodic Table: Reading the Patterns | 2 |
| C | How Atoms Bond: Ionic, Covalent and Metallic | 5 |
| D | Chemical Formulas, Equations and the Mole | 4 |
| E | Chemical Reactions and Their Energy | 3 |
| F | Reaction Rates and Chemical Equilibrium | 2 |
| G | Acids, Bases and Salts | 4 |
| H | Bond Strength, States of Matter and Daily Life | 3 |
| I | Laboratory Techniques and Safety | 2 |

**Every lesson in all nine units carries real teaching prose**, written
from published sources: Wikipedia's articles on the periodic table,
chemical bonding, reaction kinetics, acids and bases, salts and
laboratory safety, plus Pauling's 1932 electronegativity scale and
Berthollet's 1803 salt-lake observation.

### 8.3 Level 2 — physics **written, 11 lessons**; chemistry **written, 4 lessons**

The unit structure below is the one the site now uses. The lesson counts
are what the teaching actually holds.

| Physics | lessons | Chemistry | lessons |
|---|---|---|---|
| A · Sound: Waves You Can Hear | 3 | A · The Atomic Model and the Periodic Table | 3 |
| B · Light and the Electromagnetic Spectrum | 2 | B · Chemical Bonds and the Formulae That Follow | 3 |
| C · The Nucleus and Nuclear Energy | 3 | C · The Mole: Counting Atoms and Calculating With Masses | 4 |
| D · Forces, Motion and Energy: A Second Look | 3 | D · Gases: The Kinetic Model, Pressure and Volume | 3 |
| | | E · Reactions, Their Energy, and Their Speed | 4 |
| | | F · Acids, Bases and Salts in More Detail | 4 |
| | | G · Carbon Chemistry: Hydrocarbons and Materials | 3 |

**The four physics units are written**, each lesson with real teaching
prose from published sources: Wikipedia's articles on sound, the wave
equation, decibels and hearing, the electromagnetic spectrum, reflection
and refraction, radioactive decay, nuclear fission, nuclear fusion,
Newton's laws, momentum, work and kinetic energy.

**And the physics units are deliberately a second look rather than a
repeat.** Level 1 introduced Newton's laws and energy; Level 2 revisits
them to ask what they assume and where they stop working, and it adds
the reason momentum is conserved — that the laws of physics do not
depend on where you do the experiment.

**The chemistry side has started too.** Unit C, the mole, is written —
including what changed in the 2019 SI revision, which turned the Avogadro
constant from a measurement into an exact defining constant. Unit D, the
gases, is written: the kinetic model, the mole's place in the gas law,
and the three gas laws with the history of how they were found.

**The level names are public and English: Foundation, Core, Advanced,
Specialised, Pathways.** They are the names the course uses everywhere,
on the pages and in the data.

### 8.4 Level 3 — to be drafted

| Physics | lessons | Chemistry | lessons |
|---|---|---|---|
| Waves and sound in depth | 3 | The atomic model and the periodic trends | 3 |
| Optics: lenses, mirrors and the formation of images | 3 | Chemical bonding and the mole in stoichiometry | 4 |
| Relativity of time, mass and energy | 2 | Reaction kinetics and chemical equilibrium | 3 |
| The atomic nucleus: radioactivity, fission and fusion | 3 | Acids, bases and pH | 3 |
| | | Organic chemistry and materials | 4 |

### 8.5 Level 4 — to be drafted

| Physics | lessons | Chemistry | lessons |
|---|---|---|---|
| Mechanics: kinematics and dynamics | 5 | The quantum model and the periodic trends | 4 |
| Universal gravitation and the motion of the sky | 3 | Chemical bond, the mole and stoichiometry | 4 |
| Work, energy, momentum and collisions | 5 | Reaction rates and equilibrium | 3 |
| Fluids and the kinetic theory of gases | 3 | Acid–base equilibrium, weak acids and buffers | 3 |
| Thermodynamics | 3 | Electrochemistry: redox, batteries and electrolysis | 4 |
| Waves, sound and light | 4 | Organic chemistry: functional groups and isomerism | 5 |
| Atomic physics, relativity and the nucleus | 4 | | |

### 8.6 Level 5 — the level that splits

The owner is right that this year is already divided. It becomes
**paths**: the common core is shared by everybody, and each direction
adds its own topics.

**The common core**

| Physics | Chemistry |
|---|---|
| Mechanics and gravitation | The atomic model, bonding and the periodic trends |
| Fluid mechanics and thermodynamics | Stoichiometry and the mole |
| Waves, sound and light | Kinetics and equilibrium; acid–base equilibria |
| Relativity and nuclear physics | Redox and electrochemistry; organic chemistry |

**The four paths** (each with its own extra topics, ~6–10 lessons)

| path | adds |
|---|---|
| **Sciences** | General physics II: the electromagnetic spectrum in depth, quantum physics, nuclear models; General chemistry II: coordination chemistry, the chemistry of the environment, instrumental techniques |
| **Technology** | Applied mechanics, solids and fluids, thermal engineering, electronics; applied chemistry: materials, polymers, chemical engineering |
| **Economics** | The chemistry of plastics and polymers, the chemistry of food and medicine, the chemistry of the environment; the physics of energy and its uses |
| **Humanities** | The history of physics and of chemistry, the big questions; the physics and chemistry of the environment, sustainability and energy |

**A note on the site:** the paths are shown as four tiles on Level 5,
and a visitor can take the common core plus one path. A topic belongs
to one path or to the core, and the topic page says which — so the
level page reads as a menu, not a list.

### 8.7 The subjects still to come

| subject | where it starts | notes |
|---|---|---|
| **Biology** | Level 1, alongside physics and chemistry | the natural companion; cells, genetics, ecosystems |
| **Geology** | Level 2, where Earth sciences appear | rocks, plate tectonics, the interior of the Earth, geological time |
| **Mathematics** | cross-cutting, from Level 1 | the tool the physics and chemistry lessons assume: algebra, trigonometry, functions, calculus; the site can cross-link "the maths you need for this topic" |

For mathematics the right model is **not** another subject column but a
tag: a topic can list the maths it uses, and the maths pages are
reached from there. That is how learners actually use it.

---

## 9. The phases

Each phase ends with something you can open and look at.

### Phase 0 — the plan *(this document)*
**Output:** this plan, the decisions in §10, and the course map drafted.
**Time:** now.

### Phase 1 — the skeleton, with everything visible — **DONE 2026-11-27**
**Output:** the repository, the Astro project, the design system, the
home page, the level pages, the subject pages, the topic page
template, and **every level and unit listed with its topics and their
status** — the content is the roadmap, and most of it is placeholders.
**Why first:** the whole point is to avoid a messy site. This phase
builds the shape and proves the navigation before a single paragraph
of theory is written. When the content arrives later, it drops into a
structure that already works.
**Time:** 2–3 days.

**What was built:** 87 pages, 5.3 MB, building in about three seconds.
The five levels and the five subjects are on the home page; Level 1
physics carries all 72 verified lessons as real topic pages, and the
two produced lessons carry their theory, their formulas and their
problems. Both themes work and the toggle remembers the choice. The
content lint runs before every build and fails it on a duplicate id, a
missing unit, a malformed video id or a question without a solution.
The search index is built with the site, so the search works with no
server and no third-party script.

### Phase 2 — the content model and the real Level 1 physics — **DONE 2026-11-29**
**Output:** the 72 Level 1 physics topics as real files, with the two
produced episodes carrying their video embeds and their captions, the
others as placeholders.

**What was built:** all 72 topic files exist, with their level, subject,
unit, order and status. The two produced episodes carry their theory,
their formulas, their animations, their problems and their exercise
sheets.

### Phase 3 — the teaching layer — **DONE 2026-11-29**
**Output:** the theory pages with formulas and animations, the problems
with their solutions, the search, the formulas index, the exercise
PDFs.

**What was built:** the formulas are structured data — symbol, what it
means, the units, when to reach for it — so the same table collects into
a topic page, a level page and the all-the-formulas index. Two
animations are real, inlined SVG that take the page's colours. The
problems live in their own collection so the blocks sit in the order
the course sets out. The search index, the formulas index, the sitemap
and the exercise sheets for Episodes 001 and 002 are all in place.

**And the teaching itself:** the production repository still carries the
narration for all twenty-four of the first episodes, and each one maps
onto a course topic by title. Those lessons are now written out for the
page — the spoken rhythm dropped, the worked examples and the reasoning
kept.

Past episode 024 there is no narration to adapt, so those lessons are
written from published sources instead: the three laws of motion from
Wikipedia's article on Newton's laws, the gravity unit from the articles
on gravity and on Kepler's laws, the energy unit from the articles on
energy, work, power and conservation, and the heat unit from the articles
on heat, temperature, heat transfer and thermal expansion.

**All seventy-two topics carry real teaching.** The last three units —
electricity, magnetism, and materials — were written from the same
published sources: the articles on electricity, on current and Ohm's
law, on series and parallel circuits, on magnetism, on electromagnetism,
and on physical and chemical change.

The course now has eighty-six formulas, twenty-two exercise sheets, two
animations, and the whole of Level 1 physics from "what is physics" to
"experiments: seeing physics happen".

**Level 1 chemistry is complete too**, with all nine units written:
the atom and the elements, the periodic table, the three kinds of
bonding and molecular shapes, formulas, equations and the mole, chemical
reactions and their energy, rates and equilibrium, acids, bases and
salts, bond strength and the states of matter, and laboratory technique
and safety.

**A hundred of the site's lessons now carry real teaching**, and the
course has a hundred and five formulas.

### Phase 4 — the rest of the course map
**Output:** Levels 2–5 physics and chemistry as verified maps, with the
sources recorded in the producers' own files.
**Time:** 3–4 days.

### Phase 5 — the domain — **DONE 2026-11-29**
**Output:** the GitHub Actions workflow, the CNAME, the DNS records,
`fefe.academy` serving the site over HTTPS.

**The owner changed the DNS in the Squarespace panel on 2026-11-29:**
four A records at the apex pointing at the GitHub Pages servers, a
CNAME for `www` pointing at `fefe-academy.github.io`, the four
Squarespace A records and the Squarespace `www` CNAME removed, and the
SPF, DMARC and DKIM records left alone. The nameservers did not change,
so Squarespace still hosts the DNS.

**GitHub issued the Let's Encrypt certificate for `fefe.academy` and
`www.fefe.academy` within the hour, and HTTPS enforcement is on.** The
site answers `https://fefe.academy/` with the real home page, and
`www.fefe.academy` redirects to the apex.

**The concrete steps are in `docs/DOMAIN.md`:** the deploy key to add
to the repository, the exact records to add in Squarespace and the
Squarespace records to delete, and the settings that have to be touched
on both sides.

### Phase 6 — the continuing pipeline
**Output:** a documented way to publish a lesson: write the topic file,
add the video id, push, and the site updates itself.
**Time:** half a day.

---

## 10. The decisions, taken

**All four are settled.** 2026-11-27.

| the question | the decision |
|---|---|
| The repository is private, and GitHub Pages only serves public repositories on the free plan | **Make `fefe-academy` public.** The course is the point of it, and everything in it is meant to be free. |
| The language of the site | **English throughout**, matching the videos. The levels are named in English: Foundation, Core, Advanced, Specialised, Pathways. |
| How many themes | **Both, light and dark, done properly. Dark is the default.** The dark theme is the channel's own navy; the light theme is the same system with a paper ground, and the two share one set of tokens so neither is a second design. |
| The 24 older episodes | **They do not go on the site.** They are a different production line, and listing them only confuses the course. The master files stay on disk in the production repository, untouched and unpublished, exactly as they are. |

The light theme changes the design work, so §7 carries the revision:
the palette becomes a set of tokens with a dark and a light value for
each one, and every colour pair is checked for contrast in both.

## 11. What could go wrong, and what I would do

| risk | what I would do |
|---|---|
| The site is built before the content exists, and looks empty | Phase 1 ships the whole navigation with roadmap-level content, so it looks complete from day one and fills in |
| 400+ topic pages, most of them placeholders, look like a dead site | The status pill is honest, and each placeholder says what the lesson will cover, so a roadmap reads as a promise rather than a gap |
| Something about where the material comes from leaks into the public wording | The content lint checks every public title, and this repository carries the public names only |the school-year strings |
| YouTube slows the site down | The facade loads nothing until clicked; the site itself has no third-party JavaScript except the search |
| The search is useless with mostly placeholder pages | Search only indexes topics with real content, and says so |
| The owner reviews a big website at once | Every phase ends with a small, openable thing, and the phases are ordered so that the shape is settled before the volume |

---

## 12. What is not in this plan

- **Publishing the videos.** Nothing is published to YouTube without
  explicit permission, and the site only embeds what is already
  public.
- **The 24 older episodes.** They are not listed on the site. Their
  master files stay on disk in the production repository, untouched.
- **The exercises as a full learning platform.** The site hosts the
  problems and their solutions; it is not a course-management system.
- **Accounts, logins, progress tracking — for now.** Everything is
  readable by anyone, with no data collected. Sign-in with saved
  progress and experience points is the next phase and starts only when
  the owner says the subject-first layout is right: the database schema,
  the row-level security and the browser client are built and on the
  `accounts-wip` branch, and nothing is switched on in the interface.
  See §13.
- **Translations.** English, one language, for now.

---

## 13. The order changed on 2026-12-13: subject first

The owner's words: *"I need the topics to be organized by subject, not
by level. The main page must have the options to go to physics,
chemistry, maths, biology or geology, and inside that the student can
pick up the level and inside the level it should list all the lessons.
That is the three order we need."*

So the site is three steps deep, and each step is one decision:

1. **`/`** — the five subjects. Physics, Chemistry, Mathematics, Biology,
   Geology. Not a level anywhere on the page.
2. **`/subject/<subject>/`** — that subject's five levels, as cards.
3. **`/subject/<subject>/level/<n>/`** — every lesson of that subject at
   that level, grouped by unit, in reading order.

### What changed in the code

| file | change |
|---|---|
| `src/lib/course.ts` | `readingOrder()` sorts subject → level → unit → order (was level → subject → unit → order). It is the only place the order is expressed, so every lesson number, every previous/next and every count moved with it. |
| `src/layouts/Base.astro` | the header shows the **subjects** (`SubjectNav`), not the levels; the prop is `currentSubject`, not `currentLevel`. |
| `src/pages/index.astro` | the home page is the five subjects with counts, not the five levels. |
| `src/pages/subject/[subject]/index.astro` | the subject hub: the five level cards. Replaces `subject/[subject].astro`, which listed all 5 levels of that subject in one long page. |
| `src/pages/subject/[subject]/level/[level].astro` | the lesson list for one subject at one level, grouped by unit. This page did not exist before. |
| `src/pages/topic/[...id].astro` | the breadcrumb is Home → Subject → Level → Unit; the "lesson N of M" counts inside the level; the sidebar link goes to the subject's level page. |
| `src/pages/level/[level].astro` | kept as "which subject?" rather than deleted, so old links resolve. |
| `src/pages/levels.astro` | the whole catalogue as a subject × level table. |
| `src/pages/path/[path].astro` | fixed a bug found during this change: units were keyed by letter alone, so every subject's Unit A shared one bucket and the page rendered 249 duplicate lesson links. The key is now `subject-letter`. |

### A bug the re-order exposed

From Level 2 on, the `order` field restarts inside every unit. The old
previous/next code sorted a level's lessons on `order`, which
interleaved the units — the lesson after "Sound 1" was "Light 1", not
"Sound 2". Previous and next now walk the subject chain built by
`readingOrder()`, so the end of a unit leads into the next unit and the
end of a level leads into the next level of the same subject.

### Old URLs still work

`/level/1/` … `/level/5/` and `/levels/` still exist. A level page does
not redirect, because a link to `/level/2/` never said which subject the
reader wanted and guessing would send a chemistry reader to the physics
lessons. It shows the five subjects instead.

### One choice per step (owner, 2026-12-13, same day)

After the re-order the owner asked for a second pass: *"it is important
not to put all the header buttons again and also not to put again all
the subject buttons there. The student has already selected the subject
and the level, he just need to choose the lesson."*

What that removed:

- the **level tabs** at the top of a subject's level page;
- the **row of the other subjects** under them on the same page;
- the **bottom "All of Physics levels"** link;
- the **"All of Physics · Level 1"** button in the topic sidebar (the
  breadcrumb already carries it);
- the **hero buttons** on the home page ("Start with Physics", "Choose
  a subject") — the five subject tiles are that choice;
- the **subject pill row** on `/formulas/` (it repeated the header);
- the **footer's Subjects and Levels columns** — every page ended with a
  second copy of the course menu;
- the **pathway switcher** on the old `/path/<path>/` pages.

What it added, because the choice had genuinely not been made: on a
Level 5 subject page, after the core units, the **four pathway tiles**
and a page per pathway, `/subject/<subject>/level/5/<path>/`. Level 5
is the only level that splits, so it is the only page that offers a
second choice. The old `/path/<path>/` URLs became "which subject?"
choosers, like `/level/N/`.

The breadcrumb's last item is the current page and is rendered as text,
not a link to itself.

### The next phase: accounts, progress, XP

**The plan for it is §14.** Not switched on. Built and tested already:

- Supabase project, PostgreSQL 17, three tables (`profiles`,
  `xp_events`, `lesson_progress`) with row-level security on each, four
  policies, two functions and one trigger.
- The privilege model was tested with eight attacks (write own XP, forge
  an XP event, write own streak, forge progress, delete own profile,
  delete progress, insert a profile, update someone else's) and all eight
  are refused. The load-bearing part: Supabase grants `ALL` on new
  public tables to `authenticated` by default, so the migration revokes
  the broad grants **before** granting only the columns a learner is
  allowed to change.
- The browser client (`src/lib/supabase.js`), the account menu, the
  "Mark this lesson done" button, the `/account/` page and the migration
  SQL are committed on the `accounts-wip` branch, not on `main`. Nothing
  in the shipped site imports them: a visitor sees no sign of accounts.

It starts when the owner approves the new layout. The first step then is
to carry the files of `accounts-wip` across by hand — the branch predates
the subject-first re-order, so it is read from, not merged — and test the
sign-up flow in a browser end to end; the schema and the row-level
security are already applied to the live Supabase project. The full plan,
the free-tier limits it is designed around and the order of work are in
§14.


---

## 14. The account layer: sign in, progress, XP, badges — the plan

*Written 2026-12-17. This section is the plan the owner asked for before any
account UI goes on the live site.*

**Status: shipped, 2026-12-17.** All of §14 is live on `fefe.academy`:
the account page, the lesson-end control, the header chip, the badge
schema (`supabase/migrations/0002_badges.sql`), and the two operations
scripts in `ops/` on systemd user timers. Verified end to end in a
browser against the live site — sign up, mark a lesson done, the badge,
the dashboard, sign out and back in.

### 14.1 What the visitor gets, and what stays open

**The course stays free and open without an account.** Every lesson, every
formula, every exercise sheet, the search and the whole course map are
readable with no sign-in. Nothing is gated, hidden, blurred or counted. A
visitor who never makes an account loses nothing the course already gives.

**An account adds the learner's own layer on top:**

| what it is | what it does |
|---|---|
| progress | every lesson you finish is remembered on every device you sign in from |
| experience | each finished lesson pays experience points; your level follows from the total |
| badges | one badge per real achievement — a whole unit, a whole level, a streak, a first lesson |
| streak | the count of days in a row you finished at least one lesson |
| the dashboard | one page that shows all of the above and the lessons you have finished |

**The account page is called "Your progress".** The sign-in control sits in
the header beside the theme button, as it did in the parked branch. It is
the only new button the site gains; the header's subject switcher stays
exactly as it is.

### 14.2 The free-tier facts that shape the design

The whole design is drawn around the Supabase Free plan, which is what the
project is on. The numbers below are from Supabase's own docs (read
2026-12-17); they are limits to design inside, not limits to test.

| limit | value | what it means for us |
|---|---|---|
| database size | 500 MB per project | one finished lesson is one row, ~100 bytes with its index. A learner who finishes all 458 lessons is ~46 KB — about 11,000 such learners fit in the 500 MB. The database is 11 MB today. |
| API requests | unlimited | reading a profile and writing progress costs nothing against the plan. |
| bandwidth (egress) | 5 GB / month | a profile read is under a kilobyte; the site's pages are served by GitHub Pages, not Supabase, so only the account calls count against this. |
| monthly active users | 50,000 | far more than the course will see. |
| file storage | 1 GB | unused; we store no files. |
| project pausing | a Free project with too little database activity for a week is paused | **the one real operational risk.** Supabase's own rule of thumb is that a few user requests a day over the week keep it awake; a project with no users at all for a week pauses and must be resumed from the dashboard (data is kept, resumable for a year). **Mitigation:** a scheduled task hits one harmless read each day (a `HEAD`/count on `profiles`), and the owner gets the warning email a week before any pause. |
| backups | none on Free | the schema is already in the repo as a migration; before any real number of learners, add a free daily `db dump` to a private store (see 14.8). |
| built-in email | **2 messages per hour, and only to the project's team addresses** | **the second real constraint.** Nobody outside the team can receive a confirmation email from the built-in provider, at any volume. So either (a) **turn confirmation off** — sign-up returns a session at once, no email is sent at all — or (b) plug in a custom SMTP provider (free tier: Resend 3,000/month, 100/day). |

**The consequence for the sign-up design is the important part.** Because
the built-in email provider cannot reach a stranger, the default is
**email + password with confirmation off**: `signUp()` returns a session in
the same call, the learner is signed in immediately, and no email quota is
used. That is the only flow that works for arbitrary addresses on the
built-in provider. When the owner wants confirmation ("click the link to
prove it is really you"), the path is a Resend account, its SMTP
credentials in the Supabase dashboard — free, 100 emails a day — and then
turn confirmation on. The code does not change; `signUp()` already checks
`res.data.session` and shows the "check your email" message when there is
no session.

**Rate limits that matter:** `/auth/v1/signup` and the sign-in endpoint
allow 30 requests per 5 minutes per IP address. That is generous for one
person and a hard wall for a bot; no extra work is needed at our size.

**No anonymous sign-ins.** They create `auth.users` rows that pile up and
must be cleaned by hand, and the site does not need them: a visitor with no
account simply reads, tracked in nothing.

### 14.3 What is already built and waiting

On the `accounts-wip` branch, unmerged:

- the Supabase schema, applied to project `jgxpqudfgbjetmcywebu` and live
  on the database already: `profiles`, `lesson_progress`, `xp_events`, row
  level security on all three, `complete_lesson()`, and the
  `on_auth_user_created` trigger that creates a profile at sign-up;
- the browser client `src/lib/supabase.js` (publishable key only), the
  header `AccountMenu`, the lesson-end `LessonProgress` button and the
  `/account/` page.

**The merge is the first step, not the work**: `accounts-wip` was cut
before the subject-first re-order, so merging it would put back the old
level-first navigation. The branch is a source to read from, not a branch to
merge as is. Every surface it touches (Base.astro header and footer, the
topic page's breadcrumb and sidebar) has changed since, so the account files
are carried across by hand into the current tree, one at a time, each
re-checked against the live navigation. The migration file comes across
unchanged.

### 14.4 The database change this phase needs

The parked schema gives XP and a streak *column*, but nothing yet awards a
badge, and nothing yet makes a badge mean something beyond "you have the
number". New migration `0002_badges.sql`:

- **`badges`** — the catalogue, written by us: `id` (text, e.g.
  `first-lesson`), `name`, `description`, `xp_bonus` (default 0).
- **`user_badges`** — one row per learner per badge: `user_id`, `badge_id`,
  `earned_at`; primary key `(user_id, badge_id)`. A badge is earned once.
- **The awards are computed by the server**, inside `complete_lesson()`,
  from the learner's own rows: the first lesson; the first lesson in a
  level; a whole unit (every lesson of the unit has a `lesson_progress`
  row); a whole level; a 7-day streak; a 30-day streak. The fewer tables
  the browser can write, the fewer ways there are to cheat: badges are
  never written from the client, exactly as XP is not.
- **XP for a badge is paid in `xp_events`** with `reason = 'badge:<id>'`
  and `topic_slug = '<badge id>'` — that keeps the existing
  `unique (user_id, topic_slug, reason)` constraint making a badge payout
  idempotent, because the badge id is then in both key columns.
- The same revoke-then-grant pattern as `0001`: `revoke insert, update,
  delete … from anon, authenticated` on the two new tables, then
  `grant select` only. The browser reads its badges; the function writes
  them.

**`badges` is a table, not a build-time constant, so a badge can be added
later without a deploy.** Its seed rows are in the migration, a plain
`insert … on conflict do nothing`.

**XP numbers (a first proposal, cheap to change in one place):**

| event | XP |
|---|---|
| a lesson finished the first time | 50 |
| a whole unit | +25 bonus |
| a whole level | +150 bonus |
| first lesson | +10 bonus ("First step") |
| 7 days in a row | +50 bonus |
| 30 days in a row | +200 bonus |

The XP total lives in `profiles.xp` and every point of it traces to a row
in `xp_events`, which is how a total can be explained and a mistake found.

### 14.5 The badges

The badges are picked for a reason, not for a graphic: each one is a
*first time*, a *whole thing finished* or a *habit kept*. They come in
five families, and the account page groups the shelf by that family:

| family | badge | earned when |
|---|---|---|
| First steps | First step | your first finished lesson |
| | Two in a day | two lessons finished on the same day |
| Staying with it | Three in a row | lessons finished on 3 days running |
| | Seven days running | the same, 7 days |
| | Two weeks running | the same, 14 days |
| | Thirty days running | the same, 30 days |
| | A hundred days running | the same, 100 days |
| | Welcome back | back to the lessons after a month away |
| How far you have got | Ten lessons | 10 lessons finished |
| | Fifty lessons | 50 |
| | The first hundred | 100 |
| | Two hundred | 200 |
| Wider and wider | Both sides | finished lessons in two different subjects |
| | All five subjects | a lesson in every one of the five |
| Mastery | One whole unit | every lesson in any unit finished |
| | Five units | every lesson in five units finished |
| | Fifteen units | every lesson in fifteen units finished |
| | One whole level | every lesson in a subject's level finished |
| | Three levels | every lesson in three subject-levels finished |
| | Ten levels | every lesson in ten subject-levels finished |
| | All of biology / chemistry / geology / maths / physics | every lesson in that subject finished |
| | The whole course | every lesson in the course finished |

Each badge pays its own `xp_bonus` once (see `award_badge()`), and the
check is served from `complete_lesson()` reading the learner's own rows;
nothing is awarded from the browser. A badge that is due is awarded once,
however many times the condition stays true.

A badge does not need an icon made by hand: the badge is drawn with the
channel's own four colours and its letter in the wordmark style, so every
badge reads as this channel and not as a generic medal.

The account page also shows the nearest unearned badge, counted down in
lessons (`2 more lessons to finish a unit`) or in days for the streak
ladder (`3 more days in a row`) — the arithmetic lives in
`src/lib/badges.js`, from the learner's own finished lessons.

### 14.6 The account page, step by step

`/account/` — one page, three states. Server-rendered HTML for all of
them, so nothing is blank before JavaScript runs:

1. **signed out** — email, password, two tabs: *Log in* and *Create an
   account*; a line saying in words: every lesson is free, the account only
   keeps your progress.
2. **signed in** — the dashboard: display name and the email; the XP total
   and the XP level; the streak; the badges with the ones not yet earned
   shown greyed with their condition ("finish every lesson in a unit"); the
   lessons finished.
3. **error** — the same page with one honest sentence; never a spinner that
   never stops.

**One new page only.** `/account/` is not linked from the footer (the footer
is reference only, §3.3); it is linked from the header sign-in button and
from the end-of-lesson control.

### 14.7 What changes on the lesson page

At the true end of the lesson — after the problems and the exercise sheet,
the last thing before previous/next — one block:

- **signed out:** a line and a link: "Finished this lesson? Log in to keep
  it and earn experience." Nothing is hidden, nothing nags on each scroll.
- **signed in:** a single button, *Mark this lesson done*. Pressed, it calls
  `complete_lesson()` and shows what actually happened: "+50 XP", the new
  total, and any badge just earned. Pressed a second time it says "already
  done" and pays nothing.
- **never on a `planned` lesson.** The four lessons whose status is
  `planned` have no button: there is nothing to finish yet.

The lesson page can read whether a lesson is finished *and* not pay out
for a lesson the learner has not read; the button simply sits at the end.

### 14.8 Operations, on a free plan

- **The keep-alive:** three small requests a day (09:40, 15:40, 21:40 on
  the machine that runs the site tooling) - a `select count(*)` on
  `profiles` through the pooler, logged. Supabase's docs say "a few user
  requests to the database each day" is what keeps a Free project from
  pausing. It needs that machine switched on: there is no free cloud
  scheduler that satisfies the check (pg_cron runs inside the database
  and is not documented as counting; a GitHub Actions pinger would need
  a service_role key because `anon` has no SELECT after 0002).
- **A backup before there are learners:** a weekly `supabase db dump` of the
  three tables to a file outside the repository. On Free there are no
  automatic backups; the repo holds the schema, not the data.
- **Costs:** none on the Free plan. The one call that costs money is
  upgrading to Pro ($25/month) to remove pausing and get backups, and
  that is not wanted yet: the keep-alive and the dump make the free tier
  safe enough for the size this course is at.
- **What happens at a quota:** the database at 500 MB is about 5 million
  lesson rows (~100 bytes each with the index, estimated); this course has 458
  lessons and the plan's ceiling is 50,000 MAU. Reaching any of these is a
  success problem, not a design problem.

### 14.9 In what order it shipped

Done in this order on 2026-12-17, the account work on branch `accounts`,
fast-forwarded to `main` and deployed (`b61209e`):

1. **Carried the account files across by hand** from `accounts-wip` onto
   the current tree, not a merge.
2. **`0002_badges.sql`**, applied through the Management API; the badge
   catalogue, `user_badges`, `award_badge()` and the rewritten
   `complete_lesson()`.
3. **Verified the lock** on the new tables — eleven crafted requests as
   `authenticated` and as `anon`, all refused. Also revoked what 0001
   had left: `anon` could still read all three tables and held
   TRUNCATE/REFERENCES/TRIGGER/MAINTAIN.
4. **The `/account/` page** — sign in, sign up, the dashboard with level,
   XP, streak, lessons done and the badge shelf.
5. **The lesson-end control** and the header chip, with the badge just
   earned shown in the card.
6. **Tested end to end in a browser** on the live site, with a real
   sign-up and one lesson marked done (+60 XP, First step badge).
7. **Pushed to `main`** and watched the deploy succeed.

The keep-alive and the weekly dump (§14.8) are in `ops/`, on systemd
user timers (`fefe-academy-keepalive.timer`, `fefe-academy-dump.timer`),
three times a day and Sundays 10:10 respectively. Note the keep-alive is
a `psql` query, not a REST count: after 0002, `anon` reads nothing, so
REST answers 401.

### 14.10 What is deliberately not in this phase

- **No public profiles, no leaderboards, no social anything.** A learner's
  data is theirs alone: no one else can read their row, and the point of
  the course is the learning, not a ranking.
- **No downloadable certificate.** It is a promise of a certificate that
  needs a signature and a policy nobody has agreed to yet.
- **No anonymous sign-ins, no OAuth providers (Google, GitHub…).** Email
  and password first; adding a provider is a later, separate decision.
- **No email confirmations unless the owner asks for them**, and then
  through Resend's free SMTP — because the built-in email cannot reach
  anyone but the team.


---

## 15. The second gamification phase

Approved 2026-12-17, after §14 shipped: "carry out all ideas", with two
amendments. Item 6 (the next-lesson recommendation) must always point at
**the next lesson in the reading order** — never somewhere else in the course.
And the old §14.10 bans on leaderboards, certificates and OAuth are lifted:
"the only restriction is that everything must be done with the supabase free
tier we have".

### 15.1 How the eight fit together

These are not eight features bolted on. They share two things: one new idea
about what a learner's *day* is, and one new piece of server state.

**The daily goal ring and the weekly recap both read the same fact:** how many
lessons were finished today, and how many in the last seven days. That fact
is already derivable from `lesson_progress.completed_at`; the ring reads it
live for today, the recap reads it at week's end. Neither needs a new table
for the count itself — but the recap needs to know *when* a week ended and
that it was already delivered, which is one new table.

**The subject mastery track is a re-slice of a counter the server already
computes.** `complete_lesson()` already counts completed units and
completed subject-levels across the whole course. This phase adds a
per-subject breakdown of the same query and a five-level spine on the subject
page. No new function.

**The quiz and the "found a mistake" badge are the two things that touch
content.** The quiz turns each unit's existing `## Your turn` blocks into a
marking surface. The error report is a one-click form that records a
learner's claim on a lesson, which needs a new table and a new function. The
quiz also needs server state: which units a learner has passed.

**The streak freeze is the only other piece of server state.** It is a count
of freezes held, a count spent this month, and a date to spend one on. That
is one table or three columns — but the decision that matters is *when the
spend happens*: on the day a streak would otherwise break, which the server
must decide at the moment the next lesson is finished (or at midnight — no
cron). The server can only see a gap when the learner comes back, so the
freeze is applied retrospectively: a gap of two days where one freeze was
available is bridged.

**So the shared new state is three things:** the daily-goal/recap counts
(derived, plus a small delivery log), the quiz results, and the freeze
balance. Everything else is a read or a presentation change.

**The order of work** follows degree of coupling:

1. **The daily goal ring** — new UI over counts that already exist; the
   smallest and the most habit-forming. Sets the "day" concept that the
   recap will reuse.
2. **The subject mastery track** — pure UI over counts the server already
   returns; widens an existing function's return rather than adding one.
3. **The unit quizzes (with XP)** — the largest piece: a build-time quiz
   generator, a new table, a new function, a new UI. Also the one that can
   be wrong in a way that matters (marking), so it gets the most tests.
4. **The "found a mistake" link and badge** — a small new table and
   function; the badge is the only new row in the badge catalogue.
5. **The streak freeze** — new balance state and one extra branch in the
   streak logic of `complete_lesson()`.
6. **The next-lesson recommendation** — the constraint the owner gave. It is
   **not** a new `next` field: `readingOrder()` in `src/lib/course.ts` is
   already the one source of the course order and the lesson page already
   passes `next` from it (§14.6). What this item adds is a **prominent
   "Continue" card at the top of `/account/`** and on the subject page,
   both driven by the same `readingOrder()` chain — so the recommendation
   is always the next lesson in reading order, not a hand-curated guess.
7. **The rarity/collection view** — a second presentation of the badge shelf,
   grouped by subject, filling five slots per subject. Pure UI.
8. **The weekly recap line** — reads the counts from item 1, writes a
   delivery row so it shows once. Depends on items 1 and 6 existing.

### 15.2 Plan for each point

Each point below states what it changes, where it lives, what the server does
and how it is verified. All eight are inside the free tier: the new tables
are rows-per-learner and small (a quiz attempt is one row per unit passed; a
freeze is one row per spend; a report is one row per report). Nothing here
adds a new service, an OAuth provider, or a paid feature.

#### 1. The daily goal ring

* **What:** a ring on `/account/` that fills to 100 % when the learner has
  finished at least one lesson today; label "1 lesson a day".
* **Where:** `src/pages/account.astro` (drawn next to the streak tile, no
  new page); a pure helper `lessonsToday(completedRows, todayISO)` in
  `src/lib/progress.js`. Reads `lesson_progress.completed_at`, which is
  already `select`-granted to `authenticated` (§14.4). **No new query on
  the server** beyond selecting `completed_at` alongside `topic_slug` in
  `getCompletedSlugs()` (rename that call or add `getCompleted()` returning
  `{slug, completed_at}` rows).
* **Definition of "today":** the *learner's* local date computed from
  `new Date()` and passed as an ISO date — the streak uses the server day
  (`current_date`), so a learner west of UTC can briefly disagree with the
  streak tile. Record the decision in code: the ring is a nudge, the streak
  is the record.
* **Edge cases:** signed out → ring absent; zero lessons ever → ring empty
  with "0 of 1"; `completed_at` missing → count 0; two lessons → full ring,
  label "2 today" rather than a second fill.
* **Verified:** node test of the helper (empty, one today, one yesterday,
  boundary midnight); browser check on a probe account.

#### 2. Streak freeze / repair

* **What:** a learner earns one freeze for every 7 consecutive days (cap 2
  held); if they miss a day, one freeze is consumed automatically to bridge
  the gap so the streak survives. "Repair" is the same rule, one day back
  only.
* **Where:** migration `0004_gamification.sql`: two columns on `profiles`
  (`freezes_held smallint not null default 0 check (freezes_held between 0
  and 2)`, `freezes_spent date[]` — or a `streak_freezes` table; see
  below). The streak branch in `complete_lesson()` gains: when
  `v_gap = 2` and `freezes_held > 0`, decrement, set
  `streak_days = v_streak + 1`, and do not reset. Award a freeze when
  `v_streak % 7 = 0` and `freezes_held < 2`.
* **Design decision (recorded):** a column `freezes_held` plus a
  `freeze_events` row in `xp_events` with `amount` = 0 is not allowed
  (`amount > 0`), so the ledger for freezes goes in its own table
  `streak_freezes(user_id, spent_on date, created_at)` with a unique
  `(user_id, spent_on)`. Keeps the "every point is traceable" rule
  untouched — a freeze has no points.
* **Security:** columns on `profiles` must NOT become writable: the
  existing `grant update (display_name)` is column-level and `revoke
  insert/update/delete` already stands, so adding columns is safe. Re-run
  the column privilege check after the migration.
* **Edge cases:** gap 1 → normal streak; gap 2 with 0 freezes → streak
  resets (unchanged); gap 3 with 1 freeze → resets (a freeze bridges one
  missed day, not a week); a second lesson the same day → no re-spend.
* **Verified:** rolled-back transaction tests for gap 1/2/3 with and
  without freezes, plus the cap.

#### 3. Subject mastery track

* **What:** on each subject page, a five-step spine "Level 1 … Level 5"
  with the learner's own completion per level (e.g. 3 of 12 lessons) and a
  tick for a finished level.
* **Where:** `src/pages/subject/[subject]/index.astro` (a client script like
  the one on the account page) + a new query `getSubjectProgress()` that
  selects `slug` from `lesson_progress` joined client-side to
  `getLessonShapes()` (already fetched). No server change: `share` of a
  level is `done/total` from the shapes.
* **Data source:** `getLessonShapes()` (slug → subject, level, unit) already
  exists from §14.5. The track is therefore a pure client computation; it
  works signed-out as an empty spine ("log in to see your track").
* **Note:** the "5 gold slots per subject" rarity view (point 7) is a
  different slice of the same data — see below, they share the shapes
  fetch.
* **Verified:** browser check on the subject page signed out and in.

#### 4. Badge for helping the course

* **What:** a small "Found a mistake on this page?" link at the foot of
  every lesson; the report goes into a table; the badge `proofreader` is
  awarded when an admin marks a report confirmed.
* **Where:** migration `0004_gamification.sql`:
  - table `error_reports(id, user_id uuid references auth.users, topic_slug
    text, note text, created_at, status text default 'new' check
    (status in ('new','confirmed','dismissed')))`
  - `report_mistake(p_slug text, p_note text)` — `security definer`,
    inserts with `auth.uid()`, rate-limited by a unique `(user_id,
    topic_slug)` so one learner can't spam a lesson.
  - `confirm_report(p_report_id bigint)` — **service-only**, not granted to
    `authenticated`; run by the owner through the SQL editor or a
    `service_role` call. It sets `status='confirmed'` and calls
    `award_badge(user_id, 'proofreader')`.
  - badge row: `proofreader` — "Found a mistake", category `explore`,
    +25 XP.
  - RLS: read your own reports (`user_id = auth.uid()`), no update/delete.
    Grants: `revoke all` then `grant select` to authenticated, `grant
    execute` on `report_mistake` only.
* **The link** lives in the topic layout next to the exercise sheet; a small
  inline form posts through `reportMistake()` in `supabase.js`. Signed-out
  readers see the link but it asks them to log in first (no anonymous
  writes).
* **Verified:** transaction test: a signed-in probe inserts a report, a
  second insert on the same slug is refused; `confirm_report` is refused to
  `authenticated`.

#### 5. Unit quizzes with XP

* **What:** a five-question check at the end of every unit, multiple choice,
  +20 XP for a clean pass (all five). Built at *build time* from the unit's
  existing `## Your turn` questions — no new authoring by hand.
* **Where:**
  - `scripts/build-quiz.mjs`: reads each topic's `## Your turn` block. The
    `**A: <question>**` form is an open question with a prose answer; a
    multiple-choice quiz cannot be derived honestly from prose answers
    without bookkeeping. So the script builds **a fix-list of units that
    have no authored quiz**, and a new content collection `quiz` holds the
    authored multiple-choice questions in frontmatter. The first release
    ships the quiz only for units whose question bank exists; every other
    unit has no quiz block. (More below on why not auto-generate.)
  - `src/content/problems/` — the existing problems collection already
    holds `### question` + `<details><summary>Solution</summary>` blocks.
    Quizzes use the same idea but with a `quiz` collection:
    `src/content/quizzes/<unit-id>.md` frontmatter `{unit, subject, level}`
    and a body of `### …` + options.
  - table `quiz_attempts(id, user_id, unit_id text, correct int, taken_at
    timestamptz)` with `unique(user_id, unit_id)`;
  - `submit_quiz(p_unit text, p_correct int, p_total int)` security-definer
    function: only pays if `p_correct = p_total` and no row exists, awards
    20 XP and a `quiz-passed` badge for the first clean pass; RLS select
    own; execute granted to authenticated.
  - `quiz-passed` badge: "Clean sweep", category `mastery`, +15 XP.
* **Why not auto-generate the multiple choice:** the answers are prose and
  the distractors would have to be invented; a wrong distractor is a wrong
  lesson. The honest build is authored questions, one unit at a time, with
  a script that tells us which units are still missing one.
* **Scope for this phase:** ship the mechanics + quizzes for a first batch
  of units (the ones the owner can review), show the quiz block only where a
  quiz file exists. Report the count of units with a quiz.
* **Verified:** node test on the script (finds all 135 units, lists missing),
  transaction test of `submit_quiz` (pass pays once, second pass pays 0,
  fail pays 0), browser run of one quiz.

#### 6. Recommended next lesson — always the next in reading order

* **What the owner asked for, and the constraining decision:** the
  recommendation may never point somewhere other than the next lesson in the
  course. So there is **no `next` field to curate** — that was the original
  idea and the owner rejected it. The recommendation is `readingOrder()`'s
  next element after the learner's furthest point; the same chain the
  lesson page already uses (§14.6).
* **Where:**
  - `src/lib/progress.js` — `nextLesson(all, doneSet)` returns the first
    available lesson in `readingOrder()` whose slug is not in `doneSet`,
    plus its position (`… of 454`).
  - `/account/`: a "Continue" card at the top of the dashboard, above the
    tiles: lesson title, "Level 2 · Unit A", "Next: …" and the link.
  - a subject page: the same card restricted to that subject, or "You have
    finished this subject — continue with <next subject>".
  - the lesson page's existing `#lp-next` stays as it is (it already obeys
    the rule); it is now also emitted when the lesson was already complete
    and the page loads.
* **Why it is always the next lesson:** `readingOrder()` is the one source of
  order (subject → level → unit order → order) and every caller uses it;
  there is no second ordering to drift. A learner who has finished nothing
  gets lesson 1. A learner who has finished everything gets "You have
  finished all 454 lessons".
* **Verified:** node tests for 0 done, 1 done, a gap, a finished subject
  (moves to next subject), all done; browser check on the account page.

#### 7. Rarity / collection view

* **What:** a second view of the badge shelf grouped **by subject** — five
  slots per subject (biology, chemistry, geology, maths, physics), each
  filling in when its `subject-<id>` badge is earned, plus a count per
  subject. A learner sees "Physics 18 of 67 badges".
* **Where:** `src/pages/account.astro` — a toggle beside the family shelf,
  reading `getBadgeCatalog()` (now includes `category`) and the earned map.
  The badge names already carry the subject (`subject-physics`, etc.).
  Purely presentational; no schema change. If the per-subject badge count
  needs a `subject` column on `badges`, add `subject text` nullable in
  `0004` and backfill for the five `subject-*` rows.
* **Verified:** browser check that the toggle renders and counts agree with
  the family shelf total.

#### 8. The weekly recap line

* **What:** one sentence at the top of `/account/`: "This week: 4 lessons ·
  1 unit finished · a 5-day streak."
* **Where:** a helper `weeklyRecap(rows, shapes, todayISO)` in
  `src/lib/progress.js` (pure, from the same `lesson_progress` rows the
  ring reads) + a small table `recap_log(user_id, week_start date, shown_at
  timestamptz, unique(user_id, week_start))` and a `mark_recap_shown()`
  function? **No:** a "shown" log buys nothing — a sentence that changes as
  the week goes on is fine to show every visit. Decision: the recap is
  computed from the rows each visit (Monday = week start, seven days), so
  **no new table**. If the owner later wants "shown once on Monday", a
  `localStorage` flag covers it without a table.
* **Words:** only show when there is something to say (week lessons > 0);
  "1 unit finished" counts units whose last lesson was finished this week
  (needs shapes); streak is the profile's.
* **Verified:** node tests for a quiet week, an active week, week boundary.

### 15.3 Shipped, 2026-12-17

All eight points are live at https://fefe.academy. Migration `0004` is
applied; `quiz_keys` holds 135 rows; badges total 28.

* **Unit quiz** — on the last available lesson of every unit (135 pages),
  five questions drawn from that unit's own `## Your turn` answers, four
  options each. The page carries the question and the four options only;
  the key lives in the sealed `quiz_keys` table and `submit_quiz()` marks
  the paper. Passing pays 20 XP plus the 15-XP `quiz-passed` badge, once.
  `npm run quizzes` regenerates `src/data/quizzes.json` and
  `supabase/seed/quiz_keys.sql` (then re-seed the table).
* **Streak freezes** — earned on every seventh day running (two held at
  most), spent automatically to bridge one missed day. `complete_lesson()`
  returns `freeze_used` and `freeze_earned`; the lesson page says which.
* **Daily goal ring** and **weekly recap** — on `/account/`.
* **Continue** — always the next unread lesson in the reading order, on
  the account page and on every subject page. `src/lib/progress.js`
  reproduces `readingOrder()` exactly; `npm test` checks all 454 lessons
  and every prefix of the order.
* **Found a mistake** — on every lesson page; signed out it asks for a
  login. Confirming a report pays the `proofreader` badge (+25 XP).
* **Mastery spine** — five level rows per subject, with the learner's
  own count in each.
* **Badge shelf by subject** — with the learner's own progress in each
  subject.
* **Content lint** — now also scans `account.astro` and every quiz
  question and option for leaked terms.

Two defects found and fixed during the browser pass: the quiz radios
rendered as solid light discs on the navy card (no `color-scheme` on the
root, native controls painted light; the radios are now drawn by the page
and the root declares `color-scheme`), and the freeze note guessed from
`streak % 7` instead of reading a server flag.

### 15.4 Security review, 2026-12-17

Audited against the live project (grants, RLS policies, function ACLs,
auth config, transport headers) and by attacking it with the publishable
key as anon and as a throwaway signed-in learner.

**Held**: every table has RLS on; anon is refused on every table and
every function (401); `quiz_keys` has no grant and no policy at all;
`award_badge`, `confirm_report` and `handle_new_user` are executable by
neither anon nor authenticated; all SECURITY DEFINER functions pin
`search_path`; `authenticated` can only `SELECT` its own rows and
`UPDATE` exactly one column (`profiles.display_name`) — a mixed payload
with `xp` is refused outright, and a filtered PATCH against another
user's row matched zero rows (the 204 is PATCH semantics, not a write).
`complete_lesson` pays once (second call `already_completed`, 0 XP);
`submit_quiz` refuses a fake unit, wrong array length and out-of-range
answers. Transport: TLS 1.3 on both domains, http and www redirect 301 to
https, and the shipped bundle contains only the publishable key (no
JWT, no secret). No third-party scripts, no analytics, no cookies; DOM
writes are `textContent`.

**Fixed**: `submit_quiz` returned the answer key even on a FAILED
attempt, so two calls (junk, then the key) got anyone the 35 XP.
Migration `0005_quiz_marks.sql` returns `marks` (a boolean per question)
and no key on a failure; a pass still returns the key. The page marks
the wrong pick pink and no longer says the answer is in green unless a
key came back. Live: failed attempt → `marks` only; pass → key + 35 XP.

**Fixed**: `password_min_length` was 6 while the form demands 8; set to
8 through the Management API and re-checked (a 6-char signup now 422s).

**Accepted, with the reason**: leaked-password protection (HIBP) is a
Pro feature (402 `entitlement_required`); signup reveals that an email
already has an account (`user_already_exists`) — that is the standard
Supabase behaviour and needs a custom SMTP to change; there is no CSP
or frame/security header because GitHub Pages does not let a repo set
response headers. The quiz can still be brute-forced in four submissions
(try all-0..all-3 and read the marks) — the answer to every question is
printed in the lesson anyway, and XP is private with no leaderboard.

### 15.5 If a paid plan is ever bought — what it would change

Notes only; nothing here is a decision. Prices and included quotas read
from `supabase.com/pricing.md` and docs.github.com on 2026-12-17 —
re-read them before acting.

**Supabase Pro, from $25/month** (includes a $10 credit for one Micro
instance) buys the exact things the Free design was built to work around:

| | Free | Pro |
|---|---|---|
| pausing | after 1 week idle | never |
| backups | none | daily, kept 7 days |
| leaked-password protection (HIBP) | not included (402) | included |
| single session per user | not included | included |
| session timeouts | not included | included |
| auth audit log | 24 hours | 7 days |
| database | 500 MB | 8 GB, then $0.125/GB |
| egress | 5 GB | 250 GB, then $0.09/GB |
| MAU | 50,000 | 100,000, then $0.00325/MAU |

Not worth buying: PITR ($100/mo — daily backups cover it and the lesson
text is in git), phone MFA ($75/mo), Team ($599/mo, SOC2/SSO).

On upgrade: re-run the security audit, set `password_hibp_enabled`,
`sessions_single_per_user`, `sessions_timebox`,
`sessions_inactivity_timeout`; disable the keep-alive timer (keep the
weekly dump — the Supabase backup lives in the same account); restore a
backup once to prove it works; read the 7-day logs for a month.

**What the paid tier would unlock for gamification**

- **A server clock — `pg_cron`** (available, 1.6.4, not installed).
  Today the streak freeze and the weekly recap are retroactive because a
  job inside a Free project can die with the pause. On Pro: midnight job
  to close the day, spend a freeze, reset the ring; Sunday recap; a
  leaderboard snapshot. The job runs as the owner, so its function stays
  SECURITY DEFINER and grants to nobody; every job must be idempotent on
  a date key.
- **A live leaderboard** — Realtime goes 200 → 500 connections. The
  ranking RLS and function cost nothing; the real work is moderating
  `display_name`.
- **Verifiable certificates** — a row (random id, learner, course,
  date) readable by id through RLS; storage 1 → 100 GB if PDFs are kept.
- **Auth audit logs (7 days), session timeouts, single session** — only
  meaningful once something (a certificate) is tied to the account.

**What no plan fixes**: the quiz is still invertible in four submissions
(the marks are a boolean per question, and the answers are printed in
the lesson); signup still tells an existing email from a new one
(`user_already_exists`); and GitHub Pages cannot set CSP, HSTS or
X-Frame-Options — no GitHub plan changes that, it needs a CDN in front
(Cloudflare's free tier allows `_headers`) or another host.

**GitHub paid**: the repo is public, so Actions minutes, secret
scanning with push protection, CodeQL and protected branches are already
free and on — do not pay expecting any of them to switch on. Pages
limits are the same on every plan (1 GB site, soft 100 GB/month, 10-min
deploy). Pages on a private repo needs GitHub Pro or Team, and the
published site stays public. The paid add-ons (Secret Protection,
Code Security) target organization-scale leaks, not a one-person repo.
