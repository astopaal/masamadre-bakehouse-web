interface Site {
  name: string;
  kind: string;
  city: string;
  district: string;
  whatsapp: string;
  instagram: string;
  hours: string;
  mapUrl?: string;
}

export const site: Site = {
  name: "Masa Madre Bakehouse",
  kind: "Butik ekşi maya fırını",
  city: "İzmir",
  district: "Çiğli",
  whatsapp: "905535918361",
  instagram: "masamadrebakehouse.2025",
  hours: "08.00–18.00",
};

export const instagramUrl = `https://www.instagram.com/${site.instagram}/`;

export const whatsappLink = (numara: string, mesaj: string) =>
  `https://wa.me/${numara}?text=${encodeURIComponent(mesaj)}`;

export const orderUrl = whatsappLink(site.whatsapp, "Merhaba, sipariş vermek istiyorum.");
