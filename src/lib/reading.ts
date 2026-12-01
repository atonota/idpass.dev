// Long reading pages (HAREKET.md 5): the h2 headings of a record's body for the in-page contents.
import type { Locale, Site, SiteRecord } from './content';

/** h2 headings of the body, in order: id and plain text. */
export function headingsOf(site: Site, record: SiteRecord, locale: Locale) {
  const html = site.body(record, locale);
  return [...html.matchAll(/<h2 id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => ({ id: m[1], text: m[2].replace(/<[^>]+>/g, '').trim() }));
}

/** A page reads long enough for contents and a reading-progress bar when it has three or more parts. */
export const isLong = (headings: unknown[]) => headings.length >= 3;
