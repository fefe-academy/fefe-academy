// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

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
  integrations: [sitemap()],
  markdown: {
    // The maths is rendered at build time with remark-math and
    // rehype-katex, so a formula is HTML and CSS in the page: no
    // client-side maths library, no flash of an unstyled formula, and
    // the formula text is in the page source for the search index.
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
});
