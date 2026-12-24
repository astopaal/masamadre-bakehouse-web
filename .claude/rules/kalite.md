---
paths:
  - "src/**/*.astro"
---

# Erişilebilirlik, performans, SEO

## Erişilebilirlik (hedef: WCAG 2.2 AA)
- `<html lang="tr">` (Türkçe büyük/küçük harf ve ekran okuyucu için)
- Sayfada tek `h1`, başlık sırası atlanmaz
- Anlamlı görselde açıklayıcı `alt`, süs görselinde `alt=""`
- Dokunma hedefi en az 44x44 px; klavye odağı görünür
- `prefers-reduced-motion` varsa animasyon yok

## Performans (mobil Lighthouse hedefi)
- Performance, Accessibility, Best Practices, SEO ≥ 95
- LCP < 2,5 sn, CLS < 0,1
- Hero görseli `loading="eager"` ve `fetchpriority="high"`, diğerleri lazy

## SEO
Her sayfada benzersiz `title` ve `description`, canonical, Open Graph.
Ana sayfada `Bakery` yapılandırılmış verisi. Yalnız doğrulanmış alanları ekle:
```astro
---
const veri = { "@context": "https://schema.org", "@type": "Bakery", name: "Masa Madre Bakehouse" };
---
<script type="application/ld+json" set:html={JSON.stringify(veri)} />
```
