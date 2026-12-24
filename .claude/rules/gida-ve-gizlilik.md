# Gıda bilgisi ve gizlilik

## Gıda bilgisi
- Alerjen ve içindekiler bilgisi tahmin edilmez. Yanlış bilgi müşteriye zarar verebilir.
- Gramaj, fiyat, günler, içindekiler ve alerjen sitede zorunlu değildir; müşteri WhatsApp'tan sorar (kullanıcı kararı, 2026-12-24). Siteye yazılacaksa önce kullanıcı onaylar.
- Ürün listesinde, alerjisi olanın sipariş vermeden önce sorması gerektiği her zaman görünür.
- "Glütensiz", "sağlıklı", "katkısız", "sindirimi kolay" gibi iddialar kullanıcı belge/onay vermeden yazılmaz.

## Gizlilik (KVKK)
- v1'de iletişim formu, analitik, reklam pikseli ve üçüncü taraf gömme **yok**. Böylece toplanan veri ve çerez ihtiyacı en aza iner.
- Harita gömülmez; harita bağlantısı verilir. Fontlar self-host edilir.
- `/gizlilik` sayfasında aydınlatma metni bulunur (WhatsApp ve telefonla sipariş de kişisel veri içerir).
- Aydınlatma metni ile açık rıza **ayrı** metinlerdir; "okudum, kabul ediyorum" kutusuyla birleştirilmez.
- Metin taslaktır: yayından önce hukukçu onayı gerekir. Sayfaya uydurma unvan veya madde yazma.
- Analitik ya da form eklenecekse önce kullanıcıya KVKK etkisini anlat.

## Sır yönetimi
- API anahtarı ve parola repoya girmez; `.env` `.gitignore` içindedir.
