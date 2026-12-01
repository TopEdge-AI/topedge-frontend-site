#!/usr/bin/env node
/**
 * Builds public/te-track.js: the tracker for the static landing pages and the
 * static /privacy and /terms files, from src/marketing/lib/tracking/static-entry.ts.
 *
 * Bundled with esbuild (shipped with Vite) so it reuses the React app's classify.ts,
 * catalogue.json and posthog-config.json verbatim. Deterministic output: the same
 * source gives the same bytes, so the file only changes in git when the code does.
 *
 * Run before scripts/generate-landing-pages.mjs, which stamps the file's hash into
 * each page's loader (scripts/lib/tracking-snippet.mjs) so a new build is fetched.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';
import { build } from 'esbuild';
import { resolveViteEnv } from './load-billing-catalog.mjs';
import { siteRelease } from './lib/tracking-snippet.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const entry = path.join(root, 'src/marketing/lib/tracking/static-entry.ts');
const out = path.join(root, 'public/te-track.js');
// The design asked for 6 KB gzipped of our own code. The static tracker carries the
// whole consent banner and the channel tables on its own, so it gets 7 KB; it loads
// after `load` + idle and never on the critical path.
const GZIP_BUDGET = 7 * 1024;

// The public PostHog project key and host are baked in, so each page's inline loader
// is a few dozen bytes. Without a key the tracker is inert. The release is the commit
// on Netlify (COMMIT_REF) and "local" elsewhere, so a local rebuild does not change
// the committed file.
const viteEnv = resolveViteEnv();
const key = String(viteEnv.VITE_POSTHOG_KEY || '').trim();
const host = String(viteEnv.VITE_POSTHOG_HOST || '').trim();
const metaPixel = String(viteEnv.VITE_META_PIXEL_ID || process.env.VITE_META_PIXEL_ID || '').trim();
const release = process.env.COMMIT_REF || process.env.GITHUB_SHA ? siteRelease() : 'local';

const result = await build({
  define: {
    __TE_PH_KEY__: JSON.stringify(/^phc_[A-Za-z0-9]+$/.test(key) ? key : ''),
    __TE_PH_HOST__: JSON.stringify(host),
    __TE_RELEASE__: JSON.stringify(release),
    __TE_META_PIXEL__: JSON.stringify(/^\d{10,20}$/.test(metaPixel) ? metaPixel : ''),
  },
  entryPoints: [entry],
  bundle: true,
  format: 'iife',
  minify: true,
  target: ['es2018'],
  write: false,
  legalComments: 'none',
  logLevel: 'error',
});
const code = `/* TopEdge AI site tracker. Source: src/marketing/lib/tracking/static-entry.ts */\n${result.outputFiles[0].text}`;
const bytes = Buffer.byteLength(code);
const gz = zlib.gzipSync(code, { level: 9 }).length;
if (gz > GZIP_BUDGET) {
  console.error(`✖ public/te-track.js is ${gz} bytes gzipped, over the ${GZIP_BUDGET} byte budget`);
  process.exit(1);
}
fs.writeFileSync(out, code, 'utf8');
console.log(`✅ public/te-track.js (${(bytes / 1024).toFixed(1)} KB, ${(gz / 1024).toFixed(1)} KB gzipped)`);
