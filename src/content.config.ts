import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const ekmekler = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/ekmekler" }),
  schema: ({ image }) =>
    z.object({
      ad: z.string(),
      ozet: z.string().max(140),
      gramaj: z.number().int().positive(),
      fiyat: z.number().positive().optional(),
      gunler: z.array(z.enum(["pzt", "sal", "car", "per", "cum", "cmt", "paz"])).min(1),
      icindekiler: z.array(z.string()).min(1),
      alerjenler: z.array(z.string()).min(1),
      gorsel: image().optional(),
      gorselAlt: z.string().optional(),
      yayinda: z.boolean().default(false),
    }),
});

export const collections = { ekmekler };
