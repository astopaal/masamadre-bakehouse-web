const gunAdlari = {
  pzt: "pazartesi",
  sal: "salı",
  car: "çarşamba",
  per: "perşembe",
  cum: "cuma",
  cmt: "cumartesi",
  paz: "pazar",
} as const;

export type Gun = keyof typeof gunAdlari;

const haftaSirasi = Object.keys(gunAdlari) as Gun[];

/** Tekrarları atar ve günleri pazartesiden başlayarak sıralar. */
export const siraliGunAdlari = (gunler: readonly Gun[]) =>
  haftaSirasi.filter((gun) => gunler.includes(gun)).map((gun) => gunAdlari[gun]);

export const gunMetni = (gunler: readonly Gun[]) =>
  new Intl.ListFormat("tr").format(siraliGunAdlari(gunler));
