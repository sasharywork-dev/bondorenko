import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog posts: src/content/blog/<locale>/<slug>.md. The same slug in both folders = translations.
const blog = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    /** Shown with a "draft" label and noindex until the copy is reviewed. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
