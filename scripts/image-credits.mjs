// Writes GORSEL-KAYNAKLARI.md (Turkish): one section for every photograph with its source page,
// author, licence, download date, where the records use it and whether the owner approved it.
// It reads src/data/photos.json and the records. Usage: npm run images:credits
import { writeFileSync } from 'node:fs';
import { CREDITS, photoUses, readPhotos } from './lib/photos.mjs';
import { readRecords } from './lib/records.mjs';

const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const DAYS = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
/** "1 Aralık 2026 Salı" from an ISO date. */
const longDate = (iso) => {
  const d = new Date(`${iso}T00:00:00Z`);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()} ${DAYS[d.getUTCDay()]}`;
};

/** Plain Turkish name of a record field that holds a photo. */
const FIELD = [
  [/^\$\.image$/, 'sayfanın üst görseli ve kart görseli'],
  [/^\$\.testimonials\[\d+\]\.portrait$/, 'alıntının yanındaki portre'],
  [/^\$\.team\[\d+\]\.portrait$/, 'ekip kartındaki portre'],
  [/^\$\.offices\[\d+\]\.image$/, 'ofis kartının görseli'],
  [/^\$\.gallery\[\d+\]$/, 'sayfanın fotoğraf galerisi'],
  [/^\$\.showcase\[\d+\]\.image$/, 'ana sayfadaki bir günün anlatısı'],
  [/^\$\.audience\.[a-z]+\.image$/, 'ana sayfadaki okur kartı'],
  [/^\$\.band\.image$/, 'ana sayfanın sonundaki çağrı alanı'],
];
const fieldName = (field) => FIELD.find(([re]) => re.test(field))?.[1] ?? field;

const photos = readPhotos();
const uses = photoUses(readRecords());
const sections = photos
  .slice()
  .sort((a, b) => a.file.localeCompare(b.file))
  .flatMap((p) => {
    const where = [...new Set(uses.filter((u) => u.photo === p.id).map((u) => `\`${u.record}\` kaydında ${fieldName(u.field)}`))];
    const approved = p.demo !== true;
    return [
      `### \`${p.file}\``,
      '',
      `- Kaynak sayfa: ${p.source === 'Owner' ? 'Site sahibinin kendi fotoğrafı' : p.source_url}`,
      `- Fotoğrafçı: ${p.author}${p.author_url ? ` (${p.author_url})` : ''}`,
      `- Lisans: ${p.source === 'Owner' ? 'Site sahibinin kendi hakkı' : `${p.licence} (${p.licence_url})`}`,
      `- İndirme tarihi: ${longDate(p.downloaded)}`,
      `- Kullanıldığı yer: ${where.length ? where.join('. ') : 'Hiçbir kayıt kullanmıyor'}.`,
      `- Durum: ${approved ? 'Site sahibi onayladı.' : 'Örnek görsel. Yayından önce değiştirin ya da onaylayın.'}`,
      '',
    ];
  });

const portraits = photos.filter((p) => p.kind === 'portrait').length;
const text = [
  '# Görsel kaynakları',
  '',
  'Bu dosyayı `npm run images:credits` komutu üretir. Dosyayı elle düzenlemeyin. Bilgiler `src/data/photos.json` dosyasındadır.',
  '',
  `Sitede ${photos.length} fotoğraf var. Bunların ${portraits} tanesi kişi portresidir.`,
  '',
  'Fotoğraflar ücretsiz kaynaklardan indirildi. Bu kaynakların lisansı ticari kullanıma izin verir. Lisans ödeme istemez.',
  '',
  'Fotoğrafların hepsi örnek içeriktir. `DEMO-ICERIK-LISTESI.md` dosyası her fotoğrafı ayrı listeler. Her fotoğrafı değiştirin ya da onaylayın.',
  '',
  'Portreler gerçek kişilerin fotoğraflarıdır. Fotoğraftaki kişiler sitedeki örnek isimleri tanımaz. Bu kişiler ürünü önermiş de değildir. Yayından önce her portreyi izin veren gerçek bir kişinin fotoğrafıyla değiştirin.',
  '',
  '## Fotoğraflar',
  '',
  ...sections,
].join('\n');
writeFileSync(CREDITS, text);
console.log(`GORSEL-KAYNAKLARI.md yazıldı: ${photos.length} fotoğraf.`);
