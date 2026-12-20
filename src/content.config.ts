import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

// Frontmatter dates are written loosely ("2017-2-9", "2018-05-05 7:46",
// "2021-10-10 19:46") and are read as UTC, as the old site did.
const DATE_RE = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{2}))?/;
const utcDate = z.union([z.string(), z.date()]).transform((value, ctx) => {
  if (value instanceof Date) return value;
  const m = DATE_RE.exec(value.trim());
  if (!m) {
    ctx.addIssue({ code: "custom", message: `Unrecognized date: ${value}` });
    return z.NEVER;
  }
  const [, y, mo, d, h = "0", mi = "0"] = m;
  return new Date(Date.UTC(+y, +mo - 1, +d, +h, +mi));
});

const articles = defineCollection({
  // Each article lives in contents/articles/<slug>/index.md, and is served at
  // /articles/<slug>/.
  loader: glob({
    base: "./contents/articles",
    pattern: "*/index.md",
    generateId: ({ entry }) => entry.split("/")[0],
  }),
  schema: z.object({
    title: z.string(),
    date: utcDate,
    author: z.string().optional(),
    summary: z.string().optional(),
  }),
});

export const collections = { articles };
