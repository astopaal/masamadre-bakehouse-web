---
name: yeni-ekmek
description: Siteye yeni ekmek veya ürün ekler ya da mevcut ürünü günceller. Kullanıcı ürün, fiyat, gün, içerik veya alerjen eklemek/değiştirmek istediğinde kullan.
---

# Yeni ekmek ekleme

1. Şu bilgileri iste, eksik olanı tahmin etme: ad, özet, gramaj, fiyat, günler, içindekiler, alerjenler, fotoğraf.
2. Dosya adı küçük harf, ASCII ve tireli: "Çavdarlı Köy" -> `cavdarli-koy.md`.
3. `src/content/ekmekler/` altına yaz:

```markdown
---
ad: "[DOLDUR]"
ozet: "[DOLDUR]"
gramaj: 750        # örnek, gerçeğiyle değiştir
gunler: ["sal", "cum"]
icindekiler: ["[DOLDUR]"]
alerjenler: ["[DOLDUR]"]
yayinda: false
---
Ekmeğin kısa hikâyesi.
```

4. `[DOLDUR]` kalmadıysa ve kullanıcı alerjenleri onayladıysa `yayinda: true` yap.
5. `npm run check && npm run build` çalıştır.
6. Değişen alanları kullanıcıya kısa bir tabloyla göster.
