#!/usr/bin/env node
/**
 * Submit to IndexNow every sitemap page whose visible content changed since the
 * last submission, not just the page the day was about.
 *
 * Why (11 Dec 2026): Ahrefs flagged 173 "changed pages not submitted to IndexNow".
 * Our routine submitted only the day's own URLs, so site-wide changes (the logo
 * strip, shared sections, sitemap dates) never reached Bing, Yandex or Yep.
 *
 * How: hash each page's visible text and title/description/canonical/JSON-LD from
 * the built dist (scripts, styles and hashed asset names ignored), compare with
 * seo-audit/indexnow-state.json, and send the changed URLs through
 * scripts/indexnow.mjs. Run AFTER the deploy is live:
 *   node scripts/indexnow-changed.mjs            # list only
 *   node scripts/indexnow-changed.mjs --submit   # submit and record the new state
 *   node scripts/indexnow-changed.mjs --record   # save fingerprints, send nothing
 *   node scripts/indexnow-changed.mjs --why /pricing --old <old dist>
 *                                                # show the text that differs on one page
 * Commit seo-audit/indexnow-state.json afterwards ([skip netlify]).
 * Google does not use IndexNow; Search Console Request indexing stays manual.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const statePath = path.join(root, 'seo-audit', 'indexnow-state.json');
const SITE = 'https://topedgeai.com';
const submitNow = process.argv.includes('--submit');
// --record: save today's fingerprints without sending anything. Use it once
// after changing how pages are fingerprinted, so the change itself is not
// mistaken for an edit on every page.
const recordOnly = process.argv.includes('--record');

const argAfter = (flag) => { const i = process.argv.indexOf(flag); return i > -1 ? process.argv[i + 1] : null; };
const whyPath = argAfter('--why');
const oldDist = argAfter('--old');

const sm = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
const state = fs.existsSync(statePath) ? JSON.parse(fs.readFileSync(statePath, 'utf8')) : { submitted: {} };

function fileFor(p) {
  const c = p === '/' ? ['index.html'] : [`${p.slice(1)}.html`, `${p.slice(1)}/index.html`];
  for (const f of c) if (fs.existsSync(path.join(dist, f))) return path.join(dist, f);
  return null;
}

// Text that changes on its own every day, with no edit behind it. Left in,
// it made every festival page and the homepage look "changed" on every run
// (16 Dec 2026: 79 URLs sent, about half of them only because a countdown
// moved). The labels come from resolveFestivalTiming() in
// src/marketing/data/festivalTemplates.ts: "In N days", "Today", "Tomorrow".
// Only a whole element holding nothing but the label is dropped, so the same
// words inside a sentence still count.
const VOLATILE_ELEMENT = />\s*(?:In \d+ days?|Today|Tomorrow)\s*</g;

function pageText(html) {
  const head = [
    (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1],
    (html.match(/<meta name="description" content="([^"]*)"/) || [])[1],
    (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1],
    ...[...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]),
  ].join('\n');
  const body = html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(VOLATILE_ELEMENT, '><')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return head + '\n' + body;
}

function fingerprint(html) {
  return crypto.createHash('sha256').update(pageText(html)).digest('hex').slice(0, 16);
}

if (whyPath) {
  // Explain one page: print the sentences only in the old or only in the new build.
  const rel = (d) => {
    const c = whyPath === '/' ? ['index.html'] : [`${whyPath.slice(1)}.html`, `${whyPath.slice(1)}/index.html`];
    return c.map((f) => path.join(d, f)).find((f) => fs.existsSync(f));
  };
  if (!oldDist || !rel(oldDist) || !rel(dist)) {
    console.error('Usage: --why <path> --old <dist folder of the earlier build>; both builds need the page.');
    process.exit(1);
  }
  const split = (f) => new Set(pageText(fs.readFileSync(f, 'utf8')).split(/(?<=[.!?])\s+|\n|(?=\{"@)/).map((x) => x.trim()).filter(Boolean));
  const a = split(rel(oldDist));
  const b = split(rel(dist));
  const gone = [...a].filter((x) => !b.has(x));
  const added = [...b].filter((x) => !a.has(x));
  console.log(`${whyPath}: ${gone.length} pieces only in the old build, ${added.length} only in the new one`);
  for (const x of gone) console.log('  - ' + x.slice(0, 220));
  for (const x of added) console.log('  + ' + x.slice(0, 220));
  process.exit(0);
}

// The record must describe what Netlify deployed, which is the committed code.
// On 15 Dec 2026 the record was written from a local build that did not match
// the commit, and the next day 10 pages that had not changed (pricing, tools,
// journey examples) were sent as changed. So refuse to submit or record while
// tracked site files have uncommitted edits. Untracked files are ignored: other
// sessions leave media there that the build does not serve.
if ((submitNow || recordOnly) && !process.argv.includes('--force')) {
  const dirty = execFileSync('git', ['status', '--porcelain', '--untracked-files=no', '--', 'src', 'public', 'index.html', 'scripts'], { cwd: root, encoding: 'utf8' }).trim();
  if (dirty) {
    console.error('Uncommitted changes to site files, so dist may not match what is deployed:\n' + dirty);
    console.error('Commit, rebuild, deploy, then run again (or pass --force if you are sure).');
    process.exit(1);
  }
}

const changed = [];
const next = {};
for (const [, loc] of sm.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const p = loc.replace(SITE, '') || '/';
  const f = fileFor(p);
  if (!f) continue;
  const fp = fingerprint(fs.readFileSync(f, 'utf8'));
  next[loc] = fp;
  if (state.submitted[loc] !== fp) changed.push(loc);
}

console.log(`${changed.length} of ${Object.keys(next).length} sitemap pages changed since the last IndexNow submission`);
for (const u of changed) console.log('  ' + u);

const head = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
const save = () =>
  fs.writeFileSync(statePath, JSON.stringify({ updated: new Date().toISOString(), commit: head, submitted: { ...state.submitted, ...next } }, null, 1) + '\n');

if (recordOnly) {
  save();
  console.log(`Recorded ${Object.keys(next).length} fingerprints at ${head} without submitting.`);
  process.exit(0);
}

if (submitNow && changed.length) {
  execFileSync('node', [path.join(root, 'scripts', 'indexnow.mjs'), ...changed], { stdio: 'inherit' });
  save();
  console.log(`Recorded ${Object.keys(next).length} fingerprints in seo-audit/indexnow-state.json`);
}
