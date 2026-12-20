import type { APIRoute } from 'astro';
import { searchItems } from '../../lib/amazon-creators';
export const maxDuration = 60;
// Unlisted helper: candidate Amazon editions for books the comp page could not match. Titles, bindings and image links only.
const LIST: [string, string][] = [
  ['The Death of Jane Lawrence', 'Caitlin Starling'], ['Crawl Space', 'Bamforth'], ['Buy Me', 'Alexa Riley'],
  ["Taking What's His", 'Alexa Riley'], ['Beasting Beauty', 'Madison Faye'], ['Doctor Babymaker', 'Madison Faye'],
  ['The Professor', 'Serena Akeroyd'], ["The Inmate's Obsession", 'Alexa Riley'], ['Bought by the Bratva', 'Bianca Cole'],
  ['The Missing Link', 'Sevilla'], ['The Auction', 'Sadie Kincaid'], ['The Auction', 'Maggie Cole'], ['Coach', 'Alexa Riley'],
  ['Beauty Touched the Beast', 'Skye Warren'], ['The Wife Upstairs', 'Rachel Hawkins'], ["Mafia Boss' Nanny", 'Kasi Ryan'],
  ['The Auction Kings of Ruin', 'L. Knight'], ['Filthy', 'Serena Akeroyd'], ["Arran's Obsession", 'Jolie Vines'],
  ['Bullet to the Heart', 'Lea Griffith'], ['Private Property', 'Skye Warren'],
];
export const GET: APIRoute = async ({ url }) => {
  const from = Number(url.searchParams.get('from') || 0);
  const out: any[] = [];
  const end = Date.now() + 48000;
  for (const [t, a] of LIST.slice(from)) {
    if (Date.now() > end) break;
    let r = await searchItems(`${t} ${a}`);
    if (r.status === 429) { await new Promise((s) => setTimeout(s, 3000)); r = await searchItems(`${t} ${a}`); }
    const items = (r.body?.searchResult?.items || []).map((it: any) => ({
      asin: it.asin, title: it.itemInfo?.title?.displayValue, by: (it.itemInfo?.byLineInfo?.contributors || []).map((c: any) => c.name).join('/'),
      binding: it.itemInfo?.classifications?.binding?.displayValue, img: it.images?.primary?.large?.url, w: it.images?.primary?.large?.width, h: it.images?.primary?.large?.height,
    }));
    out.push({ book: `${t}|${a}`, status: r.status, items });
    await new Promise((s) => setTimeout(s, 1300));
  }
  return new Response(JSON.stringify({ next: from + out.length, out }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
};
