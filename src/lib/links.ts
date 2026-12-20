import { env } from './env';
import buyCodes from '../data/buy-codes.json';

// Amazon Associates: amazon.com tag by default (most readers are in the US); OneLink on the
// Associates account sends other countries to their own store. -20 only earns on amazon.com.
const AMAZON_US_TAG = 'darkromfan-20'; // this site's own tracking ID on the US account (created 17 Dec 2026)

export function storeUrl(book: { title: string; author: string; isbn?: string | null; asin?: string | null }, store: string) {
  const kw = encodeURIComponent(`${book.title} ${book.author}`);
  if (store === 'bookshop') {
    const id = env('BOOKSHOP_AFFILIATE_ID');
    if (book.isbn && id) return `https://bookshop.org/a/${id}/${book.isbn}`;
    return `https://bookshop.org/search?keywords=${kw}`;
  }
  const tag = encodeURIComponent(env('AMAZON_TAG') || AMAZON_US_TAG);
  if (book.asin) return `https://www.amazon.com/dp/${book.asin}?tag=${tag}`;
  // Checked ASINs for recommendations saved without any code (src/data/buy-codes.json, key "title|author" in lower case).
  const known = book.isbn ? undefined : (buyCodes as Record<string, string>)[`${book.title}|${book.author}`.toLowerCase()];
  if (known) return `https://www.amazon.com/dp/${known}?tag=${tag}`;
  // A print book's ASIN is its ISBN-10, so a checked ISBN takes readers straight to the book page.
  const isbn10 = toIsbn10(book.isbn);
  if (isbn10) return `https://www.amazon.com/dp/${isbn10}?tag=${tag}`;
  // 979 ISBNs have no ISBN-10: an ISBN search still lands on that exact book.
  const isbn = (book.isbn || '').replace(/[^0-9X]/gi, '');
  if (isbn.length === 13) return `https://www.amazon.com/s?k=${isbn}&i=stripbooks&tag=${tag}`;
  return `https://www.amazon.com/s?k=${kw}&i=stripbooks&tag=${tag}`;
}

/** ISBN-10 for a 10-digit ISBN or a 978 ISBN-13; null otherwise. */
export function toIsbn10(raw?: string | null): string | null {
  const d = (raw || '').replace(/[^0-9X]/gi, '').toUpperCase();
  if (d.length === 10) return d;
  if (d.length !== 13 || !d.startsWith('978')) return null;
  const core = d.slice(3, 12);
  let sum = 0;
  for (let i = 0; i < 9; i++) sum += (10 - i) * Number(core[i]);
  const c = (11 - (sum % 11)) % 11;
  return core + (c === 10 ? 'X' : String(c));
}
