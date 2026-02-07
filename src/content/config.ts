import { defineCollection, z } from 'astro:content';

const operatorSchema = z.object({
  title: z.string(),
  category: z.string(),
  description: z.string().optional(),
  related: z.array(z.string()).default([]),
});

const operatorsRu = defineCollection({
  type: 'content',
  schema: operatorSchema,
});

const operatorsEn = defineCollection({
  type: 'content',
  schema: operatorSchema,
});

export const collections = {
  'operators-ru': operatorsRu,
  'operators-en': operatorsEn,
};
