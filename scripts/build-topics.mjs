#!/usr/bin/env node
/**
 * Generate the Level 1 physics topic files from the verified roadmap.
 *
 * The roadmap in the production repository
 * (14_DOCUMENTATION/PHYSICS_COURSE_ROADMAP.md) is the authority for the
 * 72 lessons of Level 1 physics. This script writes one Markdown file
 * per lesson, with the front matter the site renders from and a first
 * line of theory, so that the navigation is complete from the first
 * build and every topic page says what it will cover.
 *
 * It only writes files that do not exist. A file that has been written
 * by hand is never touched: the site is the source of truth once a
 * topic has been written properly.
 *
 *   node scripts/build-topics.mjs [--force]
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const OUT = join(ROOT, "src/content/topics");
const ROADMAP = join(
  ROOT,
  "../../Downloads/Youtube/free-education-for-everyone/14_DOCUMENTATION/PHYSICS_COURSE_ROADMAP.md",
);

const FORCE = process.argv.includes("--force");

/* The units, in order, with the lessons they hold. */
const UNITS = [
  ["A", "Scientific Thinking and Measurement", 1, 8],
  ["B", "Motion", 9, 16],
  ["C", "Forces and Interactions", 17, 30],
  ["D", "Gravity", 31, 36],
  ["E", "Energy", 37, 45],
  ["F", "Heat and Temperature", 46, 51],
  ["G", "Electricity", 52, 62],
  ["H", "Magnetism and Electromagnetism", 63, 68],
  ["I", "Physical Changes and Materials", 69, 72],
];

/* One line on what each lesson covers. This is the "what this lesson
   will cover" line of the placeholder, and the opening of the theory
   when the lesson is written. */
