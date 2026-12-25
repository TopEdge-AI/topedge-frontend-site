import { DOC_ARTICLES, docPathFor, getDocGroup } from './registry';
import { plainText } from './inline';
import type { DocArticle, DocBlock } from './types';

/**
 * Full-text search over the docs, on the client, from the content already in
 * the bundle. Every heading is its own entry, so a hit opens at the section
 * that answers the question and not at the top of a long page.
 */
export type DocHit = { href: string; title: string; page: string; group: string; snippet: string };

type Entry = DocHit & { titleText: string; keys: string; body: string; order: number };

const strip = (s: string) => plainText(s).toLowerCase();

function blockText(b: DocBlock): string {
  switch (b.kind) {
    case 'answer':
    case 'p':
      return b.text;
    case 'list':
    case 'prereqs':
    case 'verify':
      return b.items.join(' ');
    case 'steps':
      return b.steps.map((s) => `${s.title}. ${s.body} ${s.note || ''}`).join(' ');
    case 'table':
      return b.rows.map((r) => r.join(' ')).join(' ');
    case 'definitions':
      return b.items.map((i) => `${i.term}. ${i.definition}`).join(' ');
    case 'callout':
      return `${b.title || ''} ${b.body}`;
    case 'troubleshoot':
      return b.cases.map((c) => `${c.symptom}. ${c.fixes.join(' ')}`).join(' ');
    case 'image':
      return (b.marks || []).map((m) => `${m.label}. ${m.text || ''}`).join(' ');
    default:
      return '';
  }
}

let index: Entry[] | null = null;

function build(): Entry[] {
  const out: Entry[] = [];
  const add = (a: DocArticle, title: string, id: string | null, text: string, keys: string) => {
    const plain = plainText(text);
    out.push({
      href: `${docPathFor(a.slug)}${id ? `#${id}` : ''}`,
      title: plainText(title),
      page: a.navLabel,
      group: getDocGroup(a.group)?.label || '',
      snippet: plain,
      titleText: strip(title),
      keys: keys.toLowerCase(),
      body: plain.toLowerCase(),
      order: out.length,
    });
  };
  for (const a of DOC_ARTICLES) {
    let title = a.navLabel;
    let id: string | null = null;
    let text = `${a.lead} `;
    let keys = `${a.keywords.join(' ')} ${plainText(a.h1)} ${a.title}`;
    for (const b of a.blocks) {
      if (b.kind === 'h2' || b.kind === 'h3') {
        add(a, title, id, text, keys);
        title = b.text;
        id = b.id;
        text = '';
        keys = a.navLabel;
      } else text += `${blockText(b)} `;
    }
    add(a, title, id, text, keys);
    (a.faqs || []).forEach((f, i) => add(a, f.question, `faq-${i + 1}`, f.answer, a.navLabel));
  }
  return out;
}

const STOP = new Set('a an and are can do does for how i in is it my of on or the to what when where why with you your'.split(' '));

/** The part of the text around the first word that matched. */
function cut(text: string, terms: string[]): string {
  const low = text.toLowerCase();
  const at = Math.min(...terms.map((t) => low.indexOf(t)).filter((n) => n >= 0), text.length);
  const from = at === text.length || at < 60 ? 0 : low.lastIndexOf(' ', at - 40) + 1;
  const part = text.slice(from, from + 130);
  const end = from + 130 < text.length ? `${part.slice(0, part.lastIndexOf(' '))}…` : part;
  return `${from ? '…' : ''}${end}`.trim();
}

export function searchDocs(query: string, limit = 8): DocHit[] {
  const words = query.toLowerCase().split(/[^a-z0-9₹%-]+/).filter(Boolean);
  const useful = words.filter((w) => !STOP.has(w));
  const terms = useful.length ? useful : words;
  if (!terms.length) return [];
  index ??= build();
  // A word has to start where the typed one does, so "cod" is not "barcode".
  const tests = terms.map((t) => new RegExp(`(?:^|[^a-z0-9])${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`));
  const phrase = words.join(' ');
  const hits: { e: Entry; score: number }[] = [];
  for (const e of index) {
    let score = 0;
    let found = 0;
    for (const re of tests) {
      const s = (re.test(e.titleText) ? 6 : 0) + (re.test(e.keys) ? 3 : 0) + (re.test(e.body) ? 1 : 0);
      if (s) found += 1;
      score += s;
    }
    if (found < tests.length) continue;
    if (e.titleText.includes(phrase)) score += 5;
    if (!e.href.includes('#')) score += 1;
    hits.push({ e, score });
  }
  return hits
    .sort((a, b) => b.score - a.score || a.e.order - b.e.order)
    .slice(0, limit)
    .map(({ e }) => ({ href: e.href, title: e.title, page: e.page, group: e.group, snippet: cut(e.snippet, terms) }));
}
