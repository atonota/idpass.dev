import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';

// Static checks of the build output, the deploy workflow and the owner's scripts. They read files
// only, so one engine is enough.
test.beforeEach(({}, info) => {
  test.skip(info.project.name !== 'chromium', 'Static check.');
});

const ROOT = new URL('..', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');

test('the Pages upload keeps hidden folders, so .well-known/security.txt is published', () => {
  const workflow = readFileSync(join(ROOT, '.github/workflows/deploy.yml'), 'utf8');
  const lines = workflow.split('\n');
  const start = lines.findIndex((l) => l.includes('uses: actions/upload-pages-artifact@'));
  expect(start, 'the workflow uploads a Pages artifact').toBeGreaterThan(-1);
  // The step ends where the next step of the same list begins.
  const indent = lines[start].search(/\S/);
  const stepStart = lines.slice(0, start + 1).findLastIndex((l) => /^\s*- /.test(l));
  const stepIndent = lines[stepStart].search(/\S/);
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((l) => l.trim() !== '' && l.search(/\S/) <= stepIndent);
  const step = [lines[start], ...(end === -1 ? rest : rest.slice(0, end))].join('\n');
  expect(indent).toBeGreaterThan(0);
  expect(step).toMatch(/^\s+include-hidden-files:\s*true\s*$/m);
  expect(existsSync(join(DIST, '.well-known/security.txt')), 'security.txt is built').toBe(true);
});

/** Every X.html whose X/ folder also exists, relative to dist. */
function pagesWithFolders() {
  const found: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (name.endsWith('.html') && name !== 'index.html') {
        const folder = full.slice(0, -'.html'.length);
        if (existsSync(folder) && statSync(folder).isDirectory()) found.push(full.slice(DIST.length + 1));
      }
    }
  };
  walk(DIST);
  return found;
}

test('every page that shares its name with a folder has an identical folder index copy', () => {
  const pages = pagesWithFolders();
  // de, en-gb, tr and the listing pages with detail pages under them. Services and customer stories
  // are sample content and are not built (26 Dec 2026), so their listing pages have no folder.
  expect(pages.length).toBeGreaterThanOrEqual(3 * 6);
  for (const page of pages) {
    const copy = join(DIST, page.slice(0, -'.html'.length), 'index.html');
    expect(existsSync(copy), `${page} has ${copy.slice(DIST.length + 1)}`).toBe(true);
    expect(readFileSync(copy).equals(readFileSync(join(DIST, page))), `${page} copy is byte-identical`).toBe(true);
  }
});

test('the folder copies stay out of sitemap.xml', () => {
  const xml = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  expect(locs.filter((l) => /\/index(\.html)?$|\.html$|\/$/.test(l))).toEqual([]);
});

test('the demo list names every item of the owner\'s checklist exactly once', async () => {
  execFileSync('node', ['scripts/demo-report.mjs'], { cwd: ROOT });
  const { ownerChecklist } = await import('../scripts/lib/checklist.mjs');
  const items = ownerChecklist();
  const report = readFileSync(join(ROOT, 'DEMO-ICERIK-LISTESI.md'), 'utf8');
  const reportCount = Number(/Listede (\d+) madde var/.exec(report)?.[1] ?? -1);
  const reportItems = report.split('\n').filter((l) => /^- \[ \] /.test(l)).length;
  expect(items.length, 'sample content remains today').toBeGreaterThan(0);
  expect(reportCount).toBe(items.length);
  expect(reportItems).toBe(items.length);
  expect(report, 'the list is no lock any more').not.toContain('check:publish');
});

test('no built file name contains ".." (some proxies and CDNs reject it)', () => {
  const bad: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (name.includes('..')) bad.push(full.slice(DIST.length + 1));
      if (statSync(full).isDirectory()) walk(full);
    }
  };
  walk(DIST);
  expect(bad).toEqual([]);
});

test('no content or message file uses an old status word', () => {
  const messages = (code: string) => JSON.parse(readFileSync(join(ROOT, `src/i18n/${code}.json`), 'utf8'));
  expect(['de-DE', 'en-GB', 'tr-TR'].map((c) => messages(c).report.ready)).toEqual(['Verfügbar', 'Available', 'Hazır']);
  // The old labels and the sentences that used them as a status. Plain verbs ("bis eine Prüfung fertig
  // ist"), project phases ("P1 and P2 are finished", "fertiggestellt") and the decision result "ready"
  // of the application layer are not status labels and stay.
  const OLD: Record<string, RegExp> = {
    'de-DE': /„Fertig“|\bFertig\b|\b(ist|sind|schon) fertig\b/,
    'en-GB': /“Ready”|"Ready"|\bReady\b|\bFinished\b/,
    'tr-TR': /\bBitti\b/,
  };
  const hits: string[] = [];
  const check = (code: string, text: string, where: string) => {
    const found = OLD[code].exec(text)?.[0];
    if (found) hits.push(`${where}: ${found}`);
  };
  // Message files.
  for (const code of Object.keys(OLD)) check(code, JSON.stringify(messages(code)), `src/i18n/${code}.json`);
  // Every record: its translation files and the per-language strings in record.json.
  const root = join(ROOT, 'src/content');
  for (const folder of readdirSync(root)) {
    for (const id of readdirSync(join(root, folder))) {
      const dir = join(root, folder, id);
      if (!statSync(dir).isDirectory()) continue;
      for (const code of Object.keys(OLD)) check(code, readFileSync(join(dir, `${code}.md`), 'utf8'), `${folder}/${id}/${code}.md`);
      const walk = (value: any): void => {
        if (Array.isArray(value)) value.forEach(walk);
        else if (value && typeof value === 'object') {
          for (const [key, v] of Object.entries(value)) {
            if (key in OLD && typeof v === 'string') check(key, v, `${folder}/${id}/record.json`);
            else walk(v);
          }
        }
      };
      walk(JSON.parse(readFileSync(join(dir, 'record.json'), 'utf8')));
    }
  }
  expect(hits).toEqual([]);
});

