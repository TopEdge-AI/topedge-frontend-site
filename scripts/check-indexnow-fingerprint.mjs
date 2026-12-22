// Guards scripts/indexnow-changed.mjs (16 Dec 2026): a festival countdown that
// moves by a day must not count as an edit, and a real word change must.
// Uses a fixed sample page, so it means the same on any date:
//   node scripts/check-indexnow-fingerprint.mjs
import fs from 'node:fs';
import crypto from 'node:crypto';

const src = fs.readFileSync(new URL('./indexnow-changed.mjs', import.meta.url), 'utf8');
const body = src.slice(src.indexOf('const VOLATILE_ELEMENT'), src.indexOf('if (whyPath)'));
const { fingerprint } = new Function('crypto', body + '; return { fingerprint };')(crypto);

const page = [
  '<html><head><title>Christmas WhatsApp templates | TopEdge AI</title>',
  '<meta name="description" content="Christmas WhatsApp templates for Shopify stores.">',
  '<link rel="canonical" href="https://topedgeai.com/whatsapp-festival-templates/christmas"></head>',
  '<body><main><h1>Christmas WhatsApp templates</h1>',
  '<span class="mkt-fplate__pill mkt-fplate__pill--soon">In 9 days</span>',
  '<p>4 ready templates for your Christmas sale.</p>',
  '<p>In 2 days their team built everything.</p></main></body></html>',
].join('');

const base = fingerprint(page);
const cases = [
  ['countdown moves from 9 to 8 days', page.replace('>In 9 days<', '>In 8 days<'), true],
  ['countdown becomes Tomorrow', page.replace('>In 9 days<', '>Tomorrow<'), true],
  ['countdown becomes Today', page.replace('>In 9 days<', '>Today<'), true],
  ['a word in the copy changes', page.replace('ready templates', 'ready-made templates'), false],
  ['"In 2 days" inside a sentence changes', page.replace('In 2 days their team', 'In 3 days their team'), false],
  ['the title changes', page.replace('Christmas WhatsApp templates |', 'Christmas templates |'), false],
];

let failed = 0;
for (const [name, html, shouldMatch] of cases) {
  const same = fingerprint(html) === base;
  const ok = same === shouldMatch;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}: ${same ? 'ignored' : 'counted as a change'}`);
}
if (failed) {
  console.error(`✖ IndexNow fingerprint check: ${failed} case(s) wrong`);
  process.exit(1);
}
console.log('✅ IndexNow fingerprint check: countdowns ignored, real edits counted');
