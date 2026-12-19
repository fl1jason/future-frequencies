import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Journal articles: one Markdown file per article in src/content/journal/.
// The file name becomes the URL: sound-matters.md -> /journal/sound-matters
// Files starting with an underscore (e.g. _template.md) are ignored.
const journal = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/journal' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.string(),
      date: z.coerce.date(),
      excerpt: z.string(),
      image: image(),
      imageAlt: z.string(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { journal };
