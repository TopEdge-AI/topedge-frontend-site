/**
 * BLOG_SLUGS (scripts/marketing-urls.mjs) feeds the sitemap, prerender and
 * pagination, but it is a hand-kept list. A post added to the blog data and
 * not to BLOG_SLUGS ships unprerendered and outside the sitemap; a slug left in
 * BLOG_SLUGS after a post is retired prerenders a 404 shell. Both happened
 * (memory: blog publishing checklist). This fails the build on either drift
 * (owner fix prompt, 20 Dec 2026).
 *
 * Run: node scripts/check-blog-slugs.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BLOG_SLUGS } from './marketing-urls.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const files = ['src/data/blogPosts.ts', 'src/data/blogPostsQ4.ts', 'src/data/blogPostsRoundups.ts'];
const dataSlugs = new Set();
for (const f of files) {
  const src = fs.readFileSync(path.join(root, f), 'utf8');
  for (const m of src.matchAll(/^    slug:\s*'([a-z0-9-]+)'/gm)) dataSlugs.add(m[1]);
}
const listed = new Set(BLOG_SLUGS);
const problems = [];
const dupes = BLOG_SLUGS.filter((s, i) => BLOG_SLUGS.indexOf(s) !== i);
for (const s of dupes) problems.push(`listed twice in BLOG_SLUGS: ${s}`);
for (const s of dataSlugs) if (!listed.has(s)) problems.push(`post in blog data but not in BLOG_SLUGS: ${s}`);
for (const s of listed) if (!dataSlugs.has(s)) problems.push(`in BLOG_SLUGS but no post in blog data: ${s}`);

if (dataSlugs.size === 0) {
  console.error('✖ check-blog-slugs: read 0 slugs from the blog data; the slug pattern no longer matches');
  process.exit(1);
}
if (problems.length) {
  for (const p of problems) console.error(`✖ ${p}`);
  process.exit(1);
}
console.log(`✅ BLOG_SLUGS matches the blog data (${listed.size} posts)`);
