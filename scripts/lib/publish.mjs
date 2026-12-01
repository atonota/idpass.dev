// One list of everything that blocks publishing. The publish lock (check-publish.mjs) and the
// owner's work list (demo-report.mjs) both use it, so their counts are always equal.
import { relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LOCALES } from '../../src/i18n/locales.mjs';
import { COMPANY, CONTACT_CHANNELS } from '../../src/site.config.mjs';
import { demoItems, readRecords } from './records.mjs';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
export const rel = (p) => relative(ROOT, p);

/**
 * Blocking items: { kind: 'record' | 'text' | 'setting', record?, locale?, file?, items?, status?, key? }.
 * A record file counts once when it is marked demo or holds demo list items. Every translation file
 * marked demo counts once, drafts included. Every empty required setting counts once.
 */
export function publishProblems() {
  const problems = [];
  const records = readRecords().sort((a, b) => `${a.folder}/${a.id}`.localeCompare(`${b.folder}/${b.id}`));
  for (const r of records) {
    const items = demoItems(r);
    if (r.demo || items) problems.push({ kind: 'record', record: r, file: r.recordFile, items, note: r.demo_note });
    for (const { code } of LOCALES) {
      if (r.t[code].demo) problems.push({ kind: 'text', record: r, locale: code, file: r.files[code], status: r.t[code].status });
    }
  }
  if (!CONTACT_CHANNELS.form_endpoint) problems.push({ kind: 'setting', key: 'CONTACT_CHANNELS.form_endpoint' });
  for (const key of ['legal_company_name', 'registered_address', 'registration_number']) {
    if (!COMPANY[key]) problems.push({ kind: 'setting', key: `COMPANY.${key}` });
  }
  return problems;
}
