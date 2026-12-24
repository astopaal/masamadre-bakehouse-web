# Başlangıç kılavuzu

## Gerekenler
- Claude desktop app, **Code** sekmesi (ücretli plan gerekir: Pro veya üstü)
- Node.js (güncel LTS): projeyi çalıştırmak için
- Git (Windows'ta Git for Windows)

## Kurulum
1. Bu klasörü bilgisayarında bir yere çıkar. `.claude` gizli klasördür (macOS: Cmd+Shift+.).
2. `docs/brief.md` içindeki `[DOLDUR]` alanlarını doldur.
3. Claude > Code sekmesi > bu klasörü seç.

## Sırayla vereceğin istekler
Her adımı ayrı ayrı ver, sonucu önizlemede kontrol et, sonra devam et.

1. > CLAUDE.md, docs ve .claude klasörünü oku. Eksik bilgileri listele, kod yazma.
2. > (Plan modunda) Astro projesini mevcut dosyaları silmeden bu klasöre kurmak için plan çıkar. tokens.css, Base layout, site.ts ve içerik şeması dahil.
3. > /sayfa-olustur ana sayfa
4. > /yeni-ekmek
5. > /sayfa-olustur ekmek listesi ve ürün detay sayfası
6. > /sayfa-olustur hikayemiz, sipariş ve gizlilik sayfaları
7. > metin-editoru, tasarim-denetcisi ve kod-denetcisi agent'larını çalıştır, bulguları birleştir.
8. > /yayin-oncesi

## Yayınlama
Statik çıktı (`dist/`) Cloudflare Pages, Netlify veya Vercel'e konabilir.
Ticari kullanım koşullarını ve ücretleri seçmeden önce ilgili sitede kontrol et.

## Sorun giderme
- Kurallar uygulanmıyorsa Claude'a hangi talimat dosyalarını yüklediğini sor.
- `paths` içeren kurallar yalnız eşleşen dosyalar okunduğunda devreye girer.
- CLAUDE.md talimattır, zorlayıcı kilit değildir. Kesin yasaklar `settings.json` içindeki izinlerle uygulanır.
