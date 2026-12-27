// Takes full-page screenshots of the built site (dist) in Chromium for a visual review.
// Usage: node scripts/screens.mjs <out-dir> [path ...] [--widths=390,1366] [--banner] [--dark]
// Without --banner the consent choice is preset, so the banner stays closed. The language window is always preset as closed.
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';

const args = process.argv.slice(2);
const out = args[0] ?? 'screens';
const paths = args.slice(1).filter((a) => a.startsWith('/'));
const widths = (args.find((a) => a.startsWith('--widths='))?.split('=')[1] ?? '390,1366').split(',').map(Number);
const banner = args.includes('--banner');
const dark = args.includes('--dark');
const PORT = 4391;
mkdirSync(out, { recursive: true });

const server = spawn('npx', ['astro', 'preview', '--ignore-lock', '--host', '127.0.0.1', '--port', String(PORT)], { stdio: 'ignore' });
const base = `http://127.0.0.1:${PORT}`;
for (let i = 0; i < 240; i += 1) {
  try {
    if ((await fetch(`${base}/de`)).ok) break;
  } catch {}
  await new Promise((r) => setTimeout(r, 500));
}
const browser = await chromium.launch();
try {
  for (const width of widths) {
    const context = await browser.newContext({
      viewport: { width, height: width < 600 ? 844 : 900 },
      colorScheme: dark ? 'dark' : 'light',
      storageState: banner
        ? { cookies: [], origins: [{ origin: base, localStorage: [{ name: 'site-language', value: 'closed' }] }] }
        : { cookies: [], origins: [{ origin: base, localStorage: [{ name: 'site-language', value: 'closed' }, { name: 'idpass-consent', value: JSON.stringify({ v: 1, date: new Date().toISOString(), analytics: false, marketing: false }) }] }] },
    });
    const page = await context.newPage();
    for (const path of paths.length ? paths : ['/de']) {
      await page.goto(base + path, { waitUntil: 'load' });
      // Lazy photos load only near the viewport: scroll through the page once.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 60));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(400);
      const name = `${path.replace(/^\//, '').replace(/\//g, '_') || 'root'}-${width}${dark ? '-dark' : ''}${banner ? '-banner' : ''}.png`;
      await page.screenshot({ path: `${out}/${name}`, fullPage: !banner });
      console.log(name);
    }
    await context.close();
  }
} finally {
  await browser.close();
  server.kill();
}
