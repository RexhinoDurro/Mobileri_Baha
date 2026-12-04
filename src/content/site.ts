/**
 * Business facts in one place: Mobileri Baha, Astir, Tiranë. Sources (read 4 Dec 2026): the
 * Google Maps listing, Instagram @mobileri_baha, TikTok @mobilje_me_porosi1 and the store's job
 * ad (njoftimeplus.com); see /home/claude/mobileri/baha/FACTS.md. Unknown values stay null.
 */
export type SocialId = "instagram" | "facebook" | "tiktok" | "pinterest" | "youtube" | "x" | "threads";

export const site = {
  /** As on the logo and Instagram ("MOBILERI_BAHA"). */
  name: "Mobileri Baha",
  /** Name on Google Maps. */
  legalName: "Mobileri Baha",

  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://mobileribaha.direktmarketing.dev",

  contact: {
    phoneDisplay: "+355 68 677 6206",
    phoneHref: "tel:+355686776206",
    // TODO(client): confirm that this number is on WhatsApp (not stated publicly; same number as the phone).
    whatsapp: "355686776206",
    // TODO(client): no public email found.
    email: null as string | null,
  },

  address: {
    // Google Maps: Pallati "Ana", Shkalla 3, Kati 0, Rruga Loni Ligori, Tiranë 1061.
    street: "Rruga Loni Ligori",
    area: "Astir" as string | null,
    city: "Tiranë",
    postalCode: "1061" as string | null,
    country: "AL",
    lat: 41.3355005,
    lng: 19.7821039,
  },

  /** Google Maps: Monday to Saturday 09:00-17:00, Sunday closed. */
  hours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "09:00", closes: "17:00" },
  ] as { days: string[]; opens: string; closes: string }[],

  /** Google shows 5.0 from a single rating without text (Dec 2026): too few to show, so null. */
  google: {
    rating: null as number | null,
    reviewCount: null as number | null,
    mapsUrl: "https://www.google.com/maps/place/data=!4m2!3m1!1s0x135031c0916c12c9:0xfd037c056efb90e7",
    embedUrl: "https://www.google.com/maps?q=41.3355005,19.7821039&z=16&output=embed",
  },

  socials: [
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/mobileri_baha/", handle: "@mobileri_baha" },
    { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@mobilje_me_porosi1", handle: "@mobilje_me_porosi1" },
  ] as { id: SocialId; label: string; href: string; handle: string }[],

  // TODO(client): NIPT not found.
  registration: null as string | null,
};

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${site.contact.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}

export function social(id: SocialId) {
  return site.socials.find((s) => s.id === id) ?? null;
}

/** Street, area and city on one line. */
export function addressLine() {
  return [site.address.street, site.address.area, site.address.city].filter(Boolean).join(", ");
}
