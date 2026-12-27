// Writes DEMO-ICERIK-LISTESI.md: one checklist line for every item that still holds sample content,
// drafts included, and for every empty company setting. It is the owner's editing list, not a lock.
// Usage: npm run demo:report
import { writeFileSync } from 'node:fs';
import { ownerChecklist, rel } from './lib/checklist.mjs';

const LANG = { 'de-DE': 'Almanca', 'en-GB': 'İngilizce', 'tr-TR': 'Türkçe' };
const problems = ownerChecklist();
const settings = problems.filter((p) => p.kind === 'setting');
const images = problems.filter((p) => p.kind === 'image');
const byRecord = new Map();
for (const p of problems.filter((x) => x.kind !== 'setting' && x.kind !== 'image')) {
  const key = `${p.record.folder}/${p.record.id}`;
  if (!byRecord.has(key)) byRecord.set(key, []);
  byRecord.get(key).push(p);
}

const SETTING_TEXT = {
  'CONTACT_CHANNELS.form_endpoint': 'Form adresi boştur. Site bu yüzden form yerine e-posta adresini gösterir. Formu açmak için adresi `src/site.config.mjs` dosyasında `CONTACT_CHANNELS.form_endpoint` alanına yazın.',
};
const settingLine = (p) => `- [ ] ${SETTING_TEXT[p.key] ?? `Şirket bilgisi boştur: \`${p.key}\`. Bu bilgiyi \`src/site.config.mjs\` dosyasında \`COMPANY\` alanına yazın.`}`;
const itemLine = (p) => {
  if (p.kind === 'record') {
    const items = p.items ? ` İçinde ${p.items} demo liste öğesi var.` : '';
    return `- [ ] Kayıt verisi: \`${rel(p.file)}\`.${items}${p.note ? ` Not: ${p.note}` : ''}`;
  }
  return `- [ ] ${LANG[p.locale]} metin (${p.status === 'published' ? 'yayında' : 'taslak'}): \`${rel(p.file)}\``;
};

const imageLine = (p) =>
  `- [ ] Örnek görsel: \`${p.file}\`.${p.portrait ? ' Bu bir portredir. Portreyi izin veren gerçek bir kişinin fotoğrafıyla değiştirin.' : ''}`;

const text = [
  '# Demo içerik listesi',
  '',
  'Bu dosyayı `npm run demo:report` komutu üretir. Dosyayı elle düzenlemeyin.',
  '',
  'Sitede örnek içerik vardır. Örnek içerik gerçek değildir. Yayından önce her maddedeki içeriği gerçek içerikle değiştirin. Sonra o dosyadaki `demo: true` satırını silin.',
  '',
  'Bu liste bir yayın engeli değildir. Liste, gerçek bilgiyle değiştirmeniz gereken içeriği gösterir.',
  '',
  `Listede ${problems.length} madde var.`,
  '',
  '## Ayarlar',
  '',
  ...(settings.length ? settings.map(settingLine) : ['Ayarlarda eksik yok.']),
  '',
  '## Görseller',
  '',
  'Fotoğrafların kaynakları `GORSEL-KAYNAKLARI.md` dosyasındadır. Fotoğrafı nasıl değiştireceğiniz `ICERIK.md` dosyasında yazar.',
  '',
  ...(images.length ? images.map(imageLine) : ['Onay bekleyen görsel yok.']),
  '',
  '## Kayıtlar',
  '',
  ...[...byRecord].flatMap(([key, list]) => [`### ${key}`, '', ...list.map(itemLine), '']),
].join('\n');
writeFileSync(new URL('../DEMO-ICERIK-LISTESI.md', import.meta.url), text);
console.log(`DEMO-ICERIK-LISTESI.md yazıldı: ${problems.length} madde.`);
