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

const sm = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
const state = fs.existsSync(statePath) ? JSON.parse(fs.readFileSync(statePath, 'utf8')) : { submitted: {} };

function fileFor(p) {
  const c = p === '/' ? ['index.html'] : [`${p.slice(1)}.html`, `${p.slice(1)}/index.html`];
  for (const f of c) if (fs.existsSync(path.join(dist, f))) return path.join(dist, f);
  return null;
}

function fingerprint(html) {
  const head = [
    (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1],
    (html.match(/<meta name="description" content="([^"]*)"/) || [])[1],
    (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1],
    ...[...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]),
  ].join('\n');
  const body = html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return crypto.createHash('sha256').update(head + '\n' + body).digest('hex').slice(0, 16);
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

if (submitNow && changed.length) {
  execFileSync('node', [path.join(root, 'scripts', 'indexnow.mjs'), ...changed], { stdio: 'inherit' });
  fs.writeFileSync(statePath, JSON.stringify({ updated: new Date().toISOString(), submitted: { ...state.submitted, ...next } }, null, 1) + '\n');
  console.log(`Recorded ${Object.keys(next).length} fingerprints in seo-audit/indexnow-state.json`);
}
