// Bots, link checkers, previews and prefetches are redirected but not counted as clicks.
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|whatsapp|telegram|discord|curl|wget|python|httpx|axios|node-fetch|go-http|java\/|headless|lighthouse|pingdom|uptime|monitor|scan/i;

export function isBot(request: Request) {
  const ua = request.headers.get('user-agent') || '';
  const prefetch = /prefetch|prerender/i.test(request.headers.get('sec-purpose') || request.headers.get('purpose') || '');
  return !ua || BOT.test(ua) || prefetch;
}

/** What we keep about a buy-link click. A real reader's click comes from one of our own pages,
 *  so it carries our site as the referrer; requests that arrive straight at /go/ are marked suspect. */
export function clickMeta(request: Request) {
  const ua = (request.headers.get('user-agent') || '').slice(0, 300);
  let ref = '';
  try { ref = new URL(request.headers.get('referer') || '').hostname; } catch {}
  const country = request.headers.get('x-vercel-ip-country') || '';
  const quality = /(^|\.)darkromancefan\.com$/.test(ref) ? 'real' : 'suspect';
  return { ua, referer: ref, country, quality };
}
