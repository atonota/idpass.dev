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

/** The manifest entry and the imported image of a photo id. */
export function photo(id: string): PhotoEntry & { image: ImageMetadata } {
  const entry = entries.get(id);
  if (!entry) throw new Error(`Unknown photo "${id}": add it to src/data/photos.json`);
  const image = files[`../assets/images/${id}.jpg`]?.default;
  if (!image) throw new Error(`Photo "${id}" has no file src/assets/images/${id}.jpg`);
  return { ...entry, image };
}