// Owner's decision, 24 Dec 2026: the sign-in address is live, so the product page says it runs there.
test('the product page says the sign-in address runs (G-158 is live)', () => {
  const root = join(ROOT, 'src/content/products');
  const hits: string[] = [];
  for (const product of readdirSync(root)) {
    for (const file of ['de-DE.md', 'en-GB.md', 'tr-TR.md']) {
      const text = readFileSync(join(root, product, file), 'utf8');
      for (const line of text.split('\n')) {
        if (/\{\{LOGIN_HOST\}\}/.test(line) && /läuft unter|\bruns at\b|adresinde çalışır\b/.test(line)) hits.push(`${product}/${file}`);
      }
    }
  }
  for (const file of ['de-DE.md', 'en-GB.md', 'tr-TR.md']) expect(hits, file).toContain(`idp-pass/${file}`);
});

test('the site makes no claim that guideline addresses differ from the configured ones', () => {
  const root = join(ROOT, 'src/content');
  const hits: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (name.endsWith('.md')) {
        const text = readFileSync(full, 'utf8');
        if (/api\.login|ältere Adress|older address|adres örnekleri (eski|farklı)/i.test(text)) hits.push(full.slice(root.length + 1));
      }
    }
  };
  walk(root);
  expect(hits).toEqual([]);
});

// Owner's decision, 24 Dec 2026: the site presents the product as finished. The built pages carry no
// product status sentence such as "not live yet", "planned feature" or "provisional prices". Three
// things stay on purpose: the Verify module (it has no code and no provider, so its own page and its
// card say "planned"), the accessibility statement's known limits, and process words such as "planned
// maintenance" or "a membership is still missing", which describe a flow, not the product's status.
test('no built page describes the product as unfinished', () => {
  const STATUS: RegExp[] = [
    // Turkish
    /henüz (kullanıma açılmadı|canlıda değil|yapılmadı|yazılmadı|denenmedi|yayımlanmadı|hazır değil)/i,
    /(iş ortaklığı modeli|tedarikçi süreci) henüz yok/i,
    /kullanıma açılmadı(ğı)?/i,
    /planlanan (özellik|akış)/i,
    /yol haritasında/i,
    /geliştirme durumu/i,
    /var olmayan hiçbir şeyi/i,
    /fiyatlar geçicidir|\(geçici\)/i,
    /canlıya çıkınca/i,
    /“planlandı” deriz/i,
    /hiçbiri kullanıma açık değil/i,
    /ne kadar ilerlediğini|hangi aşamada olduğunu/i,
    /nelerin eksik olduğunu|hangisinin plan olduğunu/i,
    /giriş sunacak|neler sunacak/i,
    // English
    /not live yet|is not yet on paid sale/i,
    /still in development/i,
    /has not been built yet|not been written yet|neither has been tried/i,
    /pieces are still missing|code for it is still missing|what is still missing/i,
    /what is still planned|which features are planned|the planned flow/i,
    /we show nothing that does not exist/i,
    /provisional|final price list/i,
    /no partner model yet|no supplier process yet/i,
    /once the product is live|once \S+ is live|before \S+ goes live/i,
    /on the roadmap it follows/i,
    /how far (each|a capability|the work)/i,
    /we call it “planned”/i,
    /is to give you|will offer you/i,
    /none of them can be used today/i,
    /where development stands|current stage of development/i,
    // German
    /noch nicht in Betrieb|in Betrieb geht/i,
    /noch nicht gebaut|noch nicht erprobt|Code dafür noch fehlt|Bausteine fehlen noch|was noch fehlt/i,
    /was noch geplant ist|welche Funktionen geplant sind|den geplanten Ablauf/i,
    /wir zeigen nichts, was es nicht gibt/i,
    /vorläufig|endgültige Preisliste/i,
    /Partnermodell gibt es noch nicht|Verfahren für Lieferanten gibt es noch nicht/i,
    /wenn das Produkt in Betrieb ist|sobald \S+ in Betrieb ist/i,
    /im Fahrplan als Phase/i,
    /wie weit (jede|eine Funktion|die Arbeit)/i,
    /„geplant“, was geplant ist/i,
    /soll Ihnen eine Anmeldung|bieten wird/i,
    /noch keines davon nutzbar/i,
    /Entwicklungsstand|Noch nicht verfügbar/i,
  ];
  // The Verify page tells the truth about a module without code: it stays as it is.
  const VERIFY_PAGES = /(^|\/)(urunler|products|produkte)\/verify(\/index)?\.html$/;
  const hits: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (name.endsWith('.html')) {
        const rel = full.slice(DIST.length + 1);
        if (VERIFY_PAGES.test(rel)) continue;
        const html = readFileSync(full, 'utf8');
        const metas = [...html.matchAll(/<meta[^>]+content="([^"]*)"/g)].map((m) => m[1]).join('\n');
        const text = (html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ') + '\n' + metas)
          .replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
        for (const re of STATUS) {
          const found = re.exec(text)?.[0];
          if (found) hits.push(`${rel}: ${found}`);
        }
      }
    }
  };
  walk(DIST);
  expect(hits).toEqual([]);
});
