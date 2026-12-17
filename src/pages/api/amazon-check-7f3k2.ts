import type { APIRoute } from 'astro';
import { creatorsConfigured, getItems, searchItems } from '../../lib/amazon-creators';

// TEMPORARY one-off connection test (17 Dec 2026). Returns status only, never credentials. Remove after use.
export const GET: APIRoute = async () => {
  const cfg = creatorsConfigured();
  const out: any = { configured: cfg };
  try {
    const s = await searchItems('Lights Out Navessa Allen');
    out.search = { status: s.status, body: s.body };
    const g = await getItems(['1638932247']);
    out.items = { status: g.status, body: g.body };
  } catch (e: any) { out.error = String(e?.message || e).slice(0, 400); }
  return new Response(JSON.stringify(out, null, 1).slice(0, 6000), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
};
