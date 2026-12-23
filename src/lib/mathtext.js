/**
 * Render maths to HTML at build time: one formula, or a plain string with
 * maths and emphasis inside it.
 *
 * The quiz options come from the lesson text, which uses $...$ for
 * inline maths, **...** for bold and *...* for italics. The page already
 * ships katex's stylesheet (Base.astro imports it) and the lessons
 * themselves are rendered by rehype-katex and rehype-lesson-text, so an
 * option containing $v = f\lambda$ or **wavelength** must look the same as
 * the same sentence in the lesson. Everything else is escaped.
 */
import katex from "katex";

const escapeHtml = (s) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const renderEmphasis = (html) =>
  html
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^\s*](?:[^*]*[^\s*])?)\*/g, "<em>$1</em>");

// A comma or a full stop after a formula goes inside its last piece, so
// that it never starts a line on its own.
const addMarks = (html, marks) =>
  html
    .replace('</span><span class="katex-html"', `${marks}$&`)
    .replace(/(<\/span>){3}$/, `<span class="after-formula">${marks}</span>$&`);

/** One formula. `marks` is the punctuation that follows it in the text. */
export function renderFormula(latex, marks = "") {
  try {
    const html = katex
      .renderToString(latex, { throwOnError: false, displayMode: false })
      // The search goes by words, so "PV = nRT" must not be a single one.
      .replace(/(<mo[^>]*>)(=|≈|≠|∝|≤|≥|→|⇌|&lt;|&gt;)(?=<\/mo>)/g, "$1 $2 ");
    return marks ? addMarks(html, marks) : html;
  } catch {
    return escapeHtml(`$${latex}$${marks}`);
  }
}

export function renderMath(text) {
  // The maths is set aside first, so that a * inside a formula is never
  // read as emphasis and a bold phrase may contain a formula.
  const formulas = [];
  const prose = String(text ?? "").replace(/\$([^$]+)\$([.,;:?!)%’”]*)/g, (_, latex, marks) => {
    formulas.push(renderFormula(latex, marks));
    return `[[formula ${formulas.length - 1}]]`;
  });
  return renderEmphasis(escapeHtml(prose)).replace(
    /\[\[formula (\d+)\]\]/g,
    (_, i) => formulas[Number(i)],
  );
}
