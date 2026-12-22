import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    // Shorter browser-tab and search title when the headline runs past ~60 characters with the site name.
    seoTitle: z.string().optional(),
    date: z.date(),
    summary: z.string().optional(),
    author: z.string().optional(),
    tags: z.array(z.string()).optional(),
    draft: z.boolean().optional(),
  }),
});

// Drop a file here named after an episode slug to publish its transcript.
const transcripts = defineCollection({
  type: 'content',
  schema: z.object({ episode: z.string() }),
});

// Drop a file here named after an episode slug to publish its show notes.
// Times link with ?t=<seconds>, e.g. [12:41](?t=761).
const shownotes = defineCollection({
  type: 'content',
  schema: z.object({ episode: z.string() }),
});

export const collections = { blog, transcripts, shownotes };
