const NUMERIC_RANGE = /[₹$]?\d[\d,.]*%?\s?–\s?[₹$]?\d[\d,.]*(?:%|\+|[kKxX](?![a-zA-Z]))?/g;

/** Splits plain text into segments, flagging numeric ranges that must not wrap. */
export function splitNumericRanges(text: string): { text: string; range: boolean }[] {
  const parts: { text: string; range: boolean }[] = [];
  let last = 0;
  NUMERIC_RANGE.lastIndex = 0;
  for (let m = NUMERIC_RANGE.exec(text); m; m = NUMERIC_RANGE.exec(text)) {
    if (m.index > last) parts.push({ text: text.slice(last, m.index), range: false });
    parts.push({ text: m[0], range: true });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last), range: false });
  return parts;
}

function wrapNumericRanges(root: HTMLElement) {
  const doc = root.ownerDocument;
  const walker = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const targets: Text[] = [];
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node as Text;
    if (!text.data.includes('–')) continue;
    if (text.parentElement?.closest('.mkt-nowrap, script, style, code, pre')) continue;
    NUMERIC_RANGE.lastIndex = 0;
    if (NUMERIC_RANGE.test(text.data)) targets.push(text);
  }

  for (const text of targets) {
    const frag = doc.createDocumentFragment();
    let last = 0;
    NUMERIC_RANGE.lastIndex = 0;
    for (let m = NUMERIC_RANGE.exec(text.data); m; m = NUMERIC_RANGE.exec(text.data)) {
      if (m.index > last) frag.append(text.data.slice(last, m.index));
      const span = doc.createElement('span');
      span.className = 'mkt-nowrap';
      span.textContent = m[0];
      frag.append(span);
      last = m.index + m[0].length;
    }
    if (last < text.data.length) frag.append(text.data.slice(last));
    text.replaceWith(frag);
  }
}

function staticVerdicts(root: HTMLElement) {
  const doc = root.ownerDocument;
  root.querySelectorAll('details.mkt-blog-verdict').forEach((details) => {
    const box = doc.createElement('div');
    box.className = details.className;
    box.setAttribute('role', 'note');
    for (const child of [...details.childNodes]) {
      if (child.nodeName === 'SUMMARY') {
        const label = doc.createElement('p');
        label.className = 'mkt-blog-verdict__label';
        label.append(...child.childNodes);
        box.append(label);
      } else {
        box.append(child);
      }
    }
    details.replaceWith(box);
  });
}

/*
 * In-post FAQs are always open (owner, 22 Nov 2026, overriding the blog SOP's
 * accordion): every question and answer is visible as a card, so readers,
 * Google and AI crawlers read each answer without a click. Two stored shapes
 * are normalised to one: <details><summary> pairs and the faqHtml() cards.
 */
function openFaqs(root: HTMLElement) {
  const doc = root.ownerDocument;
  const build = (questionNodes: Node[], answerNodes: Node[]) => {
    const item = doc.createElement('div');
    item.className = 'mkt-blog-faq__item';
    const h3 = doc.createElement('h3');
    h3.className = 'mkt-blog-faq__q';
    h3.append(...questionNodes);
    const answer = doc.createElement('div');
    answer.className = 'mkt-blog-faq__a';
    answer.append(...answerNodes);
    item.append(h3, answer);
    return item;
  };
  root.querySelectorAll('.mkt-blog-faq').forEach((faq) => {
    for (const item of [...faq.children]) {
      if (item.tagName === 'DETAILS') {
        const summary = item.querySelector(':scope > summary');
        const rest = [...item.childNodes].filter((c) => c !== summary);
        item.replaceWith(build(summary ? [...summary.childNodes] : [], rest));
      } else if (item.classList.contains('mkt-blog-faq__item')) {
        const q = item.querySelector(':scope > .mkt-blog-faq__q, :scope > h3');
        const rest = [...item.childNodes].filter((c) => c !== q);
        item.replaceWith(build(q ? [...q.childNodes] : [], rest));
      }
    }
  });
}

