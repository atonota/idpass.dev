// The date a page last changed, from a real source and never from the build clock. Used for the
// DCTERMS.modified meta tag, the JSON-LD dateModified and (through the meta tag) the sitemap lastmod,
// so the three always agree.
//
// Source order for a record page in one language:
// 1. "updated" in the translation's front matter (YYYY-MM-DD), when the editor sets it by hand;
// 2. otherwise the newest commit date of the two content files: record.json and the language file;
// 3. otherwise (a file that has no commit yet, during local editing) the site's content check date.
// A shallow clone would give every file the date of its single commit, so the build stops there:
// CI checks out the full history (fetch-depth: 0).
import { execFileSync } from 'node:child_process';

const ISO = /^\d{4}-\d{2}-\d{2}$/;

// The build runs from the site folder; the bundled copy of this file lives elsewhere, so the git
// commands run at the top of the work tree, where log paths start.
let top = process.cwd();
const git = (args) => execFileSync('git', args, { cwd: top, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

let cache;

/** Map of repository path (src/content/...) to the date (YYYY-MM-DD) of its newest commit. */
export function contentCommitDates() {
  if (cache) return cache;
  cache = new Map();
  let inside = false;
  try {
    inside = git(['rev-parse', '--is-inside-work-tree']).trim() === 'true';
    if (inside) top = git(['rev-parse', '--show-toplevel']).trim();
  } catch {
    inside = false;
  }
  if (!inside) return cache;
  if (git(['rev-parse', '--is-shallow-repository']).trim() === 'true') {
    throw new Error('Page dates come from the git history, but this clone is shallow. Fetch the full history (actions/checkout with fetch-depth: 0).');
  }
  // Newest first: the first date seen for a path is its last change. %cs is the committer date.
  // --cc also lists a file that a merge commit itself changed (it differs from every parent), as
  // `git log -- <file>` does; without it an edit made while merging would not count.
  let date = null;
  for (const line of git(['log', '--cc', '--format=%x00%cs', '--name-only', '--', 'src/content']).split('\n')) {
    if (line.startsWith('\u0000')) date = line.slice(1);
    else if (line && date && !cache.has(line)) cache.set(line, date);
  }
  return cache;
}

/**
 * Last change of a record page in one language. dir: the record folder relative to the repository
 * root (src/content/<collection>/<id>). updated: the translation's optional front matter date.
 */
export function modifiedDate({ dir, locale, updated, fallback }) {
  if (updated !== undefined && updated !== null && updated !== '') {
    if (!ISO.test(String(updated))) throw new Error(`${dir}/${locale}.md: "updated" must be YYYY-MM-DD, not ${updated}`);
    return String(updated);
  }
  const dates = contentCommitDates();
  const found = [dates.get(`${dir}/record.json`), dates.get(`${dir}/${locale}.md`)].filter(Boolean).sort();
  return found.length ? found[found.length - 1] : fallback;
}