const COVERS = {
  1: "What physics is, why it is worth your time, and what you are allowed to expect from the course.",
  2: "How scientists actually think: what you observed, what you concluded, and how to tell the two apart.",
  3: "The quantities physics measures, what each one means, and the units that go with them.",
  4: "The SI units, how to convert between them, and how to keep track of what is a factor and what is a unit.",
  5: "The instruments you measure with, what precision really means, and how mistakes enter a result.",
  6: "Writing very large and very small numbers in scientific notation, and using it in a calculation.",
  7: "Reading a table, reading a graph, and recognising the mathematical relationship that joins them.",
  8: "A repeatable system for solving a physics problem: what to write down first, and what to check at the end.",
  9: "Position, distance and displacement, and why they are three different things.",
  10: "Speed and average speed, and what average means when the journey was not the same all the way.",
  11: "Uniform motion: when the speed stays the same, and how to tell from a graph that it did.",
  12: "Acceleration: what a change of velocity is, and how to work it out from a journey.",
  13: "Describing accelerated motion, using falling objects and everyday journeys as the examples.",
  14: "Distance-time graphs: what the slope means, and how to read one without misreading it.",
  15: "Speed-time graphs: the slope gives the acceleration, and the area under the curve gives the distance.",
  16: "Motion in real life: cars, bikes, running and road safety, with the numbers that matter.",
  17: "What a force is, what it is not, and how to see one at work.",
  18: "The forces that need contact and the forces that do not, and how to tell which is which.",
  19: "What a force does to a shape: deformation, and the elastic limit.",
  20: "Mass and weight: what they mean, what they measure, and why they are not the same thing.",
  21: "Gravitational attraction: what it is, how strong it is, and what it depends on.",
  22: "Friction: where it comes from, why it is not always a nuisance, and how to reduce it.",
  23: "Air resistance: what it is, how it grows with speed, and why a parachute works.",
  24: "The normal force, tension and buoyancy: the three forces that hold up most of what you own.",
  25: "Balanced and unbalanced forces, and how to tell which you are looking at.",
  26: "Newton's first law: what happens to something that is not being pushed.",
  27: "Newton's second law: how force, mass and acceleration are connected, and the calculation that follows.",
  28: "Newton's third law: every action has a reaction, and why the two forces never cancel out.",
  29: "Force diagrams and vectors: drawing the forces properly, and adding them up.",
  30: "Forces in sport, transport and everyday life, worked through from the real thing.",
  31: "Gravity as a two-way interaction, and what that changes about how you picture it.",
  32: "Why objects fall: the history of the idea, and the part of it that was wrong for two thousand years.",
  33: "Why your weight depends on where you are, and how much it changes.",
  34: "Mass and weight side by side: the same object, measured both ways.",
  35: "Gravity on Earth and on other worlds, and what it would take to change it.",
  36: "Gravity and the solar system: how one law holds a galaxy together.",
  37: "What energy is, and why it is the most useful idea in physics.",
  38: "The forms energy takes, and how to tell them apart in the world around you.",
  39: "Energy transformations: following the energy through a process to see where it ends up.",
  40: "The conservation of energy, and what it means that energy can never simply disappear.",
  41: "Mechanical energy: kinetic and gravitational potential, and the trade between them.",
  42: "Work as energy transferred, and the calculation that comes with it.",
  43: "Power as the rate of energy transfer, and why a powerful machine is not necessarily a strong one.",
  44: "Energy in everyday life: homes, transport and the technology you use without thinking about it.",
  45: "Where our energy comes from: renewables, efficiency, and the consequences of the choices.",
  46: "Heat and temperature: the difference that confuses everybody, explained once and for all.",
  47: "How temperature is measured, how the scales work, and why they are not saying the same thing.",
  48: "Thermal energy and particle motion: what is actually happening inside a hot object.",
  49: "How heat moves: conduction, convection and radiation, and when each one is doing the work.",
  50: "Expansion and contraction: why things crack, snap and rattle when the temperature changes.",
  51: "Changes of state and the energy they take, with the everyday cases you have seen a hundred times.",
  52: "The electrical nature of matter: how a solid, a liquid and a gas hold their charges differently.",
  53: "Electric charge: what positive and negative really are, and where charge hides.",
  54: "Electrification and static electricity, and the charge that builds up without you noticing.",
  55: "Attraction and repulsion between charges, and the rule that explains both.",
  56: "Electric current, voltage and resistance: the three quantities every circuit calculation needs.",
  57: "Conductors and insulators, and why the difference is really about how many charges can move.",
  58: "The components of a circuit and their symbols, so any diagram can be read.",
  59: "Series and parallel circuits, and how to work out what each arrangement does to current and voltage.",
  60: "How electricity is generated and delivered to your home, from the turbine to the socket.",
  61: "Electrical safety, and the responsible use of the power you have been given.",
  62: "Simple circuit calculations: the ones you can do in your head once you know the two rules.",
  63: "Magnets and magnetic poles, and the awkward fact that you cannot separate them.",
  64: "Magnetic fields and how to draw them, so you can read a diagram instead of guessing at it.",
  65: "How an electric current creates a magnetic field, and why that turned out to matter enormously.",
  66: "Electromagnets: what they are, how strong you can make them, and where they are used.",
  67: "Motors and generators: the same idea, run backwards.",
  68: "Magnetism in everyday life: the compass, the fridge, the speakers, the brake.",
  69: "Recognising a physical change: what stays the same and what does not.",
  70: "Reversible and irreversible changes, and why the difference is about the energy involved.",
  71: "How temperature and forces change materials, and what that means for the things you build.",
  72: "The experiments that put physics on screen: how a demonstration is set up so that what you see is what happened.",
};