/*
 * Table roles (blog SOP sections 1 and 9). A table whose first header is "#"
 * or "Rank" is a ranked list: the rank column is locked narrow and nothing is
 * pinned. A table of short values (numbers, prices, yes/no) or one with four
 * columns or fewer is a matrix and gets vertical column dividers. A wide table
 * of prose is a directory: horizontal rules only.
 */
function classifyTable(wrap: HTMLElement, table: HTMLTableElement) {
  const heads = [...table.querySelectorAll('thead th')].map((th) => th.textContent?.trim() ?? '');
  const cols = heads.length || table.rows[0]?.cells.length || 0;
  if (/^(#|rank|no\.?)$/i.test(heads[0] ?? '')) wrap.classList.add('mkt-blog-table--ranked');
  const cells = [...table.querySelectorAll('tbody tr')].flatMap((tr) => [...tr.children].slice(1));
  const short = cells.filter((c) => {
    const t = (c.textContent ?? '').trim();
    return t.length <= 28 && (/[\d₹$%✓✗×]/.test(t) || /^(yes|no|n\/a|none|free|included)\b/i.test(t));
  }).length;
  const matrix = cols <= 4 || (cells.length > 0 && short / cells.length >= 0.5);
  wrap.classList.add(matrix ? 'mkt-blog-table--matrix' : 'mkt-blog-table--directory');
}

function prepareTables(root: HTMLElement) {
  const doc = root.ownerDocument;
  root.querySelectorAll<HTMLElement>('.mkt-blog-table-wrap').forEach((wrap) => {
    const table = wrap.querySelector('table');
    if (!table) return;
    classifyTable(wrap, table);

    const labels = [...table.querySelectorAll('thead th')].map((th) => th.textContent?.trim() ?? '');
    table.querySelectorAll('tbody tr').forEach((tr) => {
      [...tr.children].forEach((cell, i) => {
        if (labels[i]) cell.setAttribute('data-label', labels[i]);
      });
    });

    if (table.parentElement === wrap) {
      const scroller = doc.createElement('div');
      scroller.className = 'mkt-blog-table-scroll';
      // Keyboard users can scroll a wide table without a mouse or touch.
      scroller.setAttribute('tabindex', '0');
      scroller.setAttribute('role', 'region');
      scroller.setAttribute('aria-label', 'Scrollable table');
      table.replaceWith(scroller);
      scroller.append(table);
    }

    // The swipe hint is CSS content on .is-scrollable (see blog.css), not
    // text: as text it was read as page copy, five times on a long post.
    wrap.querySelectorAll('.mkt-blog-table-hint').forEach((el) => el.remove());
  });
}

/**
 * Slug for a heading, used for both the `id` written onto the heading and the
 * `href` in the table of contents. One function so the two can never drift.
 */
export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[₹$%]/g, ' ')
    .replace(/&[a-z]+;/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

/**
 * Give every H2 and H3 in a post an id so the table of contents can link to it.
 *
 * 164 of the 181 H2s across the posts had no id, so there was nothing to link
 * to and no table of contents was possible. Hand-written ids are kept as they
 * are, because existing posts already link to some of them internally.
 */
function addHeadingIds(root: HTMLElement) {
  const used = new Set<string>();
  root.querySelectorAll('[id]').forEach((el) => used.add(el.id));
  root.querySelectorAll<HTMLElement>('h2, h3').forEach((h) => {
    if (h.id) return;
    const base = slugifyHeading(h.textContent ?? '');
    if (!base) return;
    let id = base;
    for (let i = 2; used.has(id); i += 1) id = `${base}-${i}`;
    used.add(id);
    h.id = id;
  });
}

export type TocItem = { id: string; label: string; level: 2 | 3 };

/**
 * Reads the contents list off already-enhanced HTML, so the ids are the ones
 * actually on the page. H3s are carried for nesting but the rendered list only
 * shows H2s unless a post is unusually shallow.
 */
export function extractToc(enhancedHtml: string): TocItem[] {
  if (!enhancedHtml) return [];
  const out: TocItem[] = [];
  const re = /<h([23])\b([^>]*)>([\s\S]*?)<\/h\1>/gi;
  for (let m = re.exec(enhancedHtml); m; m = re.exec(enhancedHtml)) {
    const idMatch = /id="([^"]+)"/i.exec(m[2]);
    if (!idMatch) continue;
    const label = m[3]
      .replace(/<[^>]+>/g, '')
      .replace(/&amp;/g, '&')
      .replace(/&rsquo;/g, '’')
      .replace(/&nbsp;/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!label) continue;
    // The template's own FAQ heading is added outside the prose.
    if (idMatch[1] === 'blog-faq-heading') continue;
    out.push({ id: idMatch[1], label, level: Number(m[1]) === 3 ? 3 : 2 });
  }
  return out;
}

