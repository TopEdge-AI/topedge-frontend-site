#!/usr/bin/env node
/**
 * Daily Google watch (owner, 24 Dec 2026). Reads Google's own pages, never Google Search.
 *   1. Search Status Dashboard: core, spam and other ranking updates (running, announced, finished).
 *   2. Search Central documentation changelog (RSS): items not seen on the last run.
 *   3. The policy and guidance pages our rules rest on: which lines were added or removed.
 * A page that cannot be read is reported as NOT CHECKED, never as "no change".
 *
 * Usage: node seo-audit/tools/google-watch.mjs            read and save the new state
 *        node seo-audit/tools/google-watch.mjs --dry      read only, save nothing
 * State: seo-audit/google-watch/ (state.json and one text copy per page; git shows the history)
 * Exit:  0 nothing new, 10 something changed, 1 at least one source could not be read
 */
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.resolve('seo-audit/google-watch');
const DRY = process.argv.includes('--dry');
const DOCS = 'https://developers.google.com/search/docs/';
const PAGES = {
  'spam-policies': DOCS + 'essentials/spam-policies',
  'search-essentials': DOCS + 'essentials',
  'helpful-content': DOCS + 'fundamentals/creating-helpful-content',
  'using-gen-ai-content': DOCS + 'fundamentals/using-gen-ai-content',
  'ai-optimization-guide': DOCS + 'fundamentals/ai-optimization-guide',
  'core-updates': DOCS + 'appearance/core-updates',
  'spam-updates': DOCS + 'appearance/spam-updates',
  'reviews-system': DOCS + 'appearance/reviews-system',
};
const STATUS = 'https://status.search.google.com/incidents.json';
const RSS = 'https://developers.google.com/search/updates/search_docs_updates.rss';

const get = async (url) => {
  const r = await fetch(url, { signal: AbortSignal.timeout(20000), headers: { 'accept-language': 'en' } });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.text();
};
const decode = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const plain = (s) => decode(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
/** Main article only, one line per block, so a diff names the sentence that moved. */
const article = (html) => {
  const m = html.match(/<div class="devsite-article-body[\s\S]*?<\/article>/) || html.match(/<article[\s\S]*?<\/article>/);
  if (!m) throw new Error('article body not found');
  const body = m[0].replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<\/?(p|li|h[1-6]|td|th|tr|div|section|dt|dd|pre|ul|ol|table)\b[^>]*>/g, '\n');
  const lines = body.split('\n').map(plain).filter((l) => l.length > 2);
  if (lines.join(' ').length < 1500) throw new Error('article text too short, page layout may have changed');
  return lines;
};

fs.mkdirSync(DIR, { recursive: true });
const stateFile = path.join(DIR, 'state.json');
const old = fs.existsSync(stateFile) ? JSON.parse(fs.readFileSync(stateFile, 'utf8')) : { first: true, incidents: {}, rss: [] };
const next = { checked: new Date().toISOString(), incidents: { ...old.incidents }, rss: old.rss };
const today = next.checked.slice(0, 10);
let changed = 0;
let failed = 0;
const say = (s) => console.log(s);

say(`Google watch, ${today}. Last run: ${old.checked?.slice(0, 10) || 'never (this run is the baseline)'}\n`);

const [status, rss, ...pages] = await Promise.allSettled([get(STATUS), get(RSS), ...Object.values(PAGES).map(get)]);

say('1. Ranking updates (status.search.google.com)');
try {
  if (status.status === 'rejected') throw status.reason;
  const list = JSON.parse(status.value);
  if (!Array.isArray(list) || !list.length) throw new Error('empty list');
  const ranking = list.filter((i) => /update/i.test(i.external_desc)).sort((a, b) => (a.begin < b.begin ? 1 : -1));
  for (const i of ranking) {
    const last = i.most_recent_update?.text || i.updates?.[0]?.text || '';
    const announced = /pre-?announc/i.test(last);
    const state = i.end ? `finished ${i.end.slice(0, 10)}` : announced ? 'ANNOUNCED, not started' : 'RUNNING';
    const isNew = !old.first && old.incidents[i.id] !== `${state}|${i.modified}`;
    next.incidents[i.id] = `${state}|${i.modified}`;
    if (isNew) changed++;
    if (isNew || !i.end || ranking.indexOf(i) < 4) say(`   ${isNew ? 'NEW  ' : '     '}${i.external_desc}: began ${i.begin.slice(0, 10)}, ${state}${i.end ? '' : `\n          "${plain(last).slice(0, 260)}"`}`);
  }
} catch (e) { failed++; say(`   NOT CHECKED: ${e.message}`); }

say('\n2. Documentation changelog');
try {
  if (rss.status === 'rejected') throw rss.reason;
  const items = [...rss.value.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, x]) => ({
    title: plain(x.match(/<title>([\s\S]*?)<\/title>/)?.[1] || ''),
    date: (x.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1] || '').trim(),
  }));
  if (!items.length) throw new Error('no items in the feed');
  const fresh = items.filter((i) => !old.rss.includes(i.title));
  next.rss = items.map((i) => i.title);
  if (!old.first) changed += fresh.length;
  const show = old.first ? items.slice(0, 5) : fresh;
  show.forEach((i) => say(`   ${old.first ? '     ' : 'NEW  '}${i.date.slice(0, 16)} ${i.title}`));
  if (!show.length) say('   nothing new');
} catch (e) { failed++; say(`   NOT CHECKED: ${e.message}`); }

say('\n3. Policy and guidance pages');
Object.keys(PAGES).forEach((name, n) => {
  try {
    if (pages[n].status === 'rejected') throw pages[n].reason;
    const lines = article(pages[n].value);
    const file = path.join(DIR, `${name}.txt`);
    const before = fs.existsSync(file) ? fs.readFileSync(file, 'utf8').trimEnd().split('\n') : null;
    if (before) {
      const added = lines.filter((l) => !before.includes(l));
      const removed = before.filter((l) => !lines.includes(l));
      if (added.length || removed.length) {
        changed++;
        say(`   CHANGED ${name} (${PAGES[name]})`);
        added.slice(0, 12).forEach((l) => say(`      + ${l.slice(0, 400)}`));
        removed.slice(0, 12).forEach((l) => say(`      - ${l.slice(0, 400)}`));
        if (added.length > 12 || removed.length > 12) say(`      (${added.length} added, ${removed.length} removed in all: see git diff)`);
      } else say(`   same    ${name}`);
    } else say(`   saved   ${name} (${lines.length} lines, first copy)`);
    if (!DRY) fs.writeFileSync(file, lines.join('\n') + '\n');
  } catch (e) { failed++; say(`   NOT CHECKED ${name}: ${e.message}`); }
});

if (!DRY) fs.writeFileSync(stateFile, JSON.stringify(next, null, 1) + '\n');
say(`\nResult: ${changed} change(s), ${failed} source(s) not checked.`);
if (changed) say('Read each change in full on Google\'s page before today\'s work (DAILY-PROMPT section 11, Google watch).');
process.exitCode = failed ? 1 : changed ? 10 : 0;
