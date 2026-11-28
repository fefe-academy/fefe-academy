import levels from "../data/levels.json";
import subjects from "../data/subjects.json";
import units from "../data/units.json";
import formulas from "../data/formulas.json";
import animations from "../data/animations.json";

export const LEVELS = levels.levels;
export const SUBJECTS = subjects.subjects;
export const UNITS = units.units;
export const PATHS = units.paths;
export const FORMULAS = formulas.formulas;
export const ANIMATIONS = animations.animations;

export const levelById = (id: number) => LEVELS.find((l) => l.id === id)!;
export const subjectById = (id: string) => SUBJECTS.find((s) => s.id === id)!;
export const unitsFor = (level: number, subject?: string) =>
  UNITS.filter((u) => u.level === level && (!subject || u.subject === subject)).sort(
    (a, b) => a.order - b.order,
  );
export const unitById = (id: string) => UNITS.find((u) => u.id === id)!;

/** The formulas of one topic. */
export const formulasFor = (topic: string) => FORMULAS.filter((f) => f.topic === topic);

/** The animations of one topic. */
export const animationsFor = (topic: string) => ANIMATIONS.filter((a) => a.topic === topic);


/** The accent colour token for a level or a subject. */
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
