import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// The "posts" collection reads every .md / .mdx file inside the top-level
// `posts/` folder. Write drafts anywhere in your Obsidian vault; move a file
// into `posts/` when it's ready to publish.
const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    pubDate: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
