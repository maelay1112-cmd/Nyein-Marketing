import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Files that start with "_" are templates and are not published.
const blog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string().max(65),
    description: z.string().min(70).max(165),
    topic: z.string(),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    /** slug of the service page this article should link to */
    service: z.string(),
    related: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const portfolio = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/portfolio' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      metaTitle: z.string().max(65),
      description: z.string().min(70).max(165),
      summary: z.string(),
      order: z.number(),
      service: z.string(),
      /** "sample" shows a clear label. Switch to "client" only for real, approved work. */
      status: z.enum(['sample', 'client']),
      business: z.string(),
      client: z.string().optional(),
      period: z.string().optional(),
      deliverables: z.array(z.string()),
      /** Real screenshots: put files in src/assets/portfolio and reference them here. */
      screenshots: z.array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() })).default([]),
      /** Link to a report, e.g. /reports/audit.pdf placed in public/reports */
      report: z.string().optional(),
      /** Measured results, each with its source, e.g. "Search Console, Jan to Mar" */
      results: z.array(z.object({ label: z.string(), value: z.string(), source: z.string() })).default([]),
    })
    .refine((d) => d.status === 'client' || d.results.length === 0, {
      message: 'Sample projects cannot show results.',
    }),
});

export const collections = { blog, portfolio };
