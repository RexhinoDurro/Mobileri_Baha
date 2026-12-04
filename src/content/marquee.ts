/**
 * The moving strip under the home opening: brands or materials the store works with.
 *
 * ONLY names the store itself shows or mentions (e.g. board and hardware brands in
 * its posts). Empty array = the strip disappears. `logo` stays null unless the brand's official
 * logo file is supplied; never redraw a brand's logo, names are set in type.
 * Mobileri Baha has named no materials or brands yet (TODO(client)), so this stays empty.
 */
import type { Text } from "./categories";

export const marquee: { name: string; note: Text | null; logo: string | null }[] = [];
