// Publish lock. Fails while demo content, an empty form endpoint or empty company information remains.
// The deploy workflow runs it before the Pages deploy step. Usage: npm run check:publish
import { publishProblems, rel } from './lib/publish.mjs';

const problems = publishProblems();
if (problems.length) {
  console.error(`Yayın kilidi kapalı. ${problems.length} sorun var:`);
  for (const p of problems) {
    if (p.kind === 'record') console.error(`- demo kayıt verisi: ${rel(p.file)}`);
    else if (p.kind === 'image') console.error(`- demo görsel: ${p.file}`);
    else if (p.kind === 'text') console.error(`- demo metin (${p.status === 'published' ? 'yayında' : 'taslak'}): ${rel(p.file)}`);
    else if (p.key === 'CONTACT_CHANNELS.form_endpoint') console.error(`- form adresi boş: ${p.key}`);
    else console.error(`- şirket bilgisi boş: ${p.key}`);
  }
  console.error('Ayrıntılı liste için "npm run demo:report" komutunu çalıştırın.');
  process.exit(1);
}
console.log('Yayın kilidi açık. Demo içerik ve boş ayar kalmadı.');
