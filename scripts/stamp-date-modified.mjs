#!/usr/bin/env node
/**
 * Give every indexable page one honest modified date, the same in schema and sitemap.
 *
 * Why (11 Dec 2026): Ahrefs flagged 77 URLs for "Date modified missing or not updated
 * after content change". 62 of our 178 sitemap pages (home, hubs, tools, festival,
 * journey and landing pages) carried no dateModified at all, and 6 carried a schema
 * date that disagreed with their sitemap lastmod.
 *
 * Source of truth: dist/sitemap.xml lastmod, which generate-sitemap.mjs already
 * derives per page from real content edits (not shared-chrome changes). This script
 * never invents a newer date:
 *   - page with no dateModified: add the sitemap lastmod to its WebPage node, or
 *     append a minimal WebPage node with it;
 *   - page whose schema date differs from its sitemap lastmod: the page's own date
 *     wins (it comes from that page's data), and the sitemap is rewritten to match.
 *
 * Runs after prerender, before the dist checks.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const SITE = 'https://topedgeai.com';
const smPath = path.join(dist, 'sitemap.xml');
let sm = fs.readFileSync(smPath, 'utf8');

function fileFor(p) {
  const c = p === '/' ? ['index.html'] : [`${p.slice(1)}.html`, `${p.slice(1)}/index.html`];
  for (const f of c) {
    const full = path.join(dist, f);
    if (fs.existsSync(full)) return full;
  }
  return null;
}

const iso = (d) => `${d}T12:00:00.000Z`;
let added = 0, merged = 0, synced = 0, missingFile = 0;

for (const [, loc, lastmod] of sm.matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)) {
  const p = loc.replace(SITE, '') || '/';
  const file = fileFor(p);
  if (!file) { missingFile++; continue; }
  let html = fs.readFileSync(file, 'utf8');
  const existing = html.match(/"dateModified"\s*:\s*"([^"]+)"/);

  if (existing) {
    const d = existing[1].slice(0, 10);
    if (d !== lastmod && /^\d{4}-\d{2}-\d{2}$/.test(d)) {
      sm = sm.replace(`<loc>${loc}</loc><lastmod>${lastmod}</lastmod>`, `<loc>${loc}</loc><lastmod>${d}</lastmod>`);
      synced++;
    }
    continue;
  }

  // Try to add dateModified to an existing WebPage node first.
  let done = false;
  html = html.replace(/<script type="application\/ld\+json"([^>]*)>([\s\S]*?)<\/script>/g, (m, attrs, body) => {
    if (done) return m;
    let j;
    try { j = JSON.parse(body); } catch { return m; }
    const nodes = Array.isArray(j) ? j : j['@graph'] ? j['@graph'] : [j];
    const wp = nodes.find((n) => n && (n['@type'] === 'WebPage' || n['@type'] === 'CollectionPage' || n['@type'] === 'AboutPage' || n['@type'] === 'ContactPage'));
    if (!wp) return m;
    wp.dateModified = iso(lastmod);
    done = true;
    merged++;
    return `<script type="application/ld+json"${attrs}>${JSON.stringify(j)}</script>`;
  });

  if (!done) {
    const node = { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${loc}#webpage`, url: loc, dateModified: iso(lastmod) };
    html = html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(node)}</script></head>`);
    added++;
  }
  fs.writeFileSync(file, html);
}

fs.writeFileSync(smPath, sm);
console.log(`✅ dateModified: ${merged} merged into WebPage, ${added} WebPage nodes added, ${synced} sitemap dates synced to the page${missingFile ? `, ${missingFile} sitemap URLs without a dist file` : ''}`);
