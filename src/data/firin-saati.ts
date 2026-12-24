export type Cizim = "kavanoz" | "kase" | "sepet" | "buzdolabi" | "firin";

export interface Adim {
  ad: string;
  cizim: Cizim;
  aciklama: string;
  /** Süresi bilinmeyen adımda boş kalır. */
  saat?: { enAz: number; enCok: number };
}

// Kaynak: docs/brief.md, "Yapım (fırın saati)".
export const firinSaati: Adim[] = [
  {
    ad: "Ekşi maya hazırlanır",
    cizim: "kavanoz",
    aciklama: "Beslenen maya hacmi artıp kabarcıklanınca kullanılır. Serin ortamda daha uzun sürer.",
    saat: { enAz: 3, enCok: 12 },
  },
  {
    ad: "Hamur yoğrulur",
    cizim: "kase",
    aciklama: "Un, su, aktif maya ve tuz karıştırılır; gerekirse hamur katlanır.",
  },
  {
    ad: "Şekil verilir",
    cizim: "sepet",
    aciklama: "Hamur şekillendirilip mayalama sepetine konur.",
  },
  {
    ad: "Buzdolabında bekler",
    cizim: "buzdolabi",
    aciklama: "3–5 °C'de yavaşça mayalanmaya devam eder. Süre yaklaşıktır.",
    saat: { enAz: 3, enCok: 16 },
  },
  {
    ad: "Soğukken pişer",
    cizim: "firin",
    aciklama: "Dolaptan çıkar, önceden ısıtılmış fırına girer.",
  },
];
