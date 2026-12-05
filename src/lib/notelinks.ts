/** Turn plain-text section notes into safe internal links.
 * - "[text](/path)" becomes a link (internal paths only).
 * - "our <name> guide" links to /best/<name>(-books) when that guide is published.
 * Returns parts for the template to render; no raw HTML is ever injected. */
export type NotePart = { text: string; href?: string };

const slugify = (s: string) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function linkifyNote(note: string, guideSlugs: Set<string>): NotePart[] {
  const parts: NotePart[] = [];
  const re = /\[([^\]]{1,120})\]\((\/[a-z0-9\-\/]{1,120})\)|\bour ([A-Za-z0-9 &'\-]{2,60}?) guide\b/g;
  let last = 0, m: RegExpExecArray | null;
  while ((m = re.exec(note))) {
    if (m[1]) {
      if (m.index > last) parts.push({ text: note.slice(last, m.index) });
      parts.push({ text: m[1], href: m[2] });
      last = re.lastIndex;
      continue;
    }
    const s = slugify(m[3]);
    const slug = [s, `${s}-books`].find((x) => guideSlugs.has(x));
    if (!slug) continue;
    const start = m.index + 4; // keep "our " as text, link "<name> guide"
    if (start > last) parts.push({ text: note.slice(last, start) });
    parts.push({ text: `${m[3]} guide`, href: `/best/${slug}` });
    last = re.lastIndex;
  }
  if (last < note.length) parts.push({ text: note.slice(last) });
  return parts;
}
