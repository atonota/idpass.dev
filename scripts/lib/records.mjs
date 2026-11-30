// Reads the content records straight from disk, without Astro. The demo report, the publish check
// and the tests use it; the site itself reads the same files through Astro's content collections.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LOCALES } from '../../src/i18n/locales.mjs';

export const CONTENT_DIR = fileURLToPath(new URL('../../src/content/', import.meta.url));

/** Front matter of a translation file: flat "key: value" lines, values as JSON or bare words. */
export function frontMatter(text) {
  const match = /^---\n([\s\S]*?)\n---\n?/.exec(text);
  if (!match) throw new Error('No front matter');
  const data = {};
  for (const line of match[1].split('\n')) {
    const m = /^(\w+):\s*(.*)$/.exec(line);
    if (!m) continue;
    const raw = m[2].trim();
    data[m[1]] = raw.startsWith('"') ? JSON.parse(raw) : raw === 'true' ? true : raw === 'false' ? false : raw;
  }
  return { data, body: text.slice(match[0].length) };
}

/** Every record as { ...record.json, folder, dir, t: { [locale]: front matter }, files, bodies }. */
export function readRecords() {
  const out = [];
  for (const folder of readdirSync(CONTENT_DIR)) {
    const base = join(CONTENT_DIR, folder);
    for (const id of readdirSync(base)) {
      const dir = join(base, id);
      const recordFile = join(dir, 'record.json');
      if (!existsSync(recordFile)) continue;
      const record = JSON.parse(readFileSync(recordFile, 'utf8'));
      const t = {};
      const files = {};
      const bodies = {};
      for (const { code } of LOCALES) {
        const file = join(dir, `${code}.md`);
        const parsed = frontMatter(readFileSync(file, 'utf8'));
        t[code] = parsed.data;
        files[code] = file;
        bodies[code] = parsed.body;
      }
      out.push({ ...record, folder, dir, recordFile, t, files, bodies });
    }
  }
  return out;
}

/** Number of list items marked demo inside a record's structured data. */
export function demoItems(record) {
  let count = 0;
  const walk = (value, depth) => {
    if (Array.isArray(value)) value.forEach((v) => walk(v, depth + 1));
    else if (value && typeof value === 'object') {
      if (depth > 0 && value.demo === true) count += 1;
      Object.values(value).forEach((v) => walk(v, depth + 1));
    }
  };
  walk(record, 0);
  return count;
}
