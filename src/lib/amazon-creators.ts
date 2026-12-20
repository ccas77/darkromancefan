import { env } from './env';

// Amazon Creators API (replaced PA-API 5.0). Credentials live only in Vercel env vars:
// AMAZON_CREATORS_ID, AMAZON_CREATORS_SECRET, AMAZON_CREATORS_VERSION. Never return them.
const TOKEN_URL: Record<string, string> = {
  '3.1': 'https://api.amazon.com/auth/o2/token',
  '3.2': 'https://api.amazon.co.uk/auth/o2/token',
  '3.3': 'https://api.amazon.co.jp/auth/o2/token',
};
const API = 'https://creatorsapi.amazon/catalog/v1';
const MARKETPLACE = 'www.amazon.com';
const TAG = 'darkromfan-20';

let cached: { token: string; until: number } | null = null;

export function creatorsConfigured() {
  return { id: !!env('AMAZON_CREATORS_ID'), secret: !!env('AMAZON_CREATORS_SECRET'), version: env('AMAZON_CREATORS_VERSION').trim() || null };
}

async function token(): Promise<string> {
  if (cached && cached.until > Date.now()) return cached.token;
  const version = env('AMAZON_CREATORS_VERSION').trim().replace(/^v/i, '');
  const url = TOKEN_URL[version];
  if (!url) throw new Error(`Unsupported credential version "${version}" (expected 3.1, 3.2 or 3.3)`);
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ grant_type: 'client_credentials', client_id: env('AMAZON_CREATORS_ID').trim(), client_secret: env('AMAZON_CREATORS_SECRET').trim(), scope: 'creatorsapi::default' }),
  });
  const body: any = await res.json().catch(() => ({}));
  if (!res.ok || !body.access_token) throw new Error(`Token request failed (${res.status}): ${body.error || ''} ${body.error_description || ''}`.trim());
  cached = { token: body.access_token, until: Date.now() + (Number(body.expires_in || 3600) - 120) * 1000 };
  return cached.token;
}

async function call(op: string, payload: any) {
  const res = await fetch(`${API}/${op}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${await token()}`, 'Content-Type': 'application/json', 'x-marketplace': MARKETPLACE },
    body: JSON.stringify({ marketplace: MARKETPLACE, partnerTag: TAG, ...payload }),
  });
  const text = await res.text();
  let body: any; try { body = JSON.parse(text); } catch { body = text.slice(0, 800); }
  return { status: res.status, ok: res.ok, body };
}

const RES = ['itemInfo.title', 'itemInfo.byLineInfo', 'itemInfo.classifications', 'itemInfo.contentInfo', 'itemInfo.externalIds', 'images.primary.large'];

export const getItems = (asins: string[]) => call('getItems', { itemIds: asins.slice(0, 10), itemIdType: 'ASIN', resources: RES });
export const searchItems = (keywords: string, itemCount = 10) => call('searchItems', { keywords, searchIndex: 'Books', itemCount, resources: RES });
