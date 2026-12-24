---
name: yeni-ekmek
description: Siteye yeni ekmek veya ürün ekler ya da mevcut ürünü günceller. Kullanıcı ürün, fiyat, gün, içerik veya alerjen eklemek/değiştirmek istediğinde kullan.
---

# Yeni ekmek ekleme

1. Yalnız ad zorunlu. Özet, gramaj, fiyat, günler, içindekiler, alerjenler ve fotoğraf isteğe bağlı: kullanıcı vermediyse alanı hiç yazma, tahmin etme. Müşteri bu ayrıntıları WhatsApp'tan sorar.
2. Dosya adı küçük harf, ASCII ve tireli: "Çavdarlı Köy" -> `cavdarli-koy.md`.
3. `src/content/ekmekler/` altına yaz:

```markdown
---
ad: "Çavdarlı Köy"
yayinda: false
# İsteğe bağlı, yalnız kullanıcının verdiği değerle:
# ozet (en fazla 140 karakter), gramaj (sayı), fiyat (sayı),
# gunler (["sal", "cum"] gibi), icindekiler ve alerjenler (metin listesi)
---
```

4. Kullanıcı ürünün yayına girmesini istediyse `yayinda: true` yap. İçindekiler veya alerjen yazıldıysa önce kullanıcı onayı al.
5. `npm run check && npm run build` çalıştır.
6. Değişen alanları kullanıcıya kısa bir tabloyla göster.
