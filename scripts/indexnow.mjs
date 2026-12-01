// Sends every published address to IndexNow (Bing, Yandex and the other engines that share it) after a
// deploy. It does nothing while SEARCH_INDEXING is false: pages say noindex, so there is nothing to tell.
// Usage: node scripts/indexnow.mjs [--dry-run]
import { buildRoutes, absoluteOf } from '../src/lib/routes.mjs';
import { INDEXNOW_KEY, SEARCH_INDEXING, SITE_ROOT_URL } from '../src/site.config.mjs';
import { readRecords } from './lib/records.mjs';

const dryRun = process.argv.includes('--dry-run');
if (!SEARCH_INDEXING) {
  console.log('IndexNow: indexing is switched off (SEARCH_INDEXING = false). Nothing was sent.');
  process.exit(0);
}
const urls = buildRoutes(readRecords())
  .filter((r) => r.key !== 'page:thank_you')
  .map((r) => absoluteOf(r.path));
const body = { host: new URL(SITE_ROOT_URL).host, key: INDEXNOW_KEY, keyLocation: `${SITE_ROOT_URL}${INDEXNOW_KEY}.txt`, urlList: urls };
if (dryRun) {
  console.log(`IndexNow (dry run): ${urls.length} addresses for ${body.host}.`);
  process.exit(0);
}
const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(body),
});
console.log(`IndexNow: ${urls.length} addresses sent, answer ${response.status}.`);
if (response.status >= 400) process.exit(1);
