---
paths:
  - "src/**/*.{astro,ts}"
---

# Kod kuralları

| Kural | Gerekçe |
|---|---|
| `any` yok; props için `interface Props` | Hatalar derlemede yakalanır |
| Varsayılan olarak istemci JavaScript'i yok | Hız; içerik statik |
| Telefon, adres, saat yalnız `src/data/site.ts` içinde | Tek yerden güncellenir |
| Bir bileşen ~150 satırı geçerse böl | Okunabilirlik |
| Görseller `astro:assets` `<Image>` ile | Boyutlandırma, yerleşim kayması önlenir |

## Bileşen örneği
```astro
---
interface Props {
  ad: string;
  gramaj: number;
  fiyat?: number;
}
const { ad, gramaj, fiyat } = Astro.props;
const tl = new Intl.NumberFormat("tr-TR", {
  style: "currency", currency: "TRY", maximumFractionDigits: 0,
});
---
<li>
  <h3>{ad}</h3>
  <p>{gramaj} g{fiyat !== undefined && `, ${tl.format(fiyat)}`}</p>
</li>
```

## İçerik şeması (`src/content.config.ts`)
```ts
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
```
`yayinda: false` varsayılandır: onaylanmamış ürün siteye düşmez. Listelerken filtrele:
```ts
const ekmekler = await getCollection("ekmekler", ({ data }) => data.yayinda);
```

## WhatsApp bağlantısı
```ts
export const whatsappLink = (numara: string, mesaj: string) =>
  `https://wa.me/${numara}?text=${encodeURIComponent(mesaj)}`;
```
