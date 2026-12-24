export interface Adim {
  ad: string;
  aciklama: string;
  /** Süresi bilinmeyen adımda boş kalır. */
  saat?: { enAz: number; enCok: number };
}

// Kaynak: docs/brief.md, "Yapım (fırın saati)".
export const firinSaati: Adim[] = [
  {
    ad: "Ekşi maya hazırlanır",
    aciklama: "Beslenen maya hacmi artıp kabarcıklanınca kullanılır. Süre ortam sıcaklığına göre değişir.",
    saat: { enAz: 3, enCok: 12 },
  },
  {
    ad: "Hamur yoğrulur",
    aciklama: "Un, su, aktif maya ve tuz karıştırılır; gerekirse hamur katlanır.",
  },
  {
    ad: "Şekil verilir",
    aciklama: "Hamur şekillendirilip mayalama sepetine konur.",
  },
  {
    ad: "Buzdolabında bekler",
    aciklama: "3–5 °C'de yavaşça mayalanmaya devam eder.",
    saat: { enAz: 3, enCok: 16 },
  },
  {
    ad: "Soğukken pişer",
    aciklama: "Dolaptan çıkar, önceden ısıtılmış fırına girer.",
  },
];
