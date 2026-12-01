// Photographs from src/data/photos.json with their image files from src/assets/images. Pages ask for a
// photo by its id; an unknown id or a missing file stops the build.
import type { ImageMetadata } from 'astro';
import manifest from '../data/photos.json';
import type { Locale } from './content';

export type PhotoEntry = {
  id: string;
  file: string;
  kind: 'scene' | 'portrait';
  focus: string;
  alt: Record<Locale, string>;
  demo?: boolean;
};

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/images/*.jpg', { eager: true });
const entries = new Map((manifest.photos as PhotoEntry[]).map((p) => [p.id, p]));

/** sharp crops with a named gravity; a focal point such as "50% 30%" picks the nearest one. */
export function gravityOf(focus: string) {
  const [fx, fy] = focus.split(' ').map((n) => parseFloat(n));
  const parts = [fy < 40 ? 'top' : fy > 60 ? 'bottom' : '', fx < 40 ? 'left' : fx > 60 ? 'right' : ''].filter(Boolean);
  return parts.length === 2 ? `${parts[1]} ${parts[0]}` : parts[0] ?? 'centre';
}

/** The manifest entry and the imported image of a photo id. */
export function photo(id: string): PhotoEntry & { image: ImageMetadata } {
  const entry = entries.get(id);
  if (!entry) throw new Error(`Unknown photo "${id}": add it to src/data/photos.json`);
  const image = files[`../assets/images/${id}.jpg`]?.default;
  if (!image) throw new Error(`Photo "${id}" has no file src/assets/images/${id}.jpg`);
  return { ...entry, image };
}
