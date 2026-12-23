// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeLessonText from "./scripts/rehype-lesson-text.mjs";
import { topicDates } from "./scripts/sitemap-dates.mjs";

// Read the topic dates once at config load rather than once per URL.
const TOPIC_DATES = topicDates();

/**
 * FEFE Academy — a static site. Every page is HTML and CSS, so it is
 * fast on a phone, free to host, and works with JavaScript switched
 * off except for the search box and the video facade.
 *
 * https://astro.build/config
 */
export default defineConfig({
  site: "https://fefe.academy",
  // GitHub Pages serves a directory index at the trailing-slash URL,
  // so the links and the files agree and there is no redirect on
  // every page view.
  trailingSlash: "always",
  build: { format: "directory" },
  vite: {
    plugins: [tailwindcss()],
  },
  // The sitemap picks up every route automatically, so a new subject or
  // level appears in it without anyone remembering to add it.
  //
  // Three groups are kept out on purpose:
  //  - `/search/` and `/account/` carry `noindex`; a sitemap should never
  //    list a URL whose own page says "do not index".
  //  - `/level/N/` and `/path/*/` are 301 redirects now. @astrojs/sitemap
  //    emits redirect routes like any page, but a sitemap entry should be
  //    a 200 — listing a redirect is a crawl error waiting to happen.
  integrations: [
    sitemap({
      filter: (page) =>
        !/fefe\.academy\/(search|account)\/$/.test(page) &&
        !/fefe\.academy\/(level\/\d+|path\/[a-z]+)\/$/.test(page),
      // Each topic URL carries the day its lesson text last changed,
      // read from the frontmatter. Pages with no real date are left
      // undated rather than stamped with the build time, which would
      // tell a crawler every page changed on every deploy.
      serialize(item) {
        const d = TOPIC_DATES.get(item.url);
        return d ? { ...item, lastmod: new Date(`${d}T00:00:00Z`).toISOString() } : item;
      },
    }),
  ],
  markdown: {
    // The maths is rendered at build time with remark-math and
    // rehype-katex, so a formula is HTML and CSS in the page: no
    // client-side maths library, no flash of an unstyled formula, and
    // the formula text is in the page source for the search index.
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex, rehypeLessonText],
  },
});
