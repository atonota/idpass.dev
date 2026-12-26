// Content collections. Every record is one folder under src/content/<collection>/<id>/:
// record.json holds the shared fields (id, type, owner, relations, structured lists) and one
// Markdown file per locale (de-DE.md, en-GB.md, tr-TR.md) holds that translation's title, summary,
// address part, status and body.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const BASE = './src/content';

const records = defineCollection({
  loader: glob({ pattern: '*/*/record.json', base: BASE, generateId: ({ entry }) => entry.replace(/\/record\.json$/, '') }),
  schema: z
    .object({
      id: z.string().regex(/^[a-z0-9_-]+$/),
      type: z.enum(['page', 'product', 'service', 'solution', 'customer_story', 'resource', 'job']),
      owner: z.string().min(1),
      order: z.number().optional(),
      parent: z.string().optional(),
      kind: z.string().optional(),
      status: z.enum(['ready', 'progress', 'planned']).optional(),
      // Sample content (src/lib/demo.mjs): demo_whole leaves the whole record out of every build.
      demo: z.boolean().optional(),
      demo_whole: z.boolean().optional(),
      product_ids: z.array(z.string()).optional(),
      service_ids: z.array(z.string()).optional(),
      solution_ids: z.array(z.string()).optional(),
      capability_ids: z.array(z.string()).optional(),
    })
    .passthrough(),
});

const texts = defineCollection({
  loader: glob({ pattern: '*/*/*.md', base: BASE, generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    title: z.string().min(1),
    nav: z.string().optional(),
    summary: z.string().min(1),
    path: z.string().optional(),
    slug: z.string().optional(),
    status: z.enum(['draft', 'published']),
    demo: z.boolean().optional(),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    /** Last change set by hand (YYYY-MM-DD); without it the page date comes from git (src/lib/dates.mjs). */
    updated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    location: z.string().optional(),
    employment: z.string().optional(),
  }),
});

export const collections = { records, texts };
