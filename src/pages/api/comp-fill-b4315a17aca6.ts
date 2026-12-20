import type { APIRoute } from 'astro';
import { fillComp } from '../../lib/comp';
export const maxDuration = 60;
// Unlisted helper for the private comp page: looks up books with the Amazon Creators API. Returns titles and status only.
export const GET: APIRoute = async () => {
  const r = await fillComp(40, Date.now() + 45000);
  return new Response(JSON.stringify(r), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
};
