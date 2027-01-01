import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const coordinatesSchema = z.object({
  lat: z.number().finite().min(-90).max(90),
  lng: z.number().finite().min(-180).max(180),
}).strict();

export const waterfallContentSchema = z.object({
  slug: z.string().min(1),
  catalogOrder: z.number().int().nonnegative(),
  name: z.string().min(1),
  aliases: z.array(z.string()),
  areaGroup: z.string().nullable(),
  block: z.string().nullable(),
  region: z.string().nullable(),
  heightFt: z.number().finite().nonnegative().nullable(),
  river: z.string().nullable(),
  bestMonths: z.string().nullable(),
  bestSeason: z.string().nullable(),
  distanceFromHub: z.string().nullable(),
  nearbyNotes: z.array(z.string()),
  entryFee: z.string().nullable(),
  roadCondition: z.string().nullable(),
  difficulty: z.string().nullable(),
  coordinates: coordinatesSchema.nullable(),
  youtubeId: z.string().nullable(),
  heroClipUrl: z.string().nullable(),
  coverImage: z.string().nullable(),
  gallery: z.array(z.string()),
  description: z.string().nullable(),
  tips: z.array(z.string()),
  sources: z.array(z.string()),
}).strict();

export type WaterfallContent = z.infer<typeof waterfallContentSchema>;

const waterfalls = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/waterfalls' }),
  schema: waterfallContentSchema,
});

export const collections = { waterfalls };
