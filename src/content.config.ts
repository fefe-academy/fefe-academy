import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * Two collections, one topic each.
 *
 * A topic's body is its theory. Its problems live in a separate file,
 * named the same, so the page can put the blocks in the order the
 * course sets out: the video, the theory, the formulas, the
 * animations, the problems.
 *
 * The front matter is the contract. The build fails if a topic does
 * not satisfy it, which is what keeps 400+ pages from drifting apart
 * as they are added over the years.
 */
const topics = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/topics" }),
  schema: z.object({
    title: z.string(),
    level: z.number().int().min(1).max(5),
    subject: z.string(),
    unit: z.string(),
    order: z.number().int(),
    status: z.enum(["available", "in-production", "scripted", "planned"]),
    /** the date the lesson's text last changed, as YYYY-MM-DD */
    updated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    video: z.string().nullable().default(null),
    /** the day the video went up on YouTube, as YYYY-MM-DD. Separate from
     *  `updated` on purpose: editing the page does not move the video, and
     *  VideoObject.uploadDate must be the video's own publication date. */
    videoPublished: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().default(null),
    duration: z.string().nullable().default(null),
    cover: z.string().optional(),
    prerequisites: z.array(z.string()).default([]),
    /** the printable exercise sheet, hosted under /exercises */
    exerciseSheet: z.string().nullable().default(null),
  }),
});

/**
 * The problems, one file per topic, named the same as the topic.
 *
 * The body is the questions and their collapsible solutions. The lint
 * checks that every question has a solution.
 */
const problems = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/problems" }),
  schema: z.object({
    topic: z.string(),
  }),
});

export const collections = { topics, problems };
