/**
 * Render the maths inside a plain string to HTML, at build time.
 *
 * The quiz options come from the lesson text, which uses $...$ for
 * inline maths. The page already ships katex's stylesheet (Base.astro
 * imports it) and the lessons themselves are rendered by rehype-katex,
 * so an option containing $v = f\lambda$ must look the same as the same
 * sentence in the lesson. Everything that is not maths is escaped.
 */
import katex from "katex";

const escapeHtml = (s) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export function renderMath(text) {
  const s = String(text ?? "");
  const parts = s.split(/(\$[^$]*\$)/g);
  let out = "";
  for (const part of parts) {
    if (!part) continue;
    if (part.length > 2 && part.startsWith("$") && part.endsWith("$")) {
      try {
        out += katex.renderToString(part.slice(1, -1), {
          throwOnError: false,
          displayMode: false,
        });
      } catch {
        out += escapeHtml(part);
      }
    } else {
      out += escapeHtml(part);
    }
  }
  return out;
}
