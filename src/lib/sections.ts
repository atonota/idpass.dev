// Sections of a record ("sections" in record.json): which ones the Markdown body places itself with
// <div data-embed="section:ID"></div>, and which ones a view places around its listing.
import type { Locale, Site, SiteRecord } from './content';

export type SectionData = { id: string; type: string; place?: 'before' | 'after'; [key: string]: any };

export function sectionsOf(site: Site, record: SiteRecord, locale: Locale) {
  const all: SectionData[] = (record as any).sections ?? [];
  const html = site.body(record, locale);
  const placed = new Set([...html.matchAll(/data-embed="section:([a-z0-9_-]+)"/g)].map((m) => m[1]));
  const free = all.filter((s) => !placed.has(s.id));
  return {
    before: free.filter((s) => s.place === 'before' && s.type !== 'cta'),
    after: free.filter((s) => s.place !== 'before' && s.type !== 'cta'),
    cta: free.find((s) => s.type === 'cta') ?? null,
  };
}
