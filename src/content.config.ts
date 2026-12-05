import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const faq = z.object({
  question: z.string(),
  answer: z.string(),
});

const servicios = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/servicios' }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string(),
    metaDescription: z.string(),
    h1: z.string(),
    updatedAt: z.coerce.date().optional(),
    keywords: z.array(z.string()),
    intro: z.string(),
    platforms: z.array(z.string()).default([]),
    highlights: z.array(z.object({ label: z.string(), value: z.string() })).length(3),
    faqs: z.array(faq),
    relatedServices: z.array(z.string()).default([]),
    order: z.number().default(50),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string(),
    metaDescription: z.string(),
    h1: z.string(),
    intro: z.string(),
    author: z.enum(['fernando-peralta']),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date(),
    heroImage: z.string(),
    heroImageAlt: z.string(),
    heroImageCredit: z.string().optional(),
    category: z.string(),
    recognition: z.enum(['nasa-space-apps-cdmx-2026']).optional(),
    relatedService: z.string(),
    relatedServices: z.array(z.string()).default([]),
    faqs: z.array(faq).min(3),
    cta: z.object({
      title: z.string(),
      description: z.string(),
      label: z.string(),
    }),
  }),
});

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    service: z.string(),
    placeholder: z.boolean().default(true),
  }),
});

export const collections = { servicios, blog, proyectos };
