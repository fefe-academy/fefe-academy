/**
 * Three small repairs to the HTML of a lesson, made after the Markdown and
 * the formulas have been turned into HTML. src/lib/mathtext.js makes the
 * second and the third for the formulas outside the lesson text.
 *
 * 1. Every table goes inside a box that scrolls sideways, like the one
 *    around the formula tables. Without it a table that is wider than a
 *    phone pushes the whole page wider, and the paragraphs around it are
 *    cut off at the edge of the screen. An empty corner of a table becomes
 *    an ordinary cell, because a heading without words means nothing to a
 *    screen reader.
 *
 * 2. A comma or a full stop after a formula moves inside the last piece of
 *    the formula. A browser may break the line between the two, and then
 *    the next line starts with a lonely full stop. The mark goes into both
 *    halves of the formula: the one that is drawn, and the MathML that a
 *    screen reader reads.
 *
 * 3. An equals sign or another relation gets a space on each side in the
 *    MathML. The search index is made from it and goes by words, so
 *    "PV = nRT" can only be found when it is not a single word.
 */
const MARKS = /^[.,;:?!)%’”]+/;
const RELATION = /^[=≈≠∝≤≥→⇌<>]$/;

const text = (value) => ({ type: "text", value });
const element = (tagName, className, children) => ({
  type: "element",
  tagName,
  properties: { className: [className] },
  children,
});

export default function rehypeLessonText() {
  return function repair(node) {
    node.children?.forEach((child, i) => {
      repair(child);

      if (child.tagName === "table") {
        node.children[i] = element("div", "overflow-x-auto", [child]);
      }
      if (child.tagName === "th" && child.children.length === 0) child.tagName = "td";

      if (child.tagName === "mo" && RELATION.test(child.children[0]?.value)) {
        child.children[0].value = ` ${child.children[0].value} `;
      }

      const next = node.children[i + 1];
      if (next?.type === "text" && child.properties?.className?.includes("katex")) {
        const [marks] = next.value.match(MARKS) ?? [];
        if (!marks) return;
        const [spoken, drawn] = child.children;
        next.value = next.value.slice(marks.length);
        spoken.children.push(text(marks));
        drawn.children.at(-1).children.push(element("span", "after-formula", [text(marks)]));
      }
    });
  };
}
