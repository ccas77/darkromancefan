import type { APIRoute } from 'astro';
import { q, one } from '../../lib/db';
import { storeUrl } from '../../lib/links';
import { isBot, clickMeta } from '../../lib/bots';

// Outbound buy links go through here so real reader clicks can be counted for reporting.
export const GET: APIRoute = async ({ params, url, request }) => {
  const store = url.searchParams.get('store') === 'bookshop' ? 'bookshop' : 'amazon';
  const book = await one(`SELECT * FROM books WHERE slug=$1 AND deleted_at IS NULL`, [params.slug]);
  if (!book) return new Response('Not found', { status: 404 });
  if (!isBot(request)) { const m = clickMeta(request); await q(`INSERT INTO clicks (book_id, store, quality, ua, referer, country) VALUES ($1,$2,$3,$4,$5,$6)`, [book.id, store, m.quality, m.ua, m.referer, m.country]); }
  return new Response(null, { status: 302, headers: { Location: storeUrl(book, store), 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' } });
};
