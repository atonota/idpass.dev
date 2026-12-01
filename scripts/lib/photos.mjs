// Photographs: one manifest (src/data/photos.json), the files in src/assets/images and where the
// records use them. The credits writer, the publish lock, the demo report and the tests read the same
// functions, so their counts always agree.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = fileURLToPath(new URL('../..', import.meta.url));
export const MANIFEST = join(ROOT, 'src/data/photos.json');
export const IMAGE_DIR = join(ROOT, 'src/assets/images');
export const CREDITS = join(ROOT, 'GORSEL-KAYNAKLARI.md');
export const IMAGE_EXT = /\.(jpe?g|png|webp|avif|gif)$/i;

/** Sources whose licence allows free commercial use without payment, with their page hosts. */
export const SOURCES = {
  Unsplash: { hosts: ['unsplash.com'], licence: 'Unsplash License', licenceUrl: 'https://unsplash.com/license' },
  Pexels: { hosts: ['www.pexels.com', 'pexels.com'], licence: 'Pexels License', licenceUrl: 'https://www.pexels.com/license/' },
  Pixabay: { hosts: ['pixabay.com'], licence: 'Pixabay Content License', licenceUrl: 'https://pixabay.com/service/license-summary/' },
  Openverse: { hosts: ['openverse.org'], licence: ['CC0 1.0', 'Public Domain Mark 1.0'], licenceUrl: null },
  // The owner's own photograph (for example a real team member who agreed). No source page.
  Owner: { hosts: null, licence: null, licenceUrl: null },
};

/** Every photo entry of the manifest ({ photos: [...] }); an absent manifest means no photos. */
export function readPhotos() {
  if (!existsSync(MANIFEST)) return [];
  return JSON.parse(readFileSync(MANIFEST, 'utf8')).photos ?? [];
}

/** Image files in src/assets/images, as paths relative to the project root. */
export function imageFiles() {
  if (!existsSync(IMAGE_DIR)) return [];
  const out = [];
  const walk = (dir, rel) => {
    for (const name of readdirSync(dir, { withFileTypes: true })) {
      if (name.isDirectory()) walk(join(dir, name.name), `${rel}/${name.name}`);
      else if (IMAGE_EXT.test(name.name)) out.push(`${rel}/${name.name}`);
    }
  };
  walk(IMAGE_DIR, 'src/assets/images');
  return out.sort();
}

/** Record fields that hold a photo id: image, portrait (strings) and gallery (list of ids). */
const PHOTO_KEYS = new Set(['image', 'portrait']);

/**
 * Where the records use photos: [{ photo, record: 'folder/id', field: '$.path' }].
 * Every page and component takes its photos from these record fields, so this list is complete.
 */
export function photoUses(records) {
  const uses = [];
  for (const record of records) {
    const walk = (value, path) => {
      if (Array.isArray(value)) value.forEach((v, i) => walk(v, `${path}[${i}]`));
      else if (value && typeof value === 'object') {
        for (const [key, v] of Object.entries(value)) {
          const here = `${path}.${key}`;
          if (PHOTO_KEYS.has(key) && typeof v === 'string') uses.push({ photo: v, record: `${record.folder}/${record.id}`, field: here });
          else if (key === 'gallery' && Array.isArray(v)) v.forEach((id, i) => uses.push({ photo: id, record: `${record.folder}/${record.id}`, field: `${here}[${i}]` }));
          else walk(v, here);
        }
      }
    };
    const { t, files, bodies, dir, recordFile, folder, ...data } = record;
    walk(data, '$');
  }
  return uses;
}

/** Type and pixel size of a JPEG, PNG or WebP file, read from its header. */
export function imageInfo(buffer) {
  const b = buffer;
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) {
    let i = 2;
    while (i < b.length) {
      if (b[i] !== 0xff) return { type: 'jpeg', width: 0, height: 0 };
      const marker = b[i + 1];
      const length = b.readUInt16BE(i + 2);
      // Start-of-frame markers (baseline, progressive and the other SOF variants) carry the size.
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { type: 'jpeg', height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
      }
      i += 2 + length;
    }
    return { type: 'jpeg', width: 0, height: 0 };
  }
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
    return { type: 'png', width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  }
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
    const chunk = b.toString('ascii', 12, 16);
    if (chunk === 'VP8X') return { type: 'webp', width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
    if (chunk === 'VP8 ') return { type: 'webp', width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
    if (chunk === 'VP8L') {
      const bits = b.readUInt32LE(21);
      return { type: 'webp', width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
  }
  return { type: 'unknown', width: 0, height: 0 };
}

/** Credits file sections: { file, lines: { label: value } } for every "### `path`" heading. */
export function readCredits() {
  if (!existsSync(CREDITS)) return [];
  const sections = [];
  let current = null;
  for (const line of readFileSync(CREDITS, 'utf8').split('\n')) {
    const head = /^### `([^`]+)`\s*$/.exec(line);
    if (head) {
      current = { file: head[1], lines: {} };
      sections.push(current);
      continue;
    }
    const item = /^- ([^:]+): (.+)$/.exec(line);
    if (current && item) current.lines[item[1].trim()] = item[2].trim();
  }
  return sections;
}
