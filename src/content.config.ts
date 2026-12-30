import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { BREAKUP_CLUSTERS } from './config/breakup-clusters';

const faqSchema = z.object({
  question: z.string(),
  answer: z.string(),
  elaboration: z.string().optional(),
});

const coverSchema = z.object({
  src: z.string(),
  alt: z.string(),
  credit: z.string(),
  creditUrl: z.string().url(),
  photoUrl: z.string().url(),
  /** Photo library named in the caption. Leave out for Unsplash. */
  source: z.string().optional(),
});

const breakupBlog = defineCollection({
  loader: glob({ pattern: '*/*.{md,mdx}', base: './src/content/breakup-blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    locale: z.enum(['en', 'es', 'fr', 'de', 'pt', 'pl', 'ro', 'nl', 'it', 'ko']).default('en'),
    translationKey: z.string(),
    trackingSlug: z.string().optional(),
    cover: coverSchema.optional(),
    faq: z.array(faqSchema).optional(),
    cluster: z.enum(BREAKUP_CLUSTERS),
    role: z.enum(['pillar', 'satellite', 'commercial']),
    primaryQuery: z.string(),
    relatedKeys: z.array(z.string()).optional(),
  }),
});

const byHeartBlog = defineCollection({
  loader: glob({ pattern: '*.{md,mdx}', base: './src/content/by-heart-blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.string().default('Habits & attention'),
    author: z.string().default('By Heart Team'),
    faq: z.array(faqSchema).optional(),
    cover: coverSchema.optional(),
  }),
});

export const collections = {
  'breakup-blog': breakupBlog,
  'by-heart-blog': byHeartBlog,
};
