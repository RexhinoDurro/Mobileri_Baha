import type { Text } from "./categories";

/**
 * Materials and finishes, shown as a hairline list on the home, Products and category pages.
 *
 * ONLY materials, finishes and fittings the store itself names (posts, bio, phone).
 * Empty array = the section disappears. `photo` is optional (a close-up from the store's own
 * photos, e.g. a sample board); without photos the list is text only.
 * `categories` limits an entry to those category pages (omit = shown everywhere).
 * Mobileri Baha has named no materials or brands yet (TODO(client)), so this stays empty.
 */
export type Material = { name: Text; text: Text; photo?: string; categories?: string[] };

export const materials: Material[] = [];

export function materialsFor(category?: string) {
  return materials.filter((m) => !category || !m.categories || m.categories.includes(category));
}
