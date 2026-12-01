// Page middleware. It runs for every page while the static site is built (and in the dev server).
// Its only job: give the decorative colour marks of the page their hues (src/lib/hues.mjs).
import { defineMiddleware } from 'astro:middleware';
import { assignHues } from './lib/hues.mjs';

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  if (!(response.headers.get('content-type') ?? '').includes('text/html')) return response;
  const html = await response.text();
  return new Response(assignHues(html, context.url.pathname), { status: response.status, statusText: response.statusText, headers: response.headers });
});
