# Tasarım sistemi

## Fikir
"Kabaran hamur": pastel, yumuşak, oyunbaz. Kurumsal site değil, mahalle fırını.
Akılda kalacak öğe: **uyuyan hamur**. Açılışta kabarır, buzdolabında uyur, girişte gerçek bir somun olarak yuvarlanıp gelir.
Gerekçesi gerçek yapım biçimi: hamur soğukta saatlerce bekler (bkz. `brief.md`).

Ayar: ENERGY 3 / RHYTHM 2 / MOTION 2. Hedef kişi: telefondan bakıp WhatsApp'tan yazacak müşteri.

## Renkler
| Token | Hex | Kullanım |
|---|---|---|
| `--sut` | `#FFFAF5` | Sayfa zemini, menü |
| `--patlican` | `#3B1F3A` | Ana metin, odak halkası |
| `--patlican-acik` | `#694866` | İkincil metin, fırın çizimi |
| `--mercan` | `#FF8A70` | **Yalnız sipariş butonu** ve çizimlerde yanak. Üstündeki yazı `--patlican` (beyaz yazı okunmaz). |
| `--tereyagi` | `#FFE59E` | Giriş, tam buğdaylı |
| `--seftali` | `#FFD0B8` | Cevizli, fırın saati daireleri |
| `--fistik` | `#D3E8BD` | Karışık tahıllı |
| `--leylak` | `#DFD3F7` | Çavdarlı, açılış, footer |
| `--un` `--hamur` `--kabuk` `--kabuk-koyu` `--cavdar` | | Çizimler (pastel renkler de çizimde kullanılabilir) |

Her ekmeğin kendi rengi vardır. Yeni ekmek eklenince `BreadCard.astro` içindeki `renkler` listesine rengi,
`BreadArt.astro` içine çizimi eklenir; eklenmezse kart nötr `--un` rengiyle ve sade somunla çıkar. İki yazı rengi de bütün pastellerde en az 4,5:1 kontrast verir.
`--patlican-acik` mercan üstünde kullanılmaz (3,4:1).

## Tipografi
- Tek font: **Nunito**. Başlıkta 900, butonda 800, metinde 500. Uçları hamur gibi yuvarlak, küçük boyda rahat okunur.
- Yeni font seçerken `latin-ext` dosyasının olması yetmez: `ğ Ğ ş Ş İ` harfleri fontta gerçekten var mı bakılır
  (Fredoka bu yüzden elendi).

## tokens.css
```css
:root {
  --sut: #fffaf5;
  --patlican: #3b1f3a;
  --patlican-acik: #694866;
  --mercan: #ff8a70;

  --tereyagi: #ffe59e;
  --seftali: #ffd0b8;
  --fistik: #d3e8bd;
  --leylak: #dfd3f7;

  --un: #fff3dc;
  --hamur: #f3d6a2;
  --kabuk: #d98f4e;
  --kabuk-koyu: #a85f35;
  --cavdar: #7d4f3f;

  --font-baslik: "Nunito Variable", sans-serif;
  --font-metin: "Nunito Variable", sans-serif;

  --step-0: clamp(1.0625rem, 1.02rem + 0.2vw, 1.1875rem);
  --step-1: clamp(1.3rem, 1.22rem + 0.4vw, 1.6rem);
  --step-2: clamp(2rem, 1.7rem + 1.5vw, 3.25rem);
  --step-3: clamp(2.5rem, 1.7rem + 3.6vw, 4.75rem);

  --space-1: 0.5rem;
  --space-2: 1rem;
  --space-3: 1.5rem;
  --space-4: 3rem;
  --space-5: clamp(4rem, 3rem + 5vw, 7rem);

  --olcu: 60ch;
  --menu: 4rem;

  --kose: 1.5rem;
  --kose-buyuk: clamp(2.5rem, 1.5rem + 5vw, 6rem);
  --hap: 100vmax;
}
```

## Köşeler
- `--hap`: buton ve menü
- `--kose-buyuk`: giriş, footer ve ekmek ızgarasının dış köşeleri
- `--kose`: ızgaranın iç köşeleri, galeri fotoğraflarının alt köşeleri

## Yerleşim
Ana sayfa:
```
Açılış: uyuyan hamur kabarır, perde yukarı kalkar (2 saniyeden kısa)

(  Masa Madre        Ekmekler [Sipariş ver]  )   <- sayfayla kayan hap menü
/-----------------------------------------------\
| tereyağı sarısı                               |
| Büyük başlık                                  |
| [WhatsApp'tan sipariş ver]  (gerçek somun) |
\-----------------------------------------------/
/-----------------------\ /---------------------\
| Cevizli     ( tabak ) | | Çavdarlı  ( tabak ) |
\-----------------------/ \---------------------/   <- dördü birlikte, haç atılmış
/-----------------------\ /---------------------\      tek bir somun gibi durur
| Karışık     ( tabak ) | | Tam buğday ( tabak )|
\-----------------------/ \---------------------/
Fırın saati: beş çizim, dalgalı kesik çizgiyle bağlı (gerçek adım ve süreler)
Fırından çıkanlar: fırın ağzı gibi kemerli fotoğraflar
/---------------- leylak footer ----------------\
```
Mobilde tek sütun: önce başlık ve buton, sonra somun. "Sipariş ver" menüde hep görünür.
Menü sayfanın üstüne biner: yeni sayfanın ilk bölümü üstten `--menu` kadar boşluk bırakır.

## Hareket
- Açılış oturumda bir kez oynar. `prefers-reduced-motion` açıksa hiç görünmez.
- Üzerine gelince tabak hafifçe büyür. Sonsuz döngü ve her bölümde fade-in yok.

## Çizim ve fotoğraf
- Ekmek çizimleri düz ve bellidir, fotoğraf gibi görünmez; müşteri çizimi gerçek ürün sanmamalı.
- Çizimde ekmeğin adından çıkmayan malzeme gösterilmez.
- Ekmek kartında çizim de fotoğraf da aynı yuvarlak tabakta durur. Fotoğraf `gorsel` alanıyla eklenir, çizimin yerine geçer.
- Yalnız fırının kendi fotoğrafı: pencere ışığı, tek yönden, en az 2000 px geniş.
  Stok veya yapay zekâ üretimi ekmek fotoğrafı **kullanılmaz**.

## Yapma
- Kutulara gölge vermek (yalnız menüde var, "üstte duruyor" demektir; ekmek çizimlerinin yere düşen gölgesi serbest)
- Mercanı süs olarak kullanmak
- Başlık üstünde büyük harfli küçük etiket
- Başlıkta tek kelimeyi farklı renk/italik yapmak
- Gradyan, emoji, buğday ikonu yağmuru

## Metin tonu
Sade, sıcak, somut. "Eşsiz lezzet yolculuğu" değil, "36 saat mayalanır, salı ve cuma çıkar" (süre örnektir; gerçeğini brief'ten al).
Butonlar eylemi söyler: "WhatsApp'tan sipariş ver".
