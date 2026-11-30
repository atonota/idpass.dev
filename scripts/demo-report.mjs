// Writes DEMO-ICERIK-LISTESI.md: every record, translation and list item marked demo: true, with its
// file path, so the owner can replace the demo content one by one. Usage: npm run demo:report
import { writeFileSync } from 'node:fs';
import { relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LOCALES } from '../src/i18n/locales.mjs';
import { COMPANY, CONTACT_CHANNELS } from '../src/site.config.mjs';
import { demoItems, readRecords } from './lib/records.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const rel = (p) => relative(ROOT, p);
const LANG = { 'de-DE': 'Almanca', 'en-GB': 'İngilizce', 'tr-TR': 'Türkçe' };
const records = readRecords().sort((a, b) => `${a.folder}/${a.id}`.localeCompare(`${b.folder}/${b.id}`));

const rows = [];
let total = 0;
for (const r of records) {
  const lines = [];
  if (r.demo) lines.push(`- Kayıt verisi: \`${rel(r.recordFile)}\`${r.demo_note ? `. Not: ${r.demo_note}` : ''}`);
  const items = demoItems(r);
  if (items) lines.push(`- Kayıt verisindeki demo liste öğesi: ${items}`);
  for (const { code } of LOCALES) if (r.t[code].demo) lines.push(`- ${LANG[code]} metin (${r.t[code].status === 'published' ? 'yayında' : 'taslak'}): \`${rel(r.files[code])}\``);
  if (lines.length) {
    total += lines.length;
    rows.push(`### ${r.folder}/${r.id}`, '', ...lines, '');
  }
}

const settings = [];
if (!CONTACT_CHANNELS.form_endpoint) settings.push('- Form adresi boştur. Formlar bu yüzden hiçbir şey göndermez. Adresi `src/site.config.mjs` dosyasında `CONTACT_CHANNELS.form_endpoint` alanına yazın.');
for (const key of ['legal_company_name', 'registered_address', 'registration_number']) {
  if (!COMPANY[key]) settings.push(`- Şirket bilgisi boştur: \`${key}\`. Bu bilgiyi \`src/site.config.mjs\` dosyasında \`COMPANY\` alanına yazın.`);
}

const text = [
  '# Demo içerik listesi',
  '',
  'Bu dosyayı `npm run demo:report` komutu üretir. Dosyayı elle düzenlemeyin.',
  '',
  'Sitede örnek içerik vardır. Örnek içerik gerçek değildir. Yayından önce her satırdaki içeriği gerçek içerikle değiştirin. Sonra o dosyadaki `demo: true` satırını silin.',
  '',
  `Listede ${rows.filter((l) => l.startsWith('### ')).length} kayıt ve ${total} satır var.`,
  '',
  '## Ayarlar',
  '',
  ...(settings.length ? settings : ['- Ayarlarda eksik yok.']),
  '',
  '## Kayıtlar',
  '',
  ...rows,
].join('\n');
writeFileSync(new URL('../DEMO-ICERIK-LISTESI.md', import.meta.url), text);
console.log(`DEMO-ICERIK-LISTESI.md yazıldı: ${total} satır.`);
