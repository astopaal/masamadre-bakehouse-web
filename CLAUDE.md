# Masa Madre Bakehouse web sitesi

Ekşi mayalı ekmek yapan butik bir fırının tanıtım ve sipariş sitesi.
Ziyaretçi üç soruya hızla yanıt bulmalı: **Hangi ekmek var? Hangi gün çıkıyor? Nasıl sipariş veririm?**

## Önce oku
- İşletme bilgileri: @docs/brief.md
- Tasarım sistemi: @docs/tasarim.md

## Stack
- Astro (statik çıktı), TypeScript `strict`
- Düz CSS + CSS custom properties. UI kütüphanesi ve Tailwind yok.
- İçerik: Astro content collections (Markdown)
- Fontlar: `@fontsource-variable/*` ile self-host
- Sipariş: `wa.me` bağlantısı. Ödeme, üyelik, veritabanı **kapsam dışı**.

Gerekçe: İçerik az ve seyrek değişiyor. Statik site hızlı, ucuz ve saldırı yüzeyi küçük.

## Komutlar
```bash
npm run dev      # geliştirme sunucusu
npm run check    # astro check (tip ve şema denetimi)
npm run build    # üretim çıktısı: dist/
```

## Klasör yapısı
```
src/
  components/        # PascalCase.astro
  layouts/Base.astro # <html lang="tr">, meta, header, footer
  pages/             # index, ekmekler/, hikayemiz, siparis, gizlilik
  content/ekmekler/  # her ekmek bir .md
  content.config.ts  # içerik şeması
  data/site.ts       # telefon, adres, saatler (tek kaynak)
  styles/tokens.css  # renk, tipografi, boşluk
  assets/            # optimize edilecek görseller
public/              # favicon, robots.txt
```

## Değişmez kurallar
1. **Bilgi uydurma.** Fiyat, adres, saat, içerik, alerjen, hikâye yalnızca `docs/brief.md` veya kullanıcıdan gelir. Eksikse `[DOLDUR: ...]` yaz ve sonunda listele.
2. Bir iş, `npm run check` ve `npm run build` hatasız geçmeden bitmiş sayılmaz. Çıktıyı göster.
3. Yeni bağımlılık eklemeden önce nedenini yaz ve onay al.
4. Renk, font ve boşluk değerleri yalnızca `tokens.css` üzerinden kullanılır.
5. `git push` ve yayınlama yalnızca kullanıcı isteyince yapılır.

## Çalışma biçimi
- Kullanıcıyla Türkçe konuş. Kod adları İngilizce, alan terimleri (ekmek, gramaj) Türkçe kalabilir.
- 2'den fazla dosyayı etkileyen işte önce kısa plan sun.
- Her sayfayı 360 px ve 1280 px genişlikte önizlemede kontrol et.
- Sayfa bitince `tasarim-denetcisi` ve `kod-denetcisi` agent'larını çalıştır.
