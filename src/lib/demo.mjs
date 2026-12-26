// Sample (demo) content stays out of the public site (owner's decision, 26 Dec 2026). Search engines
// and AI crawlers read every built page, so invented stories, people, figures and prices would be
// learnt as facts about a real company. The records keep their sample content as a template for real
// content later; only the dev server (astro dev) shows it. Three marks in the content decide:
// - "demo_whole": true in record.json: the whole record is invented. It gets no address (routes.mjs),
//   so no page, sitemap entry, llms line, menu entry, card or link points to it.
// - "demo": true on a list item or object inside record.json (a person, a quote, a figure, a plan,
//   a section): the item is left out.
// - <!-- demo --> ... <!-- /demo --> in a Markdown body: the passage between the marks is left out.

/** Whole records that are invented: they get no address in a public build. */
export const isDemoWhole = (record) => record?.demo_whole === true;

// Fields of a loaded record that are not record.json data: translations and loader bookkeeping.
const NOT_DATA = new Set(['t', 'entries', 'files', 'bodies', 'folder', 'dir', 'recordFile']);

const isDemoItem = (value) => !!value && typeof value === 'object' && !Array.isArray(value) && value.demo === true;

// A list entry whose own items were all sample content has nothing real left to show (for example a
// section with a heading over an empty list), so it goes too.
const emptied = (before, after) => Array.isArray(before?.items) && before.items.length > 0 && after.items.length === 0;

function strip(value) {
  if (Array.isArray(value)) {
    return value
      .filter((v) => !isDemoItem(v))
      .map((v) => [v, strip(v)])
      .filter(([before, after]) => !emptied(before, after))
      .map(([, after]) => after);
  }
  if (value && typeof value === 'object') {
    const out = {};
    for (const [key, v] of Object.entries(value)) if (!isDemoItem(v)) out[key] = strip(v);
    return out;
  }
  return value;
}

/** A record without the list items and objects marked demo. The record itself is not changed. */
export function withoutDemoItems(record) {
  const out = { ...record };
  for (const [key, value] of Object.entries(record)) {
    if (NOT_DATA.has(key)) continue;
    if (isDemoItem(value)) delete out[key];
    else out[key] = strip(value);
  }
  return out;
}

const OPEN = /<!--\s*demo\s*-->/i;
const CLOSE = /<!--\s*\/\s*demo\s*-->/i;
const PASSAGE = /<!--\s*demo\s*-->[\s\S]*?<!--\s*\/\s*demo\s*-->/gi;

/**
 * Rendered body HTML without the passages marked <!-- demo --> ... <!-- /demo -->. A missing, extra or
 * nested mark stops the build, so a passage never reaches the site by mistake. where names the file.
 */
export function withoutDemoPassages(html, where = 'body') {
  let depth = 0;
  for (const m of html.matchAll(/<!--\s*(\/?)\s*demo\s*-->/gi)) {
    depth += m[1] ? -1 : 1;
    if (depth < 0 || depth > 1) throw new Error(`${where}: demo marks are nested or out of order`);
  }
  if (depth !== 0) throw new Error(`${where}: a <!-- demo --> mark has no <!-- /demo -->`);
  const out = html.replace(PASSAGE, '');
  if (OPEN.test(out) || CLOSE.test(out)) throw new Error(`${where}: a demo mark is left after stripping`);
  return out;
}
