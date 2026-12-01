// The owner's editing checklist: every item that still holds sample (demo) content, and every empty
// company setting. It is data for DEMO-ICERIK-LISTESI.md, not a publishing lock (the owner removed the
// lock on 1 Dec 2026). The demo report and the tests read the same list.
import { relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LOCALES } from '../../src/i18n/locales.mjs';
import { COMPANY, CONTACT_CHANNELS } from '../../src/site.config.mjs';
import { readPhotos } from './photos.mjs';
import { demoItems, readRecords } from './records.mjs';

export const ROOT = fileURLToPath(new URL('../..', import.meta.url));
export const rel = (p) => relative(ROOT, p);

/**
 * Checklist items: { kind: 'record' | 'text' | 'image' | 'setting', record?, locale?, file?, items?, status?, key? }.
 * A record file counts once when it is marked demo or holds demo list items. Every translation file
 * marked demo counts once, drafts included. Every photograph counts once until the owner approves it
 * (it keeps demo: true in src/data/photos.json until then). Every empty required setting counts once.
 */
export function ownerChecklist() {
  const problems = [];
  const records = readRecords().sort((a, b) => `${a.folder}/${a.id}`.localeCompare(`${b.folder}/${b.id}`));
  for (const r of records) {
    const items = demoItems(r);
    if (r.demo || items) problems.push({ kind: 'record', record: r, file: r.recordFile, items, note: r.demo_note });
    for (const { code } of LOCALES) {
      if (r.t[code].demo) problems.push({ kind: 'text', record: r, locale: code, file: r.files[code], status: r.t[code].status });
    }
  }
  for (const photo of readPhotos().slice().sort((a, b) => a.file.localeCompare(b.file))) {
    if (photo.demo === true) problems.push({ kind: 'image', file: photo.file, id: photo.id, portrait: photo.kind === 'portrait' });
  }
  if (!CONTACT_CHANNELS.form_endpoint) problems.push({ kind: 'setting', key: 'CONTACT_CHANNELS.form_endpoint' });
  for (const key of ['legal_company_name', 'registered_address', 'registration_number']) {
    if (!COMPANY[key]) problems.push({ kind: 'setting', key: `COMPANY.${key}` });
  }
  return problems;
}