export type InlineImage = {
  afterHeading: string;
  src: string;
  webp?: string;
  alt: string;
  caption?: string;
};

/**
 * Drops each configured image in after the section heading it belongs to.
 *
 * Done here rather than injected after mount so the figure is in the
 * prerendered HTML: a crawler sees it, the alt text counts, and the reserved
 * width and height mean it cannot shift the paragraph under it while loading.
 *
 * The image goes after the heading's first following paragraph where there is
 * one, not immediately under the heading, so a section still opens with a
 * sentence rather than a picture.
 */
function insertInlineImages(root: HTMLElement, images: InlineImage[]) {
  const doc = root.ownerDocument;
  const headings = [...root.querySelectorAll<HTMLElement>('h2, h3')];

  for (const img of images) {
    const want = slugifyHeading(img.afterHeading);
    const target = headings.find(
      (h) => h.id === img.afterHeading || h.id === want || slugifyHeading(h.textContent ?? '') === want,
    );
    if (!target) continue;

    const figure = doc.createElement('figure');
    figure.className = 'mkt-blog-figure';

    const picture = doc.createElement('picture');
    if (img.webp) {
      const source = doc.createElement('source');
      source.setAttribute('type', 'image/webp');
      source.setAttribute('srcset', img.webp);
      picture.append(source);
    }
    const el = doc.createElement('img');
    el.setAttribute('src', img.src);
    el.setAttribute('alt', img.alt);
    el.setAttribute('width', '1200');
    el.setAttribute('height', '675');
    el.setAttribute('loading', 'lazy');
    el.setAttribute('decoding', 'async');
    picture.append(el);
    figure.append(picture);

    if (img.caption) {
      const cap = doc.createElement('figcaption');
      cap.textContent = img.caption;
      figure.append(cap);
    }

    let anchor: Element = target;
    const next = target.nextElementSibling;
    if (next && next.tagName === 'P') anchor = next;
    anchor.after(figure);
  }
}

/*
 * Long paragraphs are broken into short ones at sentence boundaries.
 *
 * Getgabs and Wati keep running text to one or two sentences a paragraph
 * (a median of about 160 characters), so a reader can scan the first words of
 * each block and decide whether to read it. Ours were written as essays, with
 * 300-500 character paragraphs. Doing this at render time rather than editing
 * every post means every post, including ones not yet written, gets the same
 * rhythm without the writer having to remember it.
 *
 * Only plain body paragraphs (direct children of the prose, no class) are
 * touched: callouts, verdicts, FAQ answers, footnotes and list items keep
 * their own shape. Splits happen only in text that sits directly in the
 * paragraph, never inside a link or bold run, so no inline element is cut.
 */
const PARA_SPLIT_MIN = 150;
const PARA_TARGET_MAX = 190;
const PARA_MAX_SENTENCES = 2;
const PARA_FRAGMENT_MAX = 15;
const ABBREVIATION = /(?:\b(?:e\.g|i\.e|vs|etc|approx|Rs|No|Mr|Ms|Dr|St|Inc|Ltd|Co|Pvt|U\.S|a\.m|p\.m)|\b[A-Z])\.$/;

