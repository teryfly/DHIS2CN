import { defineCollection, z } from 'astro:content';

const featuresCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    icon: z.string(),
    order: z.number(),
    category: z.string(),
  }),
});

const casesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    organization: z.string(),
    category: z.string(),
    summary: z.string(),
    tags: z.array(z.string()),
    image: z.string().optional(),
    metrics: z.array(z.object({
      label: z.string(),
      value: z.string(),
    })).optional(),
    duration: z.string().optional(),
    publishDate: z.date().optional(),
  }),
});

export const collections = {
  features: featuresCollection,
  cases: casesCollection,
};