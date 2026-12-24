import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const ekmekler = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/ekmekler" }),
  // Yalnız ad zorunlu: ayrıntıları müşteri WhatsApp'tan sorar (docs/brief.md).
  // Bilinmeyen alan boş bırakılır, tahminle doldurulmaz.
  schema: ({ image }) =>
    z.object({
      ad: z.string(),
      ozet: z.string().max(140).optional(),
      gramaj: z.number().int().positive().optional(),
      fiyat: z.number().positive().optional(),
      gunler: z.array(z.enum(["pzt", "sal", "car", "per", "cum", "cmt", "paz"])).min(1).optional(),
      icindekiler: z.array(z.string()).min(1).optional(),
      alerjenler: z.array(z.string()).min(1).optional(),
      gorsel: image().optional(),
      gorselAlt: z.string().optional(),
      yayinda: z.boolean().default(false),
    }),
});

export const collections = { ekmekler };
