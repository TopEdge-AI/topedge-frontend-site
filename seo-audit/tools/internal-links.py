#!/usr/bin/env python3
"""Which buyer pages lack internal links, and which pages can pass them one (DAILY-PROMPT 11e).

Counts only links a reader meets in the body text: inside <main>, outside nav, header, aside,
footer, related cards, CTA and share blocks. Menu and footer links are the same on every page,
so they say nothing about which page we recommend. The hand-picked "Related" row on compare pages
counts. Blog listing pages (/blog, /blog/page, /blog/category) do not count as givers.
"Could link" lists our pages whose body text already uses every word of the main query but does
not link to the page: candidates to read, not links to add blindly.

Usage: python3 -I seo-audit/tools/internal-links.py dist <query-page.json> [out.md]
  <query-page.json>  Search Console rows, dimensions query + page, last 28 days: a list of rows,
                     or an object with "rows". Rows: {keys:[query,page],clicks,impressions,position}
Reads files only. Run it on a build of the committed code.
"""
import json, re, sys
from collections import Counter, defaultdict
from html.parser import HTMLParser
from pathlib import Path

SITE = 'https://topedgeai.com'
SKIP_TAGS = {'nav', 'header', 'aside', 'footer', 'script', 'style', 'svg'}
SKIP_CLASS = re.compile(r'mkt-(cta|bshare|blog-related|blog-toc|blog-ai|blog-summary)')
VOID = {'area','base','br','col','embed','hr','img','input','link','meta','source','track','wbr'}
CURATED = 'mkt-cmp__more'
LISTING = re.compile(r'^/blog(/page/|/category/|$)')
STOP = set('a an the of for to in on and or is are how what with without does do can best top india indian research'.split())
OFF_TARGET = re.compile(r'shipping-aggregators|seo-experts|development-compan|upsell|trending-products|rto-meaning|'
                        r'profitable-ecommerce|organic-vs-paid|facebook-ads-cost|/docs|/about|/contact|/blog$')


def norm(href):
    href = re.sub(r'^https?://(www\.)?topedgeai\.com', '', href)
    if not href.startswith('/') or href.startswith('//'):
        return None
    return re.split(r'[?#]', href)[0].rstrip('/') or '/'


class Body(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack, self.links, self.cur, self.text = [], [], None, []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'img' and self.cur:
            self.cur[1] += ' ' + (a.get('alt') or '')
        if tag in VOID:
            return
        inside = any(s[1] for s in self.stack)
        cls = a.get('class') or ''
        skip = any(s[2] for s in self.stack) or bool(SKIP_CLASS.search(cls)) or (tag in SKIP_TAGS and CURATED not in cls)
        self.stack.append((tag, inside or tag == 'main', skip))
        if tag == 'a' and inside and not skip and a.get('href'):
            to = norm(a['href'])
            if to:
                self.cur = [to, '']

    def handle_endtag(self, tag):
        if tag == 'a' and self.cur:
            self.links.append((self.cur[0], ' '.join(self.cur[1].split())))
            self.cur = None
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                del self.stack[i:]
                break

    def handle_data(self, d):
        if self.cur:
            self.cur[1] += d
        if self.stack and self.stack[-1][1] and not self.stack[-1][2]:
            self.text.append(d)


def words(s):
    return re.findall(r'[a-z0-9]+', s.lower())


def main():
    dist, gsc = Path(sys.argv[1]), json.load(open(sys.argv[2]))
    rows = gsc if isinstance(gsc, list) else gsc['rows']
    paths = [norm(u) for u in re.findall(r'<loc>([^<]+)', (dist / 'sitemap.xml').read_text())]
    inbound, missing, vocab = defaultdict(list), [], {}
    for p in paths:
        f = dist / 'index.html' if p == '/' else dist / f'{p[1:]}.html'
        if not f.exists():
            f = dist / p[1:] / 'index.html'
        if not f.exists():
            missing.append(p); continue
        b = Body(); b.feed(f.read_text())
        if LISTING.search(p):
            continue
        vocab[p] = set(words(' '.join(b.text)))
        for to, text in b.links:
            if to != p:
                inbound[to].append((p, text))

    pages = defaultdict(lambda: [0, 0, 0.0, Counter()])   # clicks, impressions, weighted position, queries
    for r in rows:
        q, page = r['keys'][0], norm(r['keys'][1])
        x = pages[page]
        x[0] += r['clicks']; x[1] += r['impressions']; x[2] += r['position'] * r['impressions']; x[3][q] += r['impressions']

    out = ['# Internal links to our almost-there buyer pages', '',
           'Body links only. "Pages in" is the number of different pages of ours linking in the text.',
           'Clicks, impressions and position come from visible queries only, so they undercount.', '',
           '| Page | Pages in | Position | Impr | Clicks | Main query | Query is link text? | Link text used most | Could link (most seen first) |',
           '|---|---|---|---|---|---|---|---|---|']
    almost = []
    for p in paths:
        c, i, w, qs = pages.get(p, (0, 0, 0, Counter()))
        if i < 20 or OFF_TARGET.search(p) or not 4 < w / i <= 20:
            continue
        q = qs.most_common(1)[0][0]
        texts = [t for _, t in inbound[p]]
        exact = sum(set(words(q)) <= set(words(t)) for t in texts)
        need, have = set(words(q)) - STOP, {s for s, _ in inbound[p]} | {p}
        could = sorted((s for s, v in vocab.items() if need and need <= v and s not in have and not s.startswith('/docs')),
                       key=lambda s: -pages[s][1] if s in pages else 0)[:4]
        top = Counter(texts).most_common(1)[0] if texts else ('none', 0)
        almost.append((len({s for s, _ in inbound[p]}), p, w / i, i, c, q, exact, top, could))
    for n, p, pos, i, c, q, ex, top, could in sorted(almost):
        out.append(f'| {p} | {n} | {pos:.1f} | {i} | {c} | {q} | {ex or "**no**"} | {top[0][:60]} ({top[1]}) | {", ".join(could) or "none"} |')

    out += ['', '## Pages with the most clicks (possible givers)', '',
            '| Page | Clicks | Pages in |', '|---|---|---|']
    for p, x in sorted(pages.items(), key=lambda kv: -kv[1][0])[:12]:
        out.append(f'| {p} | {x[0]} | {len({s for s, _ in inbound[p]})} |')
    counts = sorted((len({s for s, _ in inbound[p]}), p) for p in paths)
    out += ['', '## Fewest body links in, whole sitemap', ''] + [f'- {n}: {p}' for n, p in counts if n < 3]
    text = '\n'.join(out) + '\n'
    if len(sys.argv) > 3:
        Path(sys.argv[3]).write_text(text)
    print(text)
    print(f'{len(paths) - len(missing)} of {len(paths)} sitemap pages read; missing: {missing or "none"}')


main()
