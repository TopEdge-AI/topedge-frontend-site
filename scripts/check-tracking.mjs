#!/usr/bin/env node
/**
 * Tracking catalogue check (docs/tracking-plan.md).
 *
 *   node scripts/check-tracking.mjs          fail the build when:
 *     - an event or property name in catalogue.json is not lowercase snake_case
 *     - any source (React or the static tracker) sends an event not in the catalogue
 *     - docs/tracking-plan.md is not what the catalogue generates
 *   node scripts/check-tracking.mjs --write  regenerate docs/tracking-plan.md
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const catalogue = JSON.parse(fs.readFileSync(path.join(root, 'src/marketing/lib/tracking/catalogue.json'), 'utf8'));
const docPath = path.join(root, 'docs/tracking-plan.md');
const problems = [];
const SNAKE = /^[a-z][a-z0-9]*(_[a-z0-9]+)*$/;

const names = Object.keys(catalogue.events);
for (const name of names) {
  if (!SNAKE.test(name)) problems.push(`event "${name}" is not snake_case`);
  for (const [prop, type] of Object.entries(catalogue.events[name].props || {})) {
    if (!SNAKE.test(prop)) problems.push(`${name}.${prop} is not snake_case`);
    if (!['string', 'number', 'boolean'].includes(type)) problems.push(`${name}.${prop} has type "${type}"`);
  }
}
for (const prop of Object.keys(catalogue.common)) {
  if (!SNAKE.test(prop)) problems.push(`common property "${prop}" is not snake_case`);
}

// Every track('name' / track("name" in the code must be a catalogue event.
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(tsx?|jsx?|mjs)$/.test(e.name)) out.push(p);
  }
  return out;
}
const sources = [...walk(path.join(root, 'src')), path.join(root, 'scripts/lp/attribution.js')];
const used = new Set();
for (const file of sources) {
  const text = fs.readFileSync(file, 'utf8');
  for (const m of text.matchAll(/\btrack\(\s*['"]([a-z0-9_]+)['"]/g)) {
    used.add(m[1]);
    if (!names.includes(m[1])) problems.push(`${path.relative(root, file)} sends "${m[1]}", which is not in catalogue.json`);
  }
}

// The generated plan.
function plan() {
  const lines = [
    '# Website tracking plan',
    '',
    'Generated from `src/marketing/lib/tracking/catalogue.json` by `node scripts/check-tracking.mjs --write`.',
    'Do not edit by hand: the build fails when this file and the catalogue disagree.',
    '',
    'Where things live:',
    '',
    '- React pages: `src/marketing/lib/tracking/` (`track(name, props)`, collectors, consent, first touch).',
    '- Static pages (keyword landing pages, `/privacy`, `/terms`): `public/te-track.js`, built from',
    '  `src/marketing/lib/tracking/static-entry.ts` by `scripts/build-static-tracker.mjs`.',
    '- PostHog goes through `https://topedgeai.com/t/*` (rules in `public/_redirects`).',
    '- Reports: the admin panel, **Website** page (`/admin/website`), fed by a daily pull of PostHog and',
    '  Search Console in chatbot-backend (`services/admin/website/`).',
    '- Meta pixel (`VITE_META_PIXEL_ID`, set in netlify.toml): `src/marketing/lib/tracking/metaPixel.ts`',
    '  and the same rules in `static-entry.ts`. Consent-gated, off for internal browsers. Sends Meta',
    '  standard events, not the catalogue names: PageView on every page, ViewContent on pricing,',
    '  feature, compare and landing pages, Lead with `signup_click`, Contact with `whatsapp_sales_click`.',
    '  The dashboard adds CompleteRegistration and InitiateCheckout; the API adds CompleteRegistration',
    '  and Purchase over the Conversions API (same event ids, so Meta counts each once).',
    '',
    'In PostHog the `page_view` event is the standard `$pageview`, carrying the properties below.',
    'Events marked GA4 are also sent to Google Analytics.',
    '',
    '## Properties on every event',
    '',
    '| Property | Meaning |',
    '|---|---|',
    ...Object.entries(catalogue.common).map(([k, v]) => `| \`${k}\` | ${v} |`),
    '',
    '## Events',
    '',
    '| Event | When | Properties | GA4 |',
    '|---|---|---|---|',
    ...names.map((n) => {
      const e = catalogue.events[n];
      const props = Object.entries(e.props || {}).map(([k, t]) => `\`${k}\` (${t})`).join(', ') || '—';
      return `| \`${n}\` | ${e.when.replace(/\|/g, '\\|')} | ${props} | ${e.ga ? 'yes' : ''} |`;
    }),
    '',
    '## Automatic (PostHog)',
    '',
    'Kept on: `$autocapture` (clicks carry `data-cta-id` / `data-section` as element attributes), `$rageclick`,',
    '`$dead_click`, `$web_vitals`, `$exception`, `$pageleave` (with scroll depth), session replay (inputs masked)',
    'and heatmaps. Replay and cookies only after Accept in the EEA, UK and Switzerland.',
    '',
    '## Naming',
    '',
    'Lowercase snake_case, object then action (`cta_click`, `faq_open`). One event with properties, never one',
    'event per variant. Buttons: `data-cta-id="<page>.<section>.<name>"` (or `trackId` on PrimaryButton /',
    'GhostButton). Sections: `data-section="<page>-<name>"` (or `section` / `id` on the Section component).',
    'Unnamed links are still counted, with an id built from page type, section and label.',
    '',
    '## Own visits',
    '',
    'Open any page with `?te_internal=1` to mark the browser as staff for a year (`?te_internal=0` clears it).',
    'Those events carry `is_internal: true`, are excluded from every admin report, and never send a Google Ads',
    'conversion. Add `?te_region=EEA` to see the consent banner from outside Europe.',
    '',
  ];
  return lines.join('\n');
}

const expected = plan();
if (process.argv.includes('--write')) {
  fs.mkdirSync(path.dirname(docPath), { recursive: true });
  fs.writeFileSync(docPath, expected, 'utf8');
  console.log(`✅ wrote ${path.relative(root, docPath)}`);
} else if (!fs.existsSync(docPath) || fs.readFileSync(docPath, 'utf8') !== expected) {
  problems.push('docs/tracking-plan.md is out of date: run node scripts/check-tracking.mjs --write');
}

const unused = names.filter((n) => !used.has(n) && !['page_view'].includes(n));
if (problems.length) {
  for (const p of problems) console.error(`✖ ${p}`);
  process.exit(1);
}
console.log(`✅ tracking: ${names.length} events in the catalogue, all sends match${unused.length ? ` (not sent from code: ${unused.join(', ')})` : ''}`);
