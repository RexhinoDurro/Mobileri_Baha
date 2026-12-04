import type { Locale } from "@/i18n/config";

/**
 * Product categories of Mobileri Baha, from the store's Instagram posts (Oct 2025 - Oct 2026):
 * kitchens (10 posts), bedrooms incl. one child's room (7), wardrobes (5), living rooms with TV
 * walls and a glass display cabinet (4). One office post was left out (a single photo).
 * No options, materials or FAQs: the store has not stated any (captions not read yet).
 * TODO(client): which materials and finishes they use; measuring, delivery, warranty.
 * The page gallery is built from the projects with this category (src/content/projects.ts).
 */
export type Text = { sq: string; en: string };
type List = { sq: string[]; en: string[] };

export type Category = {
  /** URL segment: lowercase Albanian, hyphens ("kuzhina", "dhoma-gjumi"). */
  slug: string;
  /** Plural name: tile, H1, filter chip, form choice ("Kuzhina" / "Kitchens"). */
  title: Text;
  /** Singular, for one project's caption ("Kuzhinë, Astir" / "Kitchen, Astir"). */
  item: Text;
  /** <title> and description lead: the search phrase ("Kuzhina me porosi në Tiranë"). */
  seoTitle: Text;
  /** One line under the tile (4-10 words). */
  short: Text;
  /** One or two sentences under the H1, from facts. */
  intro: Text;
  /** Tile and page-opening photo (landscape 4:3 preferred; portrait works). */
  photo: string;
  photoAlt: Text;
  /** Focal point for the crop, e.g. "50% 60%". */
  focus?: string;
  /** "You choose": what the customer picks, ONLY as the store states it. Empty hides the block. */
  options: { k: Text; v: Text }[];
  /** "What to send us": overrides the dictionary's three generic items for this category. */
  send?: List;
  /** Extra photos besides the category's projects (e.g. showroom displays of this category). */
  gallery: { src: string; alt: Text; focus?: string }[];
  /** Only questions with a known answer; fewer than 3 hides the block. */
  faqs: { q: Text; a: Text }[];
};

export const categories: Category[] = [
  {
    slug: "kuzhina",
    title: { sq: "Kuzhina", en: "Kitchens" },
    item: { sq: "Kuzhinë", en: "Kitchen" },
    seoTitle: { sq: "Kuzhina me porosi në Tiranë", en: "Made-to-order kitchens in Tirana" },
    short: { sq: "Në formë L, në U dhe në linjë, me dollapë deri në tavan.", en: "L-shaped, U-shaped and straight, with cabinets up to the ceiling." },
    intro: {
      sq: "Kuzhina me porosi, sipas masave të banesës suaj. Fotot më poshtë janë nga kuzhinat që kemi montuar në Tiranë.",
      en: "Kitchens made to order, to the measurements of your home. The photos below are kitchens we have fitted in Tirana.",
    },
    photo: "/photos/projects/DU3rvpoiA9W.webp",
    photoAlt: { sq: "Kuzhinë në formë U me dollapë me ngjyrë druri dhe rafte të hapura anash", en: "A U-shaped kitchen with wood-look cabinets and open shelves at the side" },
    focus: "50% 55%",
    options: [],
    gallery: [],
    faqs: [],
  },
  {
    slug: "dhoma-gjumi",
    title: { sq: "Dhoma gjumi", en: "Bedrooms" },
    item: { sq: "Dhomë gjumi", en: "Bedroom" },
    seoTitle: { sq: "Dhoma gjumi me porosi në Tiranë", en: "Bedrooms made to order in Tirana" },
    short: { sq: "Krevate të veshura, komodina dhe dollapë, edhe për fëmijë.", en: "Upholstered beds, bedside tables and wardrobes, for children too." },
    intro: {
      sq: "Krevati, komodinat dhe dollapi për dhomën e gjumit, sipas masave të dhomës suaj. Edhe dhoma për fëmijë.",
      en: "The bed, bedside tables and wardrobe for your bedroom, to the measurements of the room. Children's rooms too.",
    },
    photo: "/photos/work/bedroom-led-12.webp",
    photoAlt: { sq: "Dhomë gjumi me krevat të veshur bezhë, garderobë të bardhë dhe ndriçim LED në tavan", en: "A bedroom with a beige upholstered bed, a white wardrobe and LED lines in the ceiling" },
    focus: "50% 60%",
    options: [],
    gallery: [],
    faqs: [],
  },
  {
    slug: "garderoba",
    title: { sq: "Garderoba", en: "Wardrobes" },
    item: { sq: "Garderobë", en: "Wardrobe" },
    seoTitle: { sq: "Garderoba me porosi në Tiranë", en: "Made-to-order wardrobes in Tirana" },
    short: { sq: "Nga dyshemeja te tavani, me dyer me krah ose rrëshqitëse.", en: "Floor to ceiling, with hinged or sliding doors." },
    intro: {
      sq: "Garderoba me porosi nga dyshemeja te tavani, me dyer me krah ose rrëshqitëse, sipas murit tuaj.",
      en: "Made-to-order wardrobes from floor to ceiling, with hinged or sliding doors, to fit your wall.",
    },
    photo: "/photos/work/wardrobe-sage-20.webp",
    photoAlt: { sq: "Garderobë jeshile e çelët nga dyshemeja te tavani, me doreza të zeza të gjata", en: "A pale green floor-to-ceiling wardrobe with long black handles" },
    focus: "50% 50%",
    options: [],
    gallery: [],
    faqs: [],
  },
  {
    slug: "dhoma-ndenje",
    title: { sq: "Dhoma ndenjeje", en: "Living rooms" },
    item: { sq: "Dhomë ndenjeje", en: "Living room" },
    seoTitle: { sq: "Mobilje për dhomën e ndenjes në Tiranë", en: "Living room furniture in Tirana" },
    short: { sq: "Mure televizori, mobilje TV dhe vitrina me xham.", en: "TV walls, TV units and glass display cabinets." },
    intro: {
      sq: "Mure dhe mobilje televizori, vitrina me xham dhe mobilje për sallonin, me porosi sipas ambientit tuaj.",
      en: "TV walls and units, glass display cabinets and living room furniture, made to order for your space.",
    },
    photo: "/photos/projects/DQZi4wniHsX.webp",
    photoAlt: { sq: "Dhomë ndenjeje me mur televizori me ngjyrë druri dhe kuzhinë gri në sfond", en: "A living room with a wood-look TV wall and a grey kitchen behind" },
    focus: "62% 50%",
    options: [],
    gallery: [],
    faqs: [],
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function categoryTitle(slug: string, locale: Locale) {
  return getCategory(slug)?.title[locale] ?? slug;
}
