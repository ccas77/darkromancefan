import list from '../data/comp-list.json';
import { q } from './db';
import { searchItems } from './amazon-creators';

export const compGroups = list as { name: string; type: string; comparesTo: string; books: { title: string; author: string }[] }[];
/** Books whose Amazon match was the wrong edition: the page links them to an Amazon search instead. */
export const COMP_NO_MATCH = new Set(["arran's obsession|jolie vines"]);
/** Flat covers in place of the 3D mockups and audiobook squares Amazon returned (owner, 20 Dec 2026). null = show the title card. */
const C = 'https://www.darkromancefan.com/covers/books/';
export const COMP_COVER: Record<string, string | null> = {
  "depraved boys|sofia daniel": "https://m.media-amazon.com/images/I/417lWEQ4aYL._SL500_.jpg",
  "the villain duology|victoria vale": "https://m.media-amazon.com/images/I/81H6+ICk4jL._UF1000,1000_QL80_.jpg",
  "don't tease me|renee rose": "https://m.media-amazon.com/images/I/71CiH1tw9DL._AC_UF894,1000_QL80_.jpg",
  "bullet to the heart|lea griffith": "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1380129356i/18586075.jpg",
  "beauty touched the beast|skye warren": "/covers/comp/beauty-touched-the-beast.jpg",
  "bought by the bratva|bianca cole": "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1724406728i/218009010.jpg",
  "doctor babymaker|madison faye": "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1516373240i/37975294.jpg",
  "crawl space|j.n. bamforth": "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1757688532i/241474136.jpg",
  "the missing link|j.m. sevilla": "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1384114578i/18717917.jpg",
  "arran's obsession|jolie vines": "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1718365202i/209231358.jpg",
  'ruthless creatures|j.t. geissinger': C + 'ruthless-creatures.jpg',
  'vow of deception|rina kent': C + 'vow-of-deception.jpg',
  'nero|s.j. tilly': 'https://m.media-amazon.com/images/I/' + '41tpkEIIBYL._SL500_.jpg',
  'carnal urges|j.t. geissinger': 'https://m.media-amazon.com/images/I/' + '41JrACeuOTL._SL500_.jpg',
  'brutal vows|j.t. geissinger': C + 'brutal-vows.jpg',
  'pink ink|avina st. graves': C + 'pink-ink.jpg',
  'pen pal|j.t. geissinger': 'https://m.media-amazon.com/images/I/41fSaVjwEiL._SL500_.jpg',
  'gothikana|runyx': C + 'gothikana.jpg',
  'enigma|runyx': C + 'enigma-runyx.jpg',
  'chasing the wild|elliott rose': 'https://m.media-amazon.com/images/I/' + '51R+k9dbz2L._SL500_.jpg',
  'one dark kiss|rebecca zanetti': 'https://m.media-amazon.com/images/I/' + '51i9lLEh2XL._SL500_.jpg',
  'king|s.j. tilly': 'https://m.media-amazon.com/images/I/' + '41s9YsIBVfL._SL500_.jpg',
  'dom|s.j. tilly': 'https://m.media-amazon.com/images/I/' + '412gOEVZGHL._SL500_.jpg',
  'the kiss thief|l.j. shen': C + 'the-kiss-thief.jpg',
  'hans|s.j. tilly': C + 'hans-sj-tilly.jpg',
  'killing sarai|j.a. redmerski': C + 'killing-sarai.jpg',
  'dirty hearts|khardine gray': 'https://m.media-amazon.com/images/I/41YW5qOJPwL._SL500_.jpg',
  'private property|skye warren': C.replace('/books/', '/comp/') + 'private-property-skye-warren.jpg',
  'buy me|alexa riley': C.replace('/books/', '/comp/') + 'buy-me-alexa-riley.jpg',
  'coach|alexa riley': C.replace('/books/', '/comp/') + 'coach-alexa-riley.jpg',
  "the inmate's obsession|alexa riley": C.replace('/books/', '/comp/') + 'the-inmates-obsession.jpg',
  'the professor|serena akeroyd': C + 'the-professor-akeroyd.jpg',
  'the death of jane lawrence|caitlin starling': 'https://m.media-amazon.com/images/I/41LGuTazqXL._SL500_.jpg',
  'the auction (wages of sin)|sadie kincaid': 'https://m.media-amazon.com/images/I/515y7Ix0BCL._SL500_.jpg',
  'the auction (club indulgence)|maggie cole': 'https://m.media-amazon.com/images/I/516GVm35-rL._SL500_.jpg',
  'the auction (kings of ruin)|l. knight': 'https://m.media-amazon.com/images/I/41P9mSZ4r6L._SL500_.jpg',
  'filthy|serena akeroyd': 'https://m.media-amazon.com/images/I/417cZubg4OL._SL500_.jpg',
  'the wife upstairs|rachel hawkins': 'https://m.media-amazon.com/images/I/51vt5S0IsyL._SL500_.jpg',
};
/** Exact Amazon editions found by hand for books the first pass missed (20 Dec 2026). */
export const COMP_ASIN: Record<string, string> = {
  "depraved boys|sofia daniel": "B09S194SCG",
  "the villain duology|victoria vale": "1984994239",
  "don't tease me|renee rose": "163720048X",
  "bought by the bratva|bianca cole": "B07Y36VS91",
  'the death of jane lawrence|caitlin starling': '1250769582',
  'the auction (wages of sin)|sadie kincaid': 'B0FKYTDBKF',
  'the auction (club indulgence)|maggie cole': 'B0BGD2QYHS',
  'the auction (kings of ruin)|l. knight': 'B0BHV14SJL',
  'filthy|serena akeroyd': 'B08HRCYXX8',
  'the wife upstairs|rachel hawkins': '1250245508',
  'the professor|serena akeroyd': 'B07VDL3VX1',
};
export const compKey = (t: string, a: string) => `${t}|${a}`.toLowerCase();