/* The two produced lessons carry their real material. */
const REAL = {
  1: {
    video: null,
    status: "available",
    theory: `Physics is the science of how the universe behaves. It is not a list of
formulas to memorise; it is a way of finding out what the world does, by
making a guess and then going and checking it.

That is the whole promise of the course, and this first lesson makes it
concrete: two balls, one heavy and one light, dropped side by side into
the air. Almost everyone says the heavy one lands first. It is not
quite that simple, and the reason why is worth the four minutes.

From there the lesson turns the same question on the method itself —
observe, question, hypothesise, test — and then on the scope of
physics: matter, motion, energy and force, which is what nearly
everything in physics comes down to.`,
    formulas: [
      { symbol: "$F = ma$", meaning: "the net force on an object equals its mass times its acceleration", units: "N, kg, m/s²" },
    ],
    problems: [
      {
        q: "A 2 kg trolley is pushed with a net force of 6 N. What is its acceleration?",
        a: "$a = F / m = 6 / 2 = 3\\ \\text{m/s}^2$. The trolley gains 3 m/s every second it is pushed. Check: more force, more acceleration; more mass, less.",
      },
      {
        q: "A force of 15 N acts on a 5 kg box. What is its acceleration?",
        a: "$a = F / m = 15 / 5 = 3\\ \\text{m/s}^2$. Same acceleration as the trolley: the force per kilogram is what matters, not the force on its own.",
      },
      {
        q: "The same box is pushed with 30 N. What is the acceleration now, and why is it not twice as fast?",
        a: "$a = 30 / 5 = 6\\ \\text{m/s}^2$. It is twice the acceleration, but the speed after a given time does not double — it goes from 3 m/s to 6 m/s each second, and speed builds up from zero, so the distance covered grows faster than the speed.",
      },
    ],
  },
  2: {
    video: null,
    status: "available",
    theory: `Two sheets of the same paper. One is flat, the other crumpled, and when you
drop them together the crumpled one hits the floor first. Almost
everybody concludes that the crumpled sheet must be heavier. Both
sheets weigh exactly the same; what changed was the shape, and the
shape changed how much air each sheet had to push through.

That gap — between what you saw and what you concluded — is the problem
science is built to close, and this lesson is about how it gets closed:
a loop of observing, asking, hypothesising, testing and concluding.
Then the loop goes wrong on purpose, with a plant experiment where two
things change at once and the result means nothing, and with a
hypothesis the world flatly refuses to agree with.

The lesson ends where it should: a failed hypothesis is not a wasted
day. It is the loop working.`,
    formulas: [],
    problems: [
      {
        q: "You drop a flat sheet and a crumpled sheet of the same paper at the same time. The crumpled one lands first. What is the wrong inference, and what is the right one?",
        a: "The wrong inference is that the crumpled sheet is heavier. The right one is that its shape gives it more air resistance, so it falls more slowly. Both sheets weigh exactly the same.",
      },
      {
        q: "Name the two kinds of statement the lesson separates.",
        a: "An **observation** is what you saw and can photograph: the crumpled sheet hit the floor first. An **inference** is what you concluded from it: the crumpled sheet is heavier. An observation can be checked by anyone; an inference has to be tested.",
      },
      {
        q: "In a plant experiment you give one pot more water and, by accident, put it in a sunnier place as well. Why is the result useless?",
        a: "Two things changed at once, so when the plants differ you cannot tell which change was responsible. The result tells you nothing either way: it is an inconclusive result, not a wrong answer.",
      },
    ],
  },
};

const STATUS = { 1: "available", 2: "available" };

/* --- read the roadmap ------------------------------------------------ */
const roadmap = readFileSync(ROADMAP, "utf8");
const titles = new Map();
for (const line of roadmap.split("\n")) {
  const m = line.match(/^\|\s*\*{0,2}(\d{3})\*{0,2}\s*\|\s*(.+?)\s*\|/);
  if (m) titles.set(m[1], m[2]);
}
if (titles.size !== 72) {
  console.error(`the roadmap gave ${titles.size} lessons, expected 72`);
  process.exit(1);
}

const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[‘’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

mkdirSync(OUT, { recursive: true });
let written = 0, kept = 0;

for (const [letter, unitTitle, from, to] of UNITS) {
  for (let n = from; n <= to; n++) {
    const id = String(n).padStart(3, "0");
    const title = titles.get(id);
    const file = join(OUT, `physics-1-${letter}-${id}-${slug(title)}.md`);
    if (existsSync(file) && !FORCE) { kept++; continue; }

    const real = REAL[n];
    const cover = COVERS[n];
    const status = real?.status ?? STATUS[n] ?? "planned";
    const theory = real?.theory ?? `${cover}\n\nThis lesson is being written. The line above is what it covers.`;
    const formulas = real?.formulas ?? [];
    const problems = real?.problems ?? [];

    const fm = [
      "---",
      `title: "${title.replace(/"/g, '\\"')}"`,
      "level: 1",
      "subject: physics",
      `unit: "${letter}"`,
      `order: ${n}`,
      `status: "${status}"`,
      `video: ${real?.video ? `"${real.video}"` : "null"}`,
      `duration: ${real?.duration ? `"${real.duration}"` : "null"}`,
      `cover: "${cover.replace(/"/g, '\\"')}"`,
      "---",
      "",
    ];

    let body = theory.trim() + "\n";
    if (formulas.length) {
      body += "\n## The formulas\n\n";
      for (const f of formulas) {
        body += `- **${f.symbol}** — ${f.meaning}${f.units ? ` (${f.units})` : ""}\n`;
      }
    }
    if (problems.length) {
      body += "\n## Problems\n\n";
      for (const p of problems) {
        body += `### ${p.q}\n\n<details>\n<summary>Solution</summary>\n\n${p.a}\n\n</details>\n\n`;
      }
    }

    writeFileSync(file, fm.join("\n") + body, "utf8");
    written++;
  }
}

console.log(`topic files written: ${written}, left alone: ${kept}`);
