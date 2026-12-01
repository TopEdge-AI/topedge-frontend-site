/**
 * The inline loader every static page carries (landing pages, /privacy, /terms).
 *
 * It loads /te-track.js (which carries the PostHog key, host and build hash itself) 1.5 s after `load` (a fixed delay rather than
 * requestIdleCallback: the landing pages run close to their byte budget). Nothing here runs before first paint. With no PostHog key the
 * snippet is empty and the page makes no tracking request at all. The Meta pixel id
 * (VITE_META_PIXEL_ID) also turns it on, since te-track.js carries the pixel too.
 */
import fs from 'node:fs';
import { execSync } from 'node:child_process';

export function siteRelease() {
  const fromEnv = String(process.env.COMMIT_REF || process.env.GITHUB_SHA || '').trim();
  if (fromEnv) return fromEnv.slice(0, 7);
  try {
    return execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch {
    return 'unknown';
  }
}

/**
 * The loader as bare JS, or '' when PostHog is not configured. The landing pages
 * append it to their existing inline script (no extra tag: they run close to their
 * byte budget); the legal pages wrap it with trackingSnippet().
 *
 * No cache-busting query: root files on Netlify are served with max-age=0,
 * must-revalidate, so a browser always revalidates /te-track.js after a deploy.
 */
export function trackingLoaderJs(viteEnv) {
  const key = String(viteEnv.VITE_POSTHOG_KEY || '').trim();
  const pixel = String(viteEnv.VITE_META_PIXEL_ID || '').trim();
  // te-track.js also carries the Meta pixel, so either one is reason to load it.
  if (!/^phc_[A-Za-z0-9]+$/.test(key) && !/^\d{10,20}$/.test(pixel)) return '';
  // The key, host and release are baked into te-track.js (scripts/build-static-tracker.mjs);
  // the page only needs to load it. Scripts added from JS load async by default.
  return `addEventListener('load',function(){setTimeout(function(){var s=document.createElement('script');s.src='/te-track.js';document.head.append(s)},1500)});`;
}

/** `<script>` loader, or '' when PostHog is not configured. */
export function trackingSnippet(viteEnv) {
  const js = trackingLoaderJs(viteEnv);
  return js ? `<script>\n${js}\n</script>\n` : '';
}

const BEGIN = '<!-- te-track -->';
const END = '<!-- /te-track -->';

/** Put the loader into a static HTML file just before </body>, replacing an older one. */
export function injectTracking(file, snippet) {
  let html = fs.readFileSync(file, 'utf8');
  const re = new RegExp(`\\n?${BEGIN}[\\s\\S]*?${END}\\n?`);
  html = html.replace(re, '\n');
  const block = snippet ? `${BEGIN}\n${snippet.trim()}\n${END}\n` : '';
  if (block) {
    if (!html.includes('</body>')) throw new Error(`${file}: no </body>`);
    html = html.replace('</body>', `${block}</body>`);
  }
  fs.writeFileSync(file, html, 'utf8');
}
