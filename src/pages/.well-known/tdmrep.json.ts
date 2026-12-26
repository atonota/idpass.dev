// W3C TDM Reservation Protocol: no reservation, text and data mining is allowed on the whole site.
import { tdmrep } from '../../lib/robots.mjs';

export function GET() {
  return new Response(`${JSON.stringify(tdmrep(), null, 2)}\n`, { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
