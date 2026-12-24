# Tasarım sistemi

## Fikir
"Fırının tezgâhı": un beyazı zemin, koyu kabuk rengi yazı, un çuvalı damgasının mürekkep mavisi.
Akılda kalacak **tek** öğe: ekmeğin mayadan fırına yolculuğunu gösteren **fırın saati** zaman çizelgesi.
Geri kalan her şey sakin durur.

## Renkler
| Token | Hex | Kullanım |
|---|---|---|
| `--un` | `#F2F3EF` | Sayfa zemini |
| `--hamur` | `#E4DDCB` | İkincil yüzey |
| `--kabuk` | `#2A1A12` | Ana metin, koyu bölüm |
| `--kul` | `#5C524B` | İkincil metin |
| `--murekkep` | `#1F3F66` | Bağlantı, buton, odak halkası |
| `--basak` | `#D6A23E` | Yalnız dolgu ve çizgi. **Açık zeminde metin rengi olamaz** (kontrast yetersiz). |

## Tipografi
- Başlık: **Bricolage Grotesque** (el yapımı, hafif düzensiz karakter)
- Metin: **Literata** (uzun okumada rahat)
- İkisi de `latin-ext` içerir. `ğ ş ı İ` mutlaka test edilir.

## tokens.css
```css
:root {
  --un: #f2f3ef;
  --hamur: #e4ddcb;
  --kabuk: #2a1a12;
  --kul: #5c524b;
  --murekkep: #1f3f66;
  --basak: #d6a23e;

  --font-baslik: "Bricolage Grotesque Variable", sans-serif;
  --font-metin: "Literata Variable", serif;

  --step-0: clamp(1rem, 0.96rem + 0.2vw, 1.125rem);
  --step-1: clamp(1.25rem, 1.18rem + 0.35vw, 1.5rem);
  --step-2: clamp(1.56rem, 1.4rem + 0.8vw, 2.125rem);
  --step-3: clamp(2.2rem, 1.7rem + 2.4vw, 4rem);

  --space-1: 0.5rem;
  --space-2: 1rem;
  --space-3: 1.5rem;
  --space-4: 3rem;
  --space-5: clamp(4rem, 3rem + 5vw, 7rem);

  --olcu: 65ch;
  --radius: 4px;
}
```

## Yerleşim
Sola hizalı. Ortalanmış metin yalnızca tek satırlık notlarda.

Ana sayfa:
```
[Logo]                        Ekmekler  Hikâyemiz  [Sipariş ver]
+---------------------------+-----------------------------------+
| Büyük başlık              |                                   |
| Bugün/sıradaki fırın günü |   Ekmek kesiti fotoğrafı (tam)    |
| [Sipariş ver]             |                                   |
+---------------------------+-----------------------------------+
Bu hafta fırından: liste (ad, gün, gramaj, fiyat), kart ızgarası değil
Fırın saati: ●——●——————●———————●   (gerçek adım ve süreler)
Adres, saatler, iletişim
```
Mobilde tek sütun: önce fotoğraf, sonra başlık. "Sipariş ver" ilk ekranda görünür.

## Fotoğraf kuralları
- Yalnız fırının kendi fotoğrafları. Stok veya yapay zekâ üretimi ekmek görseli **kullanılmaz** (müşteri aldığı ürünü görmeli).
- Pencere ışığı, tek yönden. En az 2000 px geniş.
- Gereken çekimler: kesit, bütün somunlar, maya kavanozu, eller ve hamur, dükkân önü.
- Fotoğraf yoksa `--hamur` renkli, üzerinde "Fotoğraf eklenecek" yazan yer tutucu.

## Yapma
- Her bölüme aynı yuvarlak köşeli, gölgeli kart
- Başlık üstünde büyük harfli küçük etiket
- Kaydırdıkça her bölümde fade-in
- Başlıkta tek kelimeyi farklı renk/italik yapmak
- Süs amaçlı gradyan, buğday ikonu yağmuru

## Metin tonu
Sade, sıcak, somut. "Eşsiz lezzet yolculuğu" değil, "36 saat mayalanır, salı ve cuma çıkar" (süre örnektir; gerçeğini brief'ten al).
Butonlar eylemi söyler: "WhatsApp'tan sipariş ver".
