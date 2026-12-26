// CI gate for answer engines and search engines, run after the build and before the Pages upload:
// node scripts/check-answer-engine.mjs [dist]
// It fails when JSON-LD is invalid or says what the page does not show, when a page needs JavaScript
// for its main content, or when a page date is not its real content date.
// The bulunabilirlik package check (npx bulunabilirlik check) covers robots, llms and the Markdown copies.
import { relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { COMPANY, SITE_ROOT_URL } from '../src/site.config.mjs';
import { absoluteOf, buildRoutes } from '../src/lib/routes.mjs';
import { dateProblems, gitDateOf, jsonLdProblems, noScriptProblems } from './lib/answer-engine.mjs';
import { readRecords } from './lib/records.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const dist = process.argv[2] ?? 'dist';

/** Expected date of every published page: "updated" in the front matter, else the git date of its files. */
export function expectedDates(records) {
  const routes = buildRoutes(records);
  const byKey = new Map(records.map((r) => [r.type === 'page' ? `page:${r.id}` : `${r.type}:${r.id}`, r]));
  const out = new Map();
  for (const route of routes) {
    const record = byKey.get(route.key);
    const updated = record.t[route.locale].updated;
    const files = [record.recordFile, record.files[route.locale]].map((f) => relative(ROOT, f));
    const date = updated ?? gitDateOf(ROOT, files);
    if (date) out.set(absoluteOf(route.path), date);
  }
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const records = readRecords();
  const groups = {
    'JSON-LD': jsonLdProblems(dist, { company: COMPANY.legal_company_name || undefined }),
    'Content without JavaScript': noScriptProblems(dist),
    'Page dates': dateProblems(dist, { siteRoot: SITE_ROOT_URL, expected: expectedDates(records) }),
  };
  let failed = 0;
  for (const [name, problems] of Object.entries(groups)) {
    if (!problems.length) {
      console.log(`ok   ${name}`);
      continue;
    }
    failed += problems.length;
    console.error(`FAIL ${name}: ${problems.length} problem(s)`);
    for (const p of problems.slice(0, 40)) console.error(`  ${p}`);
    if (problems.length > 40) console.error(`  … and ${problems.length - 40} more`);
  }
  if (failed) process.exit(1);
  console.log('Answer-engine check passed.');
}
