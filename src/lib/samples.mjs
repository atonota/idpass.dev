// Sample (demo) content never reaches the published site. Pure functions: the site, the findability
// config and the tests pass the same records through them, so all three agree on what is public.
//
// Three markers exist in the content files:
// - "sample_only": true on a record: the whole page is invented (a fictional customer story, a job
//   advert, a placeholder legal notice). Its translations count as drafts: no page, no sitemap entry,
//   no llms.txt line, no card, no menu entry. Links to it from other pages become plain text.
// - "demo": true on a list item, a section or a field object: it is left out of the page.
// - "demo": true on the record itself or in a translation file only marks that sample text remains
//   somewhere in it; it is the owner's editing list (npm run demo:report), not a publishing switch.
// SHOW_SAMPLE_CONTENT (site config, env SHOW_SAMPLE_CONTENT=1) turns all of this off for a local
// preview of the full template. Production and CI builds never set it.

/** True when a record is wholly sample content and must not be published. */
export const isSampleOnly = (record) => record?.sample_only === true;

/** A copy of a value without the list items and sections marked demo (nested lists included). */
export function withoutDemo(value) {
  if (Array.isArray(value)) return value.filter((v) => !(v && typeof v === 'object' && v.demo === true)).map(withoutDemo);
  if (value && typeof value === 'object') {
    // A field that holds one demo object (for example a solution's outcome figure) is left out too.
    const kept = Object.entries(value).filter(([, v]) => !(v && typeof v === 'object' && !Array.isArray(v) && v.demo === true));
    return Object.fromEntries(kept.map(([k, v]) => [k, withoutDemo(v)]));
  }
  return value;
}

/**
 * The records as the public site sees them. Translations of sample-only records become drafts; demo
 * items and sections are removed. The record's own fields (t, entries, files) are kept as they are.
 */
export function publicRecords(records, { showSamples = false } = {}) {
  if (showSamples) return records;
  return records.map((record) => {
    const { t, entries, files, bodies, ...shared } = record;
    // Embeds name sections by id; a removed demo section renders nothing instead of stopping the build.
    const removedSections = (shared.sections ?? []).filter((s) => s?.demo === true).map((s) => s.id);
    const clean = { ...withoutDemo(shared), ...(removedSections.length ? { removed_sections: removedSections } : {}), ...(t ? { t } : {}), ...(entries ? { entries } : {}), ...(files ? { files } : {}), ...(bodies ? { bodies } : {}) };
    if (!isSampleOnly(record) || !t) return clean;
    clean.t = Object.fromEntries(Object.entries(t).map(([code, tr]) => [code, { ...tr, status: 'draft' }]));
    return clean;
  });
}
