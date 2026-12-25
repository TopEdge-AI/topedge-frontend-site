/**
 * Copies the docs into the two places inside the product that answer from them:
 *
 *   dashboard  src/config/generated/docsGuides.json    the help window: guides, pictures, search
 *   backend    constants/generated/docsKnowledge.json  Maya, the support assistant: plain text
 *
 * content/docs.json stays the only place docs are written. Run this after every
 * change to it, then commit the two files in their own repos:
 *
 *   node scripts/docs-for-app.mjs ../chatbot-dashboard-frontend ../chatbot-backend
 *
 * Add --check to only compare, for CI: it fails when a copy is out of date.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const check = args.includes('--check');
const [dashboard, backend] = args.filter((a) => !a.startsWith('--')).map((p) => path.resolve(p));
if (!dashboard || !backend) {
  console.error('Usage: node scripts/docs-for-app.mjs <dashboard repo> <backend repo> [--check]');
  process.exit(1);
}

const docs = JSON.parse(fs.readFileSync(path.join(root, 'src/marketing/docs/content/docs.json'), 'utf8'));
const shots = JSON.parse(fs.readFileSync(path.join(root, 'public/docs/img/shots.json'), 'utf8'));
const plain = (s) => String(s || '').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\s+/g, ' ').trim();

/* ---------- help window ---------- */

const picture = (id, alt, marks = []) => {
  const size = shots[id];
  if (!size) return null;
  return {
    id, alt, w: size.w, h: size.h,
    marks: marks.map((m, i) => ({ at: size.marks[i].slice(0, 4), label: plain(m.label), ...(m.text ? { text: m.text } : {}) })),
  };
};

function appBlock(b) {
  switch (b.kind) {
    case 'h3': return { k: 'h', text: plain(b.text) };
    case 'p': return { k: 'p', text: b.text };
    case 'list': return { k: b.ordered ? 'ol' : 'ul', items: b.items };
    case 'prereqs': return { k: 'need', items: b.items };
    case 'verify': return { k: 'ok', items: b.items };
    case 'steps':
      return {
        k: 'steps',
        items: b.steps.map((s) => ({
          title: plain(s.title), body: s.body,
          ...(s.note ? { note: s.note } : {}),
          ...(s.shot ? { pic: picture(s.shot, s.alt, s.marks) } : {}),
        })),
      };
    case 'image': return { k: 'pic', pic: picture(b.shot, b.alt, b.marks), ...(b.caption ? { caption: b.caption } : {}) };
    case 'table': return { k: 'rows', heads: b.columns.map(plain), rows: b.rows };
    case 'definitions': return { k: 'rows', rows: b.items.map((i) => [`**${i.term}**`, i.definition]) };
    case 'callout': return { k: 'tip', tone: b.tone, title: plain(b.title), text: b.body };
    case 'troubleshoot': return { k: 'fix', cases: b.cases.map((c) => ({ see: plain(c.symptom), fixes: c.fixes })) };
    case 'code': return { k: 'code', text: b.code, ...(b.caption ? { caption: b.caption } : {}) };
    default: return null; // drawings, related links, plan tables and the home page's cards stay on the site
  }
}

/** The text before the first heading, then one part per heading. */
function parts(article) {
  const out = [{ id: '', title: '', blocks: [] }];
  for (const b of article.blocks) {
    if (b.kind === 'answer') continue;
    if (b.kind === 'h2') out.push({ id: b.id, title: plain(b.text), blocks: [] });
    else {
      const app = appBlock(b);
      if (app) out[out.length - 1].blocks.push(app);
    }
  }
  return out.filter((p) => p.blocks.length);
}

const pages = {};
for (const a of docs.articles) {
  pages[a.path] = {
    title: a.navLabel,
    answer: a.blocks.find((b) => b.kind === 'answer')?.text || a.lead,
    parts: parts(a),
    faqs: (a.faqs || []).map((f) => ({ q: plain(f.question), a: f.answer })),
  };
}

/* ---------- Maya ---------- */

const say = {
  p: (b) => plain(b.text),
  h: (b) => `${b.text}:`,
  ul: (b) => b.items.map((i) => `- ${plain(i)}`).join('\n'),
  ol: (b) => b.items.map((i, n) => `${n + 1}. ${plain(i)}`).join('\n'),
  need: (b) => `Before you start: ${b.items.map(plain).join(' ')}`,
  ok: (b) => `It worked when: ${b.items.map(plain).join(' ')}`,
  steps: (b) => b.items.map((s, n) => `${n + 1}. ${s.title}. ${plain(s.body)}${s.note ? ` ${plain(s.note)}` : ''}`).join('\n'),
  pic: (b) => (b.pic?.marks || []).filter((m) => m.text).map((m) => `- ${m.label}: ${plain(m.text)}`).join('\n'),
  rows: (b) => b.rows.map((r) => `- ${r.map(plain).filter(Boolean).join(': ')}`).join('\n'),
  tip: (b) => `${b.title}: ${plain(b.text)}`,
  fix: (b) => b.cases.map((c) => `If "${c.see}": ${c.fixes.map(plain).join(' ')}`).join('\n'),
  code: () => '',
};

const knowledge = [];
for (const a of docs.articles) {
  const page = pages[a.path];
  if (a.path === '/docs') continue;
  knowledge.push({ path: a.path, page: page.title, title: plain(a.h1), keywords: a.keywords, text: plain(page.answer) });
  for (const p of page.parts) {
    const text = p.blocks.map((b) => say[b.k](b)).filter(Boolean).join('\n');
    if (text) knowledge.push({ path: `${a.path}${p.id ? `#${p.id}` : ''}`, page: page.title, title: p.title || plain(a.h1), text });
  }
  page.faqs.forEach((f) => knowledge.push({ path: `${a.path}#faq`, page: page.title, title: f.q, text: plain(f.a), faq: true }));
}

const files = [
  [path.join(dashboard, 'src/config/generated/docsGuides.json'), { site: 'https://topedgeai.com', pages }],
  [path.join(backend, 'constants/generated/docsKnowledge.json'), knowledge],
];
let stale = 0;
for (const [file, data] of files) {
  const text = `${JSON.stringify(data)}\n`;
  if (check) {
    if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== text) {
      stale += 1;
      console.error(`✖ out of date: ${file}`);
    }
    continue;
  }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
  console.log(`✓ ${file} (${Math.round(text.length / 1024)} KB)`);
}
if (stale) process.exit(1);
