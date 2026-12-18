// Per-page "last changed" dates for the sitemap.
//
// The topic frontmatter is the only place a real date lives: it is the
// day the lesson's text last changed, and it is shown on the page as
// "Last updated". The sitemap integration can only take one global
// `lastmod`, so `serialize` is the hook that stamps each entry with its
// own date — a topic URL gets the date from its file, everything else
// is left without one rather than handed a fake build timestamp.
//
// Astro lowercases topic ids when it builds the routes, so the URL is
// the file name lowercased.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

export function topicDates(site = "https://fefe.academy") {
  const dir = join(process.cwd(), "src", "content", "topics");
  const dates = new Map();
  for (const file of readdirSync(dir)) {
    if (!file.endsWith(".md")) continue;
    const text = readFileSync(join(dir, file), "utf8");
    const m = text.match(/^updated:\s*"(\d{4}-\d{2}-\d{2})"/m);
    if (!m) continue;
    const slug = file.slice(0, -3).toLowerCase();
    dates.set(`${site}/topic/${slug}/`, m[1]);
  }
  return dates;
}
