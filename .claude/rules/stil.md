---
paths:
  - "src/**/*.{astro,css}"
---

# Stil kuralları
- Sabit hex veya font adı yazma; `tokens.css` değişkenlerini kullan. (Tutarlılık)
- Mobil önce; yalnız `min-width` media query. (Tek yönlü, öngörülebilir kaskad)
- `!important` ve ID seçici yok. (Özgüllük savaşını önler)
- Metin sütunu en fazla `var(--olcu)`. (Okunabilirlik)
- Bölüm boşluğunu yalnız bölüm kapsayıcısı verir. (Çakışan margin olmaz)

```css
/* Doğru */
.buton {
  background: var(--murekkep);
  color: var(--un);
  padding: var(--space-1) var(--space-3);
  border-radius: var(--radius);
  min-height: 44px;
}
.buton:focus-visible { outline: 3px solid var(--murekkep); outline-offset: 3px; }

/* Yanlış */
#hero .btn { background: #1f3f66 !important; }
```
