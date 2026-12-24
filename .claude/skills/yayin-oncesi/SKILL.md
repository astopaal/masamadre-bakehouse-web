---
name: yayin-oncesi
description: Yayına çıkmadan önce siteyi baştan sona denetler.
disable-model-invocation: true
---

# Yayın öncesi kontrol
Her maddeyi GEÇTİ / KALDI ve kanıtıyla raporla. Kontrol edemediğine GEÇTİ yazma.

- [ ] `npm run check` ve `npm run build` hatasız
- [ ] `grep -rn "DOLDUR" src dist` boş
- [ ] Yayındaki her ürünün içindekiler ve alerjeni kullanıcı onaylı
- [ ] Telefon, WhatsApp ve harita bağlantıları doğru (kullanıcı gerçek telefonda dener)
- [ ] 360 px'te yatay kaydırma yok
- [ ] Klavye ile tüm bağlantılara ulaşılıyor
- [ ] Mobil Lighthouse skorları (çalıştıramıyorsan kullanıcıdan iste)
- [ ] title, description, OG görseli, sitemap, robots.txt, favicon, 404 sayfası
- [ ] `/gizlilik` yayında ve hukukçu onaylı

KALDI varsa yayınlama; düzeltme listesini ver.
