import levels from "../data/levels.json";
import subjects from "../data/subjects.json";
import units from "../data/units.json";
import formulas from "../data/formulas.json";
import animations from "../data/animations.json";
import problemSets from "../../public/problem-sets/manifest.json";

export const LEVELS = levels.levels;
export const SUBJECTS = subjects.subjects;
export const UNITS = units.units;
export const PATHS = units.paths;
/** What one subject's version of a Level-5 pathway covers: key "subject-path". */
export const PATH_DETAIL: Record<string, string> = (units as any).pathDetail ?? {};
export const FORMULAS = formulas.formulas;
export const ANIMATIONS = animations.animations;

/** The printable problem set of a unit, when the unit has problems. */
export const problemSetFor = (subject: string, level: number, letter: string): string | null => {
  const id = `${subject}-${level}-${letter}`.toLowerCase();
  return id in problemSets.sets ? `/problem-sets/${id}.pdf` : null;
};

export const levelById = (id: number) => LEVELS.find((l) => l.id === id)!;
export const subjectById = (id: string) => SUBJECTS.find((s) => s.id === id)!;
export const unitsFor = (level: number, subject?: string) =>
  UNITS.filter((u) => u.level === level && (!subject || u.subject === subject)).sort(
    (a, b) => a.order - b.order,
  );
export const unitById = (id: string) => UNITS.find((u) => u.id === id)!;

/**
 * The formulas of one topic.
 *
 * The comparison is case-insensitive on purpose. Astro lowercases the
 * collection ids, while the data files use the topic file names from the
 * plan, which are mixed case (`physics-1-E-041-...`). Comparing exactly
 * would silently empty the block on every topic page.
 */
export const formulasFor = (topic: string) =>
  FORMULAS.filter((f) => f.topic.toLowerCase() === topic.toLowerCase());

/** The animations of one topic. Same case-insensitive comparison. */
export const animationsFor = (topic: string) =>
  ANIMATIONS.filter((a) => a.topic.toLowerCase() === topic.toLowerCase());

/**
 * The reading order of the whole course.
 *
 * Subject, then level, then unit, then lesson: the order a learner
 * works through. The subject comes first because that is the choice a
 * learner makes before anything else. The topic page uses the order to
 * say where a lesson sits — "Lesson 27 of 72" — so somebody who lands
 * on a topic from the search knows exactly where they are.
 *
 * The unit's own order is the tie-breaker for the lesson number,
 * because from Level 2 on the `order` field restarts in every unit: a
 * sort on `order` alone interleaves the units, and "Sound 1" is
 * followed by "Light 1" instead of "Sound 2".
 */
export const readingOrder = <T extends { data: { level: number; subject: string; unit: string; order: number } }>(
  topics: T[],
): T[] => {
  const subjectRank = new Map(SUBJECTS.map((s) => [s.id, s.order ?? 0]));
  const unitRank = new Map(UNITS.map((u) => [`${u.subject}-${u.level}-${u.letter}`, u.order]));
  return [...topics].sort(
    (a, b) =>
      (subjectRank.get(a.data.subject) ?? 0) - (subjectRank.get(b.data.subject) ?? 0) ||
      a.data.level - b.data.level ||
      (unitRank.get(`${a.data.subject}-${a.data.level}-${a.data.unit}`) ?? 0) -
        (unitRank.get(`${b.data.subject}-${b.data.level}-${b.data.unit}`) ?? 0) ||
      a.data.order - b.data.order,
  );
};

/**
 * One subject's lessons, in reading order, with the position of each.
 *
 * The subject page lists the levels; the level page lists the lessons
 * of that subject at that level; and the topic page says where it sits
 * in its own subject — "Lesson 27 of 141".
 */
export const subjectOrder = (
  topics: { data: { level: number; subject: string; unit: string; order: number } }[],
  subject: string,
) => readingOrder(topics.filter((t) => t.data.subject === subject));


/** The accent color token for a level or a subject. */
export const accentOf = (name?: string | null) => {
  switch (name) {
    case "green": return "var(--green)";
    case "yellow": return "var(--yellow)";
    case "pink": return "var(--pink)";
    default: return "var(--blue)";
  }
};

export const STATUS_LABEL: Record<string, string> = {
  available: "available",
  "in-production": "in production",
  scripted: "scripted",
  planned: "planned",
  draft: "draft",
};
