// Publish lock. Usage:
//   npm run check:publish                  strict: fails while demo content, an empty form endpoint or
//                                          empty company information remains.
//   npm run check:publish -- --demo-public public demo mode (orchestrator's decision, 1 Dec 2026):
//                                          passes with sample content only when the built site in dist
//                                          shows the "under construction" notice and noindex on every
//                                          page, robots.txt disallows crawling and no form can send data.
// The deploy workflow runs the demo-public check on the built site before the Pages deploy.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { CONTACT_CHANNELS } from '../src/site.config.mjs';
import { ROOT, publishProblems, rel } from './lib/publish.mjs';

const demoPublic = process.argv.includes('--demo-public');
const problems = publishProblems();

const list = (out) => {
  for (const p of problems) {
    if (p.kind === 'record') out(`- demo kayıt verisi: ${rel(p.file)}`);
    else if (p.kind === 'image') out(`- demo görsel: ${p.file}`);
    else if (p.kind === 'text') out(`- demo metin (${p.status === 'published' ? 'yayında' : 'taslak'}): ${rel(p.file)}`);
    else if (p.key === 'CONTACT_CHANNELS.form_endpoint') out(`- form adresi boş: ${p.key}`);
    else out(`- şirket bilgisi boş: ${p.key}`);
  }
};

if (!problems.length) {
  console.log('Yayın kilidi açık. Demo içerik ve boş ayar kalmadı.');
  process.exit(0);
}

if (!demoPublic) {
  console.error(`Yayın kilidi kapalı. ${problems.length} sorun var:`);
  list(console.error);
  console.error('Ayrıntılı liste için "npm run demo:report" komutunu çalıştırın.');
  process.exit(1);
}

// Public demo mode: the built site must say that it shows sample content and must not be indexed.
const DIST = join(ROOT, 'dist');
const faults = [];
if (!existsSync(DIST)) faults.push('dist klasörü yok. Önce "npm run build" komutunu çalıştırın.');
else {
  const pages = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (name.endsWith('.html')) pages.push(full);
    }
  };
  walk(DIST);
  for (const file of pages) {
    const html = readFileSync(file, 'utf8');
    const where = rel(file);
    if (!html.includes('data-demo-notice')) faults.push(`örnek içerik notu yok: ${where}`);
    if (!/<meta name="robots" content="noindex">/.test(html)) faults.push(`noindex etiketi yok: ${where}`);
  }
  const robots = existsSync(join(DIST, 'robots.txt')) ? readFileSync(join(DIST, 'robots.txt'), 'utf8') : '';
  if (!/^Disallow: \/\s*$/m.test(robots)) faults.push('robots.txt taramayı kapatmıyor.');
  if (CONTACT_CHANNELS.form_endpoint) faults.push('Form adresi dolu. Örnek içerik kipinde formlar veri göndermemeli.');
}
if (faults.length) {
  console.error(`Örnek içerik kipinde yayın kilidi kapalı. ${faults.length} sorun var:`);
  for (const f of faults.slice(0, 40)) console.error(`- ${f}`);
  process.exit(1);
}
const demoCount = problems.filter((p) => p.kind !== 'setting').length;
console.log(`Örnek içerik kipinde yayın kilidi açık. Sitede ${demoCount} örnek öğe var.`);
console.log('Her sayfa örnek içerik notunu ve noindex etiketini taşıyor. robots.txt taramayı kapatıyor. Formlar veri göndermiyor.');
console.log('Tam yayın kilidi şu maddeler için kapalı kalır:');
list(console.log);