function endsSentence(before: string): boolean {
  return /[.!?]["”’)]*$/.test(before) && !ABBREVIATION.test(before);
}

function startsSentence(after: string): boolean {
  return /^["“‘(]?[A-Z0-9₹]/.test(after);
}

function splitLongParagraphs(root: HTMLElement) {
  const doc = root.ownerDocument;
  // Top-level paragraphs, plus those inside list-entry cards (upgradeListEntries).
  for (const p of [...root.querySelectorAll(':scope > p, :scope > .mkt-blog-pick > p')]) {
    if (p.tagName !== 'P' || p.className) continue;
    const full = p.textContent ?? '';
    if (full.trim().length < PARA_SPLIT_MIN) continue;

    // One node list per sentence.
    const sentences: Node[][] = [[]];
    let offset = 0;
    for (const node of [...p.childNodes]) {
      if (node.nodeType !== 3) {
        sentences[sentences.length - 1].push(node);
        offset += node.textContent?.length ?? 0;
        continue;
      }
      const data = (node as Text).data;
      let start = 0;
      for (const m of data.matchAll(/\s+/g)) {
        const at = offset + (m.index ?? 0);
        const after = full.slice(at + m[0].length);
        if (!after || !endsSentence(full.slice(0, at)) || !startsSentence(after)) continue;
        const piece = data.slice(start, m.index);
        if (piece) sentences[sentences.length - 1].push(doc.createTextNode(piece));
        sentences.push([]);
        start = (m.index ?? 0) + m[0].length;
      }
      const rest = data.slice(start);
      if (rest) sentences[sentences.length - 1].push(doc.createTextNode(rest));
      offset += data.length;
    }
    if (sentences.length < 2) continue;

    // Greedy grouping: up to two sentences, closing early once a block runs long.
    // A fragment like "Contact." always stays with the sentence it answers.
    const lengthOf = (nodes: Node[]) => nodes.reduce((n, el) => n + (el.textContent?.length ?? 0), 0);
    const groups: Node[][] = [];
    let current: Node[] = [];
    let count = 0;
    for (const sentence of sentences) {
      const len = lengthOf(sentence);
      const fragment = len < PARA_FRAGMENT_MAX;
      if (count && !fragment && (count >= PARA_MAX_SENTENCES || lengthOf(current) + len > PARA_TARGET_MAX)) {
        groups.push(current);
        current = [];
        count = 0;
      }
      if (current.length) current.push(doc.createTextNode(' '));
      current.push(...sentence);
      count += 1;
    }
    if (current.length) groups.push(current);
    if (groups.length < 2) continue;

    const blocks = groups.map((nodes, i) => {
      const el = doc.createElement('p');
      if (i === 0) for (const attr of [...p.attributes]) el.setAttribute(attr.name, attr.value);
      el.append(...nodes);
      return el;
    });
    p.replaceWith(...blocks);
  }
}

/*
 * List-post entries ("2. ClickPost: Best for ..."), turned into scannable cards.
 *
 * The owner's 17 Nov 2026 brief: list posts read as one long column of
 * same-weight paragraphs, and the reference he pointed at (Digismoothie's app
 * lists) gives every tool a card with its key facts, then pros and cons side by
 * side under a green and a red bar. Posts keep storing plain HTML in the
 * patterns below, so a future post gets the layout by writing the same labels:
 *
 *   <p><strong>Best for:</strong> ...</p>      run of labelled facts → spec sheet
 *   <p><strong>Pricing:</strong> ...</p>       (Best for, Pricing, Price, AI,
 *   <p><strong>Rating:</strong> ...</p>         Rating, Trial, Type)
 *   <p><strong>Pros:</strong></p><ul>…</ul>    pros and cons pair → two columns
 *   <p><strong>Cons:</strong></p><ul>…</ul>
 *   <p><strong>Best for:</strong> …</p>        best-for and watch-outs pair →
 *   <p><strong>Watch-outs:</strong> …</p>       the same two columns
 *   <p><strong>Verdict:</strong> …</p>         closing line, highlighted
 *
 * A numbered H2 or H3 whose section uses any of these becomes one card. The
 * text and headings are untouched, so the contents rail, anchors and the
 * ItemList schema read exactly as before.
 */
// "Skip if" and the message-level labels joined on 4 Dec 2026. A run of
// labelled paragraphs becomes one spec grid (blog SOP 3B); until today
// "Skip if" sat between "Best for" and "Price" without matching, which broke
// the run in three and rendered the honest exclusion line as loose prose on
// every post that carries one.
const FACT_LABEL =
  /^(best for|good for|skip if|not for|pricing|price|price from|cost|meta category|sent when|ai|rating|trial|free trial|type|based in|shopify tier|partner since|team size|active projects|top markets|verified clients|known for|support|ask them)$/i;

/** The bold lead-in label of a plain paragraph ("Pricing" for <p><strong>Pricing:</strong> …</p>). */
function leadLabel(el: Element | null): string | null {
  if (!el || el.tagName !== 'P' || el.className) return null;
  const first = [...el.childNodes].find((n) => !(n.nodeType === 3 && !(n.textContent ?? '').trim()));
  if (!first || first.nodeName !== 'STRONG') return null;
  const m = /^\s*([^:]{2,24}):\s*$/.exec(first.textContent ?? '');
  return m ? m[1].trim() : null;
}

/** True when the paragraph holds only its label (<p><strong>Pros:</strong></p>). */
function labelOnly(el: Element): boolean {
  const label = el.querySelector('strong');
  return (el.textContent ?? '').trim() === (label?.textContent ?? '').trim();
}

/** The paragraph's content after its bold label, as nodes. */
function afterLabel(el: Element): Node[] {
  const nodes = [...el.childNodes];
  const i = nodes.findIndex((n) => n.nodeName === 'STRONG');
  const rest = nodes.slice(i + 1);
  if (rest[0]?.nodeType === 3) {
    const t = rest[0] as Text;
    t.data = t.data.replace(/^\s+/, '');
  }
  return rest;
}

function prosConsColumn(doc: Document, kind: 'pros' | 'cons', label: string, body: Node[]): HTMLElement {
  const col = doc.createElement('div');
  col.className = `mkt-blog-proscons__col mkt-blog-proscons__col--${kind}`;
  const head = doc.createElement('p');
  head.className = 'mkt-blog-proscons__label';
  head.textContent = label;
  const wrap = doc.createElement('div');
  wrap.className = 'mkt-blog-proscons__body';
  wrap.append(...body);
  col.append(head, wrap);
  return col;
}

function upgradeListEntries(root: HTMLElement) {
  const doc = root.ownerDocument;
  const isList = (el: Element | null) => !!el && (el.tagName === 'UL' || el.tagName === 'OL');

  // Pros and cons, each a label paragraph followed by a list.
  for (const p of [...root.children]) {
    if (!p.isConnected || !/^pros$/i.test(leadLabel(p) ?? '') || !labelOnly(p)) continue;
    const prosList = p.nextElementSibling;
    const consHead = prosList?.nextElementSibling ?? null;
    const consList = consHead?.nextElementSibling ?? null;
    if (!isList(prosList) || !/^cons$/i.test(leadLabel(consHead) ?? '') || !labelOnly(consHead!) || !isList(consList)) {
      continue;
    }
    const box = doc.createElement('div');
    box.className = 'mkt-blog-proscons';
    box.append(
      prosConsColumn(doc, 'pros', 'Pros', [prosList!]),
      prosConsColumn(doc, 'cons', 'Cons', [consList!]),
    );
    p.replaceWith(box);
    consHead!.remove();
  }

  // "Best for" straight before "Watch-outs": the older list posts' version of pros and cons.
  for (const p of [...root.children]) {
    if (!p.isConnected || !/^best for$/i.test(leadLabel(p) ?? '')) continue;
    const next = p.nextElementSibling;
    if (!/^watch[- ]?outs?$/i.test(leadLabel(next) ?? '')) continue;
    const fit = doc.createElement('p');
    fit.append(...afterLabel(p));
    const watch = doc.createElement('p');
    watch.append(...afterLabel(next!));
    const box = doc.createElement('div');
    box.className = 'mkt-blog-proscons mkt-blog-proscons--fit';
    box.append(prosConsColumn(doc, 'pros', 'Best for', [fit]), prosConsColumn(doc, 'cons', 'Watch-outs', [watch]));
    p.replaceWith(box);
    next!.remove();
  }

  // Runs of labelled facts become a spec sheet; a lone one becomes a labelled line.
  const children = [...root.children];
  for (let i = 0; i < children.length; i += 1) {
    if (!FACT_LABEL.test(leadLabel(children[i]) ?? '')) continue;
    let j = i;
    while (j + 1 < children.length && FACT_LABEL.test(leadLabel(children[j + 1]) ?? '')) j += 1;
    const run = children.slice(i, j + 1);
    if (run.length === 1) {
      run[0].className = 'mkt-blog-fact-line';
    } else {
      const dl = doc.createElement('dl');
      dl.className = 'mkt-blog-facts';
      for (const p of run) {
        const row = doc.createElement('div');
        row.className = 'mkt-blog-facts__row';
        const dt = doc.createElement('dt');
        dt.textContent = leadLabel(p) ?? '';
        const dd = doc.createElement('dd');
        dd.append(...afterLabel(p));
        row.append(dt, dd);
        dl.append(row);
      }
      run[0].replaceWith(dl);
      run.slice(1).forEach((p) => p.remove());
    }
    i = j;
  }

  root.querySelectorAll(':scope > p').forEach((p) => {
    if (/^verdict$/i.test(leadLabel(p) ?? '')) p.className = 'mkt-blog-pick-verdict';
  });

  // A numbered heading whose section carries any of the above becomes one card.
  const isEntryPart = (el: Element) =>
    el.matches('.mkt-blog-facts, .mkt-blog-proscons, .mkt-blog-fact-line, .mkt-blog-pick-verdict');
  for (const h of [...root.querySelectorAll<HTMLElement>(':scope > h2, :scope > h3')]) {
    const m = /^\s*(\d{1,2})\.\s+\S/.exec(h.textContent ?? '');
    if (!m) continue;
    const level = Number(h.tagName[1]);
    const section: Element[] = [];
    for (let el = h.nextElementSibling; el; el = el.nextElementSibling) {
      if (/^H[1-6]$/.test(el.tagName) && Number(el.tagName[1]) <= level) break;
      section.push(el);
    }
    if (!section.some(isEntryPart)) continue;
    const card = doc.createElement('section');
    card.className = 'mkt-blog-pick';
    card.setAttribute('data-rank', m[1]);
    h.replaceWith(card);
    card.append(h, ...section);
  }
}

/** Presentation-only rewrites of stored post HTML; falls back to the raw string without a DOM. */
export function enhanceBlogHtml(html: string, inlineImages: InlineImage[] = []): string {
  if (!html || typeof DOMParser === 'undefined') return html;
  const doc = new DOMParser().parseFromString(`<div id="root">${html}</div>`, 'text/html');
  const root = doc.getElementById('root');
  if (!root) return html;

  // The page renders its own contents rail from the headings, so a
  // hand-written contents list inside a post would only duplicate it.
  root.querySelectorAll('.mkt-blog-toc').forEach((el) => el.remove());
  // Before the paragraph split, which only touches unclassed top-level <p>s.
  upgradeListEntries(root);
  splitLongParagraphs(root);
  staticVerdicts(root);
  openFaqs(root);
  wrapNumericRanges(root);
  prepareTables(root);
  addHeadingIds(root);
  if (inlineImages.length) insertInlineImages(root, inlineImages);

  return root.innerHTML;
}

/**
 * Live layout pass for tables: marks a table that is wider than its column as
 * scrollable and records which edges have hidden content.
 *
 * Tables used to restack into one card per row on phones. That kept them
 * inside the screen, but a row-per-card list cannot be compared down a
 * column, which is the whole reason the data is in a table. They now stay
 * tables and scroll sideways, with the first column pinned so every row keeps
 * its label. Returns a cleanup function.
 */
export function bindBlogTables(prose: HTMLElement): () => void {
  const wraps = [...prose.querySelectorAll<HTMLElement>('.mkt-blog-table-wrap')];
  if (!wraps.length) return () => {};
  const updateFade = (scroller: HTMLElement) => {
    const max = scroller.scrollWidth - scroller.clientWidth;
    const edges = [];
    if (max > 1 && scroller.scrollLeft > 1) edges.push('left');
    if (max > 1 && scroller.scrollLeft < max - 1) edges.push('right');
    scroller.dataset.fade = edges.join(' ');
  };

  const update = () => {
    for (const wrap of wraps) {
      const scroller = wrap.querySelector<HTMLElement>('.mkt-blog-table-scroll');
      const table = wrap.querySelector('table');
      if (!scroller || !table) continue;
      wrap.classList.toggle('is-scrollable', table.scrollWidth > scroller.clientWidth + 1);
      updateFade(scroller);
    }
  };

  const onScroll = (e: Event) => updateFade(e.currentTarget as HTMLElement);
  const scrollers = wraps
    .map((w) => w.querySelector<HTMLElement>('.mkt-blog-table-scroll'))
    .filter((s): s is HTMLElement => Boolean(s));
  scrollers.forEach((s) => s.addEventListener('scroll', onScroll, { passive: true }));

  let lastWidth = -1;
  const ro = new ResizeObserver((entries) => {
    const width = Math.round(entries[0].contentRect.width);
    if (width === lastWidth) return;
    lastWidth = width;
    update();
  });
  ro.observe(prose);
  update();
  document.fonts?.ready.then(update);

  return () => {
    ro.disconnect();
    scrollers.forEach((s) => s.removeEventListener('scroll', onScroll));
  };
}

/**
 * Click-to-play facade for an embedded YouTube video.
 *
 * The stored HTML ships a real anchor to the watch page wrapped around a local
 * poster, so a reader with no JavaScript, and every crawler, gets a working
 * link and a described image. This swaps that anchor for the iframe on the
 * first click, which is the only point at which YouTube's player is worth its
 * weight. Returns a cleanup function.
 */
export function bindBlogVideo(prose: HTMLElement): () => void {
  const mounts = [...prose.querySelectorAll<HTMLElement>('.mkt-blog-video[data-youtube]')];
  if (!mounts.length) return () => {};

  const onClick = (event: Event) => {
    const mount = event.currentTarget as HTMLElement;
    const id = mount.dataset.youtube;
    if (!id || mount.dataset.playing === 'true') return;
    event.preventDefault();
    mount.dataset.playing = 'true';
    const frame = document.createElement('iframe');
    // nocookie host: the reader has pressed play, but they have not agreed to
    // be profiled for it.
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&modestbranding=1`;
    frame.title = mount.dataset.videoTitle || 'Video';
    frame.loading = 'lazy';
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    frame.className = 'mkt-blog-video__frame';
    const shell = mount.querySelector('.mkt-blog-video__shell') ?? mount;
    shell.replaceChildren(frame);
  };

  mounts.forEach((m) => m.addEventListener('click', onClick));
  return () => mounts.forEach((m) => m.removeEventListener('click', onClick));
}
