// Plain Turkish audit of the built Turkish pages. Extracts the main text of every page under dist/tr
// into .tmp/turkce/*.md and runs the shared audit script on each file. Usage: npm run test:turkce
// (after npm run build).
// Owner's decision of 1 Dec 2026 ("Tamamen zengin dil"): Turkish page copy on this site is written in
// the same rich style as German and English, so the plain-language limits no longer apply to it. The
// audit therefore only reports its findings and exits 0. Pass --strict to fail on writing errors again.
// Grammar-independent rules (no mixed languages, no "·", "→" or "/" joins, "siz" in interface strings)
// stay enforced by the Playwright tests.
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync, rmSync } from 'node:fs';
import { join, relative } from 'node:path';
import { spawnSync } from 'node:child_process';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(ROOT, 'dist');
const OUT = join(ROOT, '.tmp', 'turkce');
const AUDIT = join(homedir(), '.claude/skills/coding-standards/scripts/yalin-turkce-denetim.mjs');

const files = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    // Folder copies (X/index.html next to X.html) repeat a page; they are not audited twice.
    else if (p.endsWith('.html') && !(name === 'index.html' && existsSync(`${dir}.html`))) files.push(p);
  }
};
walk(join(DIST, 'tr'));
files.push(join(DIST, 'tr.html'));

const decode = (s) => s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
function toMarkdown(html) {
  const main = /<main[^>]*>([\s\S]*?)<\/main>/.exec(html)?.[1] ?? '';
  return decode(
    main
      .replace(/<(script|style|svg|pre|code|noscript)[\s\S]*?<\/\1>/g, '')
      .replace(/<h[1-4][^>]*>/g, '\n\n## ')
      .replace(/<\/h[1-4]>/g, '\n\n')
      .replace(/<li[^>]*>/g, '\n- ')
      .replace(/<(p|dd|dt|summary|figcaption|blockquote|tr|div|section|article|span class="status")[^>]*>/g, '\n\n')
      .replace(/<[^>]+>/g, ' ')
      .replace(/[ \t]+/g, ' ')
      .replace(/\n\s*\n\s*\n+/g, '\n\n'),
  ).trim();
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
let errors = 0;
let warnings = 0;
const byRule = new Map();
for (const file of files) {
  const name = relative(DIST, file).replace(/\//g, '__').replace(/\.html$/, '.md');
  const target = join(OUT, name);
  writeFileSync(target, `${toMarkdown(readFileSync(file, 'utf8'))}\n`);
  const run = spawnSync('node', [AUDIT, '--json', target], { encoding: 'utf8' });
  if (run.status === 2) {
    console.error(`Denetim çalışmadı: ${name}\n${run.stderr}`);
    process.exit(2);
  }
  let findings = [];
  try {
    findings = JSON.parse(run.stdout).sonuclar.flatMap((r) => r.bulgular);
  } catch {
    findings = [];
  }
  for (const f of findings) {
    if (f.duzey === 'HATA') {
      errors += 1;
      console.log(`HATA ${name}:${f.satir} ${f.kural} | ${f.parca}`);
    } else {
      warnings += 1;
      byRule.set(f.kural, (byRule.get(f.kural) ?? 0) + 1);
      if (process.env.AYRINTI) console.log(`UYARI ${name}:${f.satir} ${f.kural} | ${f.parca}`);
    }
  }
}
for (const [rule, n] of [...byRule].sort((a, b) => b[1] - a[1])) console.log(`${n} uyarı: ${rule}`);
console.log(`${files.length} Türkçe sayfa denetlendi. Hata: ${errors}. Uyarı: ${warnings}. Dosyalar: ${relative(ROOT, OUT)}`);
process.exit(errors && process.argv.includes('--strict') ? 1 : 0);
