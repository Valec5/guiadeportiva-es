import { defineCollection, z } from 'astro:content';
import { CATEGORY_SLUGS } from '../lib/categories';

const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    category: z.enum(CATEGORY_SLUGS),
    keyword: z.string(),
    seoTitle: z.string(),
    seoDescription: z.string(),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    featured: z.boolean().default(false),
    excerpt: z.string().optional(),
    // Card image. Empty until product images come from the Amazon API; cards fall back to the OG image.
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    // Product for the mobile sticky bar when the article has no "Mejor general" quick pick.
    topPick: z.string().optional(),
  }),
});

export const collections = { articles };
