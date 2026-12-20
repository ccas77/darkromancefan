import type { APIRoute } from 'astro';
import { q, one } from '../../../lib/db';
import { storeUrl } from '../../../lib/links';
import { isBot, clickMeta } from '../../../lib/bots';

// Buy links for "books like X" recommendations. Counted against the page they were clicked on.
export const GET: APIRoute = async ({ params, request }) => {
  // A recommendation linked to a book page falls back to that book's ASIN/ISBN, so the button never ends in a search.
  const r = await one(`SELECT r.*, COALESCE(r.asin, b.asin) AS asin, COALESCE(r.isbn, b.isbn) AS isbn FROM book_recs r LEFT JOIN books b ON b.id=r.linked_book_id AND b.deleted_at IS NULL WHERE r.id=$1`, [Number(params.id) || 0]);
  if (!r) return new Response('Not found', { status: 404 });
  if (!isBot(request)) { const m = clickMeta(request); await q(`INSERT INTO clicks (book_id, store, rec_id, quality, ua, referer, country) VALUES ($1,'amazon',$2,$3,$4,$5,$6)`, [r.book_id, r.id, m.quality, m.ua, m.referer, m.country]); }
  return new Response(null, { status: 302, headers: { Location: storeUrl(r, 'amazon'), 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' } });
};
