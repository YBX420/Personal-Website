import { defineCollection, z } from 'astro:content';

const pages = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    updated: z.string().optional(),
    weight: z.number().optional()
  })
});

export const collections = { pages };

