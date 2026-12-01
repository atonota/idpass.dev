import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
const server = spawn('npx', ['astro', 'preview', '--host', '127.0.0.1', '--port', '4392'], { stdio: 'ignore' });
for (let i = 0; i < 240; i++) { try { if ((await fetch('http://127.0.0.1:4392/de')).ok) break; } catch {} await new Promise(r => setTimeout(r, 500)); }
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 320, height: 568 } });
await p.goto('http://127.0.0.1:4392/de/unternehmen/karriere/mid-level-full-stack-entwickler-typescript-python');
await p.evaluate(() => document.fonts.ready);
console.log(await p.evaluate(() => {
  const out = [];
  const w = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    const i = n.textContent.indexOf('TypeScript'); if (i < 0) continue;
    const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 10);
    const tops = new Set([...r.getClientRects()].map(x => Math.round(x.top)));
    if (tops.size > 1) out.push(n.parentElement.tagName + '.' + n.parentElement.className + ' | ' + getComputedStyle(n.parentElement).hyphens + ' ' + getComputedStyle(n.parentElement).fontSize + ' w=' + n.parentElement.getBoundingClientRect().width);
  }
  return out.join('\n');
}));
await b.close(); server.kill();
