// Loads the content records once per build and gives pages one model: records with their three
// translations, the published routes, and helpers that turn record references into addresses.
import { getCollection, type CollectionEntry } from 'astro:content';
import { familyLink } from 'bulunabilirlik/language';
import { LOCALES } from '../i18n/locales.mjs';
import { formatDate, t } from '../i18n/index.mjs';
import { EXTERNAL_LINKS, PLACEHOLDERS } from '../site.config.mjs';
import { buildRoutes, hrefOf, routeIndex } from './routes.mjs';
import { isDemoWhole, withoutDemoItems, withoutDemoPassages } from './demo.mjs';

/** Sample content is shown only by the dev server; every build leaves it out (src/lib/demo.mjs). */
const SHOW_DEMO = import.meta.env.DEV;

/** Address prefix of each language; the sister sites use the same ones. */
const PREFIXES = Object.fromEntries(LOCALES.map((l) => [l.code, l.prefix]));

export type Locale = 'de-DE' | 'en-GB' | 'tr-TR';
export type Translation = CollectionEntry<'texts'>['data'];
export type SiteRecord = CollectionEntry<'records'>['data'] & {
  [key: string]: any;
  t: Record<Locale, Translation>;
  entries: Record<Locale, CollectionEntry<'texts'>>;
};
export type Route = { key: string; recordId: string; type: string; locale: Locale; prefix: string; path: string; parentKey: string | null };

export const keyOf = (r: { type: string; id: string }) => (r.type === 'page' ? `page:${r.id}` : `${r.type}:${r.id}`);

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Fills {{NAME}} placeholders in plain text (titles, summaries, structured lists). */
export function fillText(text: string): string {
  return text.replace(/\{\{([A-Z_]+)\}\}/g, (_all, name: string) => {
    if (!(name in PLACEHOLDERS)) throw new Error(`Unknown placeholder {{${name}}}`);
    return PLACEHOLDERS[name as keyof typeof PLACEHOLDERS];
  });
}

/** Embeds that show one list of the record: the embed name and the record field. */
const EMBED_LISTS: Record<string, string> = {
  logos: 'logos',
  offices: 'offices',
  pricing: 'pricing',
  stats: 'stats',
  team: 'team',
  testimonials: 'testimonials',
  timeline: 'timeline',
};

let cached: Promise<ReturnType<typeof makeSite>> | undefined;

