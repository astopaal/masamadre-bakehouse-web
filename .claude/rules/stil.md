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
  background: var(--mercan);
  color: var(--patlican);
  padding: var(--space-1) var(--space-3);
  border-radius: var(--hap);
  min-height: 44px;
}
.buton:focus-visible { outline: 3px solid var(--patlican); outline-offset: 3px; }

/* Yanlış */
#hero .btn { background: #ff8a70 !important; }
```
