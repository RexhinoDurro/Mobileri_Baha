import type { Text } from "./categories";

/**
 * Photos that are not category or project photos. Mobileri Baha's photos are all from its
 * Instagram posts (photos/MANIFEST.md); most are upright phone photos (1080x1440), so the home
 * opening uses the "portraits" variant. There is no photo of the shop: the "where to find us"
 * block shows one of their rooms, and the About page has no showroom row.
 * TODO(client): a photo of the shop front at Pallati Ana (and of the workshop, if they have one).
 */
export type Photo = { src: string; alt: Text; focus?: string };

/** Home opening. Which variant shows is `config.hero` (src/content/config.ts). */
export const hero = {
  /** Used by the "split" and "wide" variants and the share image. */
  photo: { src: "/photos/projects/DZH07lOobWV.webp", alt: { sq: "Kuzhinë me dollapë blu të errët dhe me ngjyrë druri, me vitrinë xhami dhe raft për verëra", en: "A kitchen with dark blue and wood-look cabinets, a glass display cabinet and a wine rack" }, focus: "50% 50%" } as Photo,
  category: "kuzhina" as string | null,
  /** "portraits": three upright photos, three rooms (none repeated in the home grids below). */
  portraits: [
    { src: "/photos/projects/DZH07lOobWV.webp", alt: { sq: "Kuzhinë me dollapë blu të errët dhe me ngjyrë druri, me vitrinë xhami dhe raft për verëra", en: "A kitchen with dark blue and wood-look cabinets, a glass display cabinet and a wine rack" }, focus: "50% 50%" },
    { src: "/photos/work/bedroom-glass-wardrobe-13.webp", alt: { sq: "Dhomë gjumi me krevat të veshur bezhë dhe garderobë me dyer xhami të errët", en: "A bedroom with a beige upholstered bed and a wardrobe with smoked-glass doors" }, focus: "50% 55%" },
    { src: "/photos/work/living-tv-wall-09.webp", alt: { sq: "Dhomë ndenjeje me mur televizori me motiv mermeri të zi dhe kuzhinë me ngjyrë druri në sfond", en: "A living room with a black marble-look TV wall and a wood-look kitchen behind" }, focus: "50% 45%" },
  ] as Photo[],
};

/** The shop. */
export const shop = {
  /** No shop photo exists yet: one of their finished rooms stands in the "where to find us" block. */
  front: { src: "/photos/work/kitchen-cream-classic-05.webp", alt: { sq: "Kuzhinë në formë L me dyer krem me kornizë, një nga punimet tona", en: "An L-shaped kitchen with cream framed doors, one of our jobs" }, focus: "50% 55%" } as Photo,
  showroom: [] as Photo[],
  workshop: [] as Photo[],
};

/** Optional photo per process step on the How-we-work page (same order as `process.steps`); null = text only. */
export const processPhotos: (Photo | null)[] = [null, null, null, null];

/** True when a photo is a stock placeholder (drives the "illustrative" notes). */
export function isStock(src: string) {
  return src.includes("/stock/");
}
