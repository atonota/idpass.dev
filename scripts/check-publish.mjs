// Publish lock. Fails while demo content, an empty form endpoint or empty company information remains.
// The deploy workflow runs it before the Pages deploy step. Usage: npm run check:publish
import { relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LOCALES } from '../src/i18n/locales.mjs';
import { COMPANY, CONTACT_CHANNELS } from '../src/site.config.mjs';
import { demoItems, readRecords } from './lib/records.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const problems = [];
for (const r of readRecords()) {
  if (r.demo || demoItems(r)) problems.push(`demo kayıt verisi: ${relative(ROOT, r.recordFile)}`);
  for (const { code } of LOCALES) if (r.t[code].demo) problems.push(`demo metin: ${relative(ROOT, r.files[code])}`);
}
if (!CONTACT_CHANNELS.form_endpoint) problems.push('form adresi boş: CONTACT_CHANNELS.form_endpoint');
for (const key of ['legal_company_name', 'registered_address', 'registration_number']) {
  if (!COMPANY[key]) problems.push(`şirket bilgisi boş: COMPANY.${key}`);
}
if (problems.length) {
  console.error(`Yayın kilidi kapalı. ${problems.length} sorun var:`);
  for (const p of problems) console.error(`- ${p}`);
  console.error('Ayrıntılı liste için "npm run demo:report" komutunu çalıştırın.');
  process.exit(1);
}
console.log('Yayın kilidi açık. Demo içerik ve boş ayar kalmadı.');
