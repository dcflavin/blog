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
    // --- Wrong Models Only newspaper design fields (all optional) ---
    // A short italic standfirst shown under the headline.
    dek: z.string().optional(),
    // Section/beat, e.g. "Probability", "Climate", "Methods". Drives the
    // red kicker label and section grouping.
    category: z.string().default('Notebook'),
    // The kind of piece, e.g. "Interactive", "Data deep-dive", "Explainer".
    kind: z.string().optional(),
    // Estimated read time, e.g. "8 min".
    readTime: z.string().optional(),
    // Tags shown in the "Filed under" row.
    tags: z.array(z.string()).default([]),
    // Mark the single lead story on the broadsheet home page.
    featured: z.boolean().default(false),
    // The thread/spiral this piece belongs to (ties first-pass -> deep dive ->
    // project together), e.g. "Ocean heat".
    thread: z.string().optional(),
  }),
});

export const collections = { posts };