const norm = (s: string) => (s || '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g, '');
const BAD = /(collection|box(ed)? set|books? set|\bset\b|series \d|bundle|spanish|portuguese|french|german|italian|edition\)|coloring|colouring|sticker|cookbook|journal|notebook|calendar)/i;

/** Pick the single English edition of this exact book from a Creators API search. */
export function pick(items: any[], title: string, author: string) {
  const want = norm(title.replace(/\((mm)\)/i, '').replace(/ series| trilogy/i, ''));
  const surnames = author.split(/ and |&|,/).map((p) => norm(p.trim().split(' ').pop() || '')).filter(Boolean);
  const scored = (items || []).map((it: any) => {
    const t = it.itemInfo?.title?.displayValue || '';
    const people = (it.itemInfo?.byLineInfo?.contributors || []).map((c: any) => norm(c.name)).join(' ');
    const binding = it.itemInfo?.classifications?.binding?.displayValue || '';
    const langs = JSON.stringify(it.itemInfo?.contentInfo?.languages || '');
    let score = 0;
    if (surnames.some((s) => people.includes(s))) score += 5; else return { it, score: -1 };
    const nt = norm(t);
    const base = norm(t.split(/[:(\[]/)[0]);
    if (base === want) score += 6; else if (nt.startsWith(want)) score += 2; else if (nt.includes(want)) score += 1; else return { it, score: -1 };
    if (BAD.test(t) || /audio/i.test(binding)) return { it, score: -1 };
    if (langs && langs !== '""' && !/English/.test(langs)) return { it, score: -1 };
    if (/[^\x00-\x7F\u00C0-\u017F\u2018-\u201D\u2013\u2014]/.test(t)) return { it, score: -1 };
    if (/Paperback/i.test(binding)) score += 2; else if (/Kindle/i.test(binding)) score += 1;
    if (!it.images?.primary?.large?.url) score -= 3;
    return { it, score };
  }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score);
  return scored[0]?.it || null;
}

/** Look up up to `n` books that have no result yet, ~1 per second. */
export async function fillComp(n: number, deadlineMs: number) {
  const done = new Set((await q(`SELECT k FROM comp_items WHERE status IS NOT NULL`)).map((r: any) => r.k));
  const todo: { title: string; author: string }[] = [];
  const seen = new Set<string>();
  for (const g of compGroups) for (const b of g.books) {
    const k = compKey(b.title, b.author);
    if (!done.has(k) && !seen.has(k)) { seen.add(k); todo.push(b); }
  }
  const out: any[] = [];
  for (const b of todo.slice(0, n)) {
    if (Date.now() > deadlineMs) break;
    const k = compKey(b.title, b.author);
    const kw = `${b.title.replace(/\((MM)\)/, '').replace(/ series| trilogy/i, '')} ${b.author.split(/ and /)[0]}`;
    const r = await searchItems(kw);
    if (r.status === 429) { out.push({ k, status: 'throttled' }); await new Promise((s) => setTimeout(s, 2500)); continue; }
    const it = r.ok ? pick(r.body?.searchResult?.items, b.title, b.author) : null;
    const status = !r.ok ? `error ${r.status}` : it ? 'found' : 'not found';
    await q(`INSERT INTO comp_items (k,title,author,asin,image,matched,status,updated_at) VALUES ($1,$2,$3,$4,$5,$6,$7,now())
             ON CONFLICT (k) DO UPDATE SET asin=$4,image=$5,matched=$6,status=$7,updated_at=now()`,
      [k, b.title, b.author, it?.asin || null, it?.images?.primary?.large?.url || null, it?.itemInfo?.title?.displayValue || null, status]);
    out.push({ k, status, matched: it?.itemInfo?.title?.displayValue });
    await new Promise((s) => setTimeout(s, 1100));
  }
  const left = todo.length - out.filter((o) => o.status !== 'throttled').length;
  return { did: out, left };
}

// "Compares to" books from the Sheet's last column, shown first in each group (owner's request 21 Dec 2026).
const I = (id: string) => `https://m.media-amazon.com/images/I/${id}._SL500_.jpg`;
export const COMP_TO: Record<string, { title: string; author: string; asin: string; image: string }> = {
  'wicked lessons': { title: 'Wicked Lessons', author: 'Siggy Shade', asin: 'B0B1BH1H5C', image: I('51Z5+rYViqL') },
  'i will break you': { title: 'I Will Break You', author: 'Gigi Styx', asin: 'B0DH39X44R', image: I('51zFL7xXF3L') },
  'taming seraphine': { title: 'Taming Seraphine', author: 'Gigi Styx', asin: 'B0CK3HWVTD', image: I('51n-QPJKYoL') },
  'snaring emberly': { title: 'Snaring Emberly', author: 'Gigi Styx', asin: 'B0CY88KRR4', image: I('41YnuEr7BKL') },
  'breaking rosalind': { title: 'Breaking Rosalind', author: 'Gigi Styx', asin: 'B0D78N3CXK', image: I('418FgJsv9-L') },
  'stalking ginevra': { title: 'Stalking Ginevra', author: 'Gigi Styx', asin: 'B0DSTTTP88', image: I('41DDe5f9H+L') },
  'the keyhole': { title: 'The Keyhole', author: 'Gigi Styx', asin: 'B0FQ35KTJZ', image: I('418R4g+7SfL') },
  'dance for daddy': { title: 'Dance for Daddy', author: 'Siggy Shade', asin: 'B0BXNCHNZR', image: I('31bZxb6VQmL') },
  'breed for the beast': { title: 'Breed for the Beast', author: 'Siggy Shade', asin: 'B0C46ZLR4N', image: I('41r-UzBSoYL') },
  'dinner with daddy': { title: 'Dinner with Daddy', author: 'Siggy Shade', asin: 'B0C1J7CRRJ', image: I('313YTEv30wL') },
};
export const compTo = (s: string) => (s || '').split(',').map((t) => COMP_TO[t.trim().toLowerCase()]).filter(Boolean);
