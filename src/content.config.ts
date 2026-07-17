import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const shared = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  modified: z.coerce.date().optional(),
  cover: z.string().optional(),
  highlight: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
  tags: z.array(z.string()).default([]),
  category: z.string().default("未分类"),
  author: z.string().default("Sakurairo"),
  featured: z.boolean().default(false),
  sticky: z.number().default(0),
  draft: z.boolean().default(false),
});

const shuoshuo = z.object({
  title: z.string().default("说说"),
  date: z.coerce.date(),
  mood: z.string().default("日常"),
  tags: z.array(z.string()).default([]),
  link: z.string().url().optional(),
  draft: z.boolean().default(false),
});

export const collections = {
  blog: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
    schema: shared,
  }),
  pages: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/pages" }),
    schema: shared,
  }),
  shuoshuo: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/shuoshuo" }),
    schema: shuoshuo,
  }),
};