async function makeSite() {
  const recordEntries = await getCollection('records');
  const texts = await getCollection('texts');
  const textById = new Map(texts.map((entry) => [entry.id, entry]));
  const records: SiteRecord[] = recordEntries.map((entry) => {
    const folderId = entry.id.split('/')[1];
    if (folderId !== entry.data.id) throw new Error(`Folder ${entry.id} holds a record with id ${entry.data.id}`);
    const t = {} as Record<Locale, Translation>;
    const entries = {} as Record<Locale, CollectionEntry<'texts'>>;
    for (const { code } of LOCALES) {
      const text = textById.get(`${entry.id}/${code}`);
      if (!text) throw new Error(`Missing translation file ${entry.id}/${code}.md`);
      t[code as Locale] = { ...text.data, title: fillText(text.data.title), summary: fillText(text.data.summary) };
      entries[code as Locale] = text;
    }
    // file: the record folder, for the page date from git (src/lib/dates.mjs).
    const record = { ...(entry.data as any), t, entries, file: `src/content/${entry.id}` };
    return SHOW_DEMO ? record : withoutDemoItems(record);
  });
  records.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  const routes = buildRoutes(records, { showDemo: SHOW_DEMO }) as Route[];
  const index = routeIndex(routes);
  const byKey = new Map(records.map((r) => [keyOf(r), r]));

  /** Site-relative address of a record in a locale, or null when it is not published there. */
  const href = (key: string, locale: Locale) => {
    const route = index.get(key, locale) as Route | null;
    return route ? hrefOf(route.path) : null;
  };
  /** Like href, but a missing page stops the build: used for links the content asks for. */
  const mustHref = (key: string, locale: Locale) => {
    const found = href(key, locale);
    if (!found) throw new Error(`Link to ${key} in ${locale}: the target is not published`);
    return found;
  };
  const published = (type: string, locale: Locale) =>
    records.filter((r) => r.type === type && r.t[locale].status === 'published' && index.get(keyOf(r), locale));

  /** Turns the rendered Markdown body into the page's HTML: placeholders, dates, links, code boxes. */
  const body = (record: SiteRecord, locale: Locale) => {
    let html = record.entries[locale].rendered?.html ?? '';
    if (!SHOW_DEMO) html = withoutDemoPassages(html, `${record.type} ${record.id} ${locale}`);
    // An embed whose list holds only sample items has nothing left to show.
    html = html.replace(/<div data-embed="([a-z-]+)(?::([a-z0-9_-]+))?"\s*><\/div>/g, (all, name: string, id?: string) => {
      if (SHOW_DEMO) return all;
      if (name === 'section') return ((record as any).sections ?? []).some((s: any) => s.id === id) ? all : '';
      const list = EMBED_LISTS[name];
      if (!list || (name === 'pricing' && 'cloudPricing' in record)) return all;
      return ((record as any)[list] ?? []).length ? all : '';
    });
    html = html.replace(/\{\{date:(\d{4}-\d{2}-\d{2})\}\}/g, (_a, iso: string) => `<time datetime="${iso}">${escapeHtml(formatDate(locale, iso))}</time>`);
    html = html.replace(/\{\{([A-Z_]+)\}\}/g, (_a, name: string) => escapeHtml(fillText(`{{${name}}}`)));
    html = html.replace(/href="([a-z_]+):([^"]*)"/g, (all, scheme: string, rest: string) => {
      if (['http', 'https'].includes(scheme)) return all;
      // Demo contact links may only use the reserved example domains and fictional numbers.
      if (scheme === 'mailto') {
        if (!/@example\.(com|org|net)$/.test(rest)) throw new Error(`mailto:${rest} is not on an example domain`);
        return all;
      }
      if (scheme === 'tel') return all;
      const cut = rest.search(/[?#]/);
      const target = cut === -1 ? rest : rest.slice(0, cut);
      const tail = cut === -1 ? '' : rest.slice(cut);
      if (scheme === 'ext') {
        // ext:key or ext:key/path: a known outside address, optionally with a path below it.
        const [name, ...below] = target.split('/');
        const url = EXTERNAL_LINKS[name as keyof typeof EXTERNAL_LINKS];
        if (!url) throw new Error(`Unknown outside link ext:${target}`);
        // A sister site opens in the language of this page.
        return `href="${familyLink(`${url}${below.length ? `/${below.join('/')}` : ''}${tail}`, locale, PREFIXES)}"`;
      }
      // A link to a record that is invented as a whole keeps its words and loses the link.
      const linked = byKey.get(`${scheme}:${target}`);
      if (!SHOW_DEMO && linked && isDemoWhole(linked)) return 'data-demo-link';
      return `href="${mustHref(`${scheme}:${target}`, locale)}${tail}"`;
    });
    html = html.replace(/<a\b[^>]*\bdata-demo-link\b[^>]*>([\s\S]*?)<\/a>/g, '$1');
    // A code block that is wider than its box scrolls inside it and needs a keyboard stop.
    // Region names must be unique on a page, so several boxes are numbered.
    const codeCount = (html.match(/<pre(\s|>)/g) ?? []).length;
    let codeIndex = 0;
    html = html.replace(/<pre(\s|>)/g, (_a, after: string) => {
      codeIndex += 1;
      const label = codeCount > 1 ? `${t(locale, 'body.code')} ${new Intl.NumberFormat(locale).format(codeIndex)}` : t(locale, 'body.code');
      return `<pre tabindex="0" data-scroll-box role="region" aria-label="${escapeHtml(label)}"${after}`;
    });
    return html;
  };

  return { records, routes, index, byKey, href, mustHref, published, body };
}

export function loadSite() {
  cached ??= makeSite();
  return cached;
}

export type Site = Awaited<ReturnType<typeof loadSite>>;
