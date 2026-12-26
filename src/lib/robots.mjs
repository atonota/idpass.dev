// Robots meta directives for the pages. Pure functions, so the tests can check both indexing states.
// robots.txt, ai.txt, tdmrep.json, llms.txt and the sitemap come from the shared bulunabilirlik package
// (settings: bulunabilirlik.config.mjs).

/**
 * Content of the robots meta tag for a page.
 * While indexing is off, every page says "noindex, nofollow". When it is on, pages that must never be
 * indexed (thank you, 404, the root redirect) say "noindex", and every other page allows large image
 * previews (max-image-preview:large). No snippet limits: nosnippet and max-snippet stay unused.
 */
export function robotsContent({ indexable, searchIndexing }) {
  if (!searchIndexing) return 'noindex, nofollow';
  return indexable ? 'max-image-preview:large' : 'noindex';
}

/** Query parameters the contact page reads; they never create indexable pages. */
export const CONTEXT_PARAMS = ['intent', 'product_id', 'service_id', 'solution_id', 'job_id'];
