import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getSitemapPaths, loadDocsContent, docPathFor, BLOG_PAGE_SIZE } from './marketing-urls.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const out = path.resolve(__dirname, '../public/sitemap.xml');
const SITE = 'https://topedgeai.com';

/** @type {{ compareTwoWay: string, compareThreeWay: string, blogPosts: string, featurePages: string, pricing: string, home?: string, blogBySlug?: Record<string, string> }} */
function loadContentDates() {
  const jsonPath = path.join(root, 'src/marketing/data/generated/contentDates.json');
  if (fs.existsSync(jsonPath)) {
    return JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  }
  // Fallback if content-dates has not run yet in this process
  const today = new Date().toISOString().slice(0, 10);
  return {
    compareTwoWay: today,
    compareThreeWay: today,
    blogPosts: today,
    featurePages: today,
    pricing: today,
    legal: today,
    customers: today,
    contact: today,
    about: today,
    integrations: today,
    blogBySlug: {},
  };
}

const dates = loadContentDates();

/** Docs carry their own `updated` per article, so lastmod is the real edit date. */
const docDates = new Map(loadDocsContent().articles.map((a) => [docPathFor(a.slug), a.updated]));

const priorityFor = (p) => {
  if (p === '/') return '1.0';
  if (p === '/docs') return '0.9';
  if (p.startsWith('/docs/')) return '0.8';
  if (p === '/pricing' || p === '/features' || p.includes('journeys') || p.includes('cart-recovery'))
    return '0.95';
  if (p === '/privacy' || p === '/terms') return '0.3';
  if (p.startsWith('/blog/')) return '0.85';
  if (p.startsWith('/features/') || p.startsWith('/compare/')) return '0.85';
  return '0.8';
};

/**
 * Each two-way board's own read date (compareRefresh.ts `updated`), the date the
 * page shows. Without it, adding one board moved the lastmod of all of them.
 */
const compareBoardDates = new Map(
  [
    ...fs
      .readFileSync(path.join(root, 'src/marketing/data/compareRefresh.ts'), 'utf8')
      .matchAll(/^  '?([a-z-]+)'?: \{\n    updated: '(\d{4}-\d{2}-\d{2})'/gm),
  ].map(([, slug, updated]) => [`/compare/${slug}`, updated]),
);

/**
 * A feature page's own content date (productPages.ts `updated`, directly under
 * `featureSlug` or `path`), set only when that page's copy changed. Others keep
 * the shared feature date (20 Dec 2026, shared-date trap).
 */
const featurePageDates = new Map(
  [
    ...fs
      .readFileSync(path.join(root, 'src/marketing/data/productPages.ts'), 'utf8')
      .matchAll(/^    path: '(\/[a-z0-9/-]+)',\n(?:    featureSlug: '[a-z0-9-]+',\n)?    updated: '(\d{4}-\d{2}-\d{2})'/gm),
  ].map(([, p, updated]) => [p, updated]),
);

/**
 * A festival page's own content date (festivalTemplates.ts `updated`), set only
 * when that one page's copy changed. The other festival pages keep the shared
 * date, so editing Christmas does not move the lastmod of all 26.
 */
const festivalDates = new Map(
  [
    ...fs
      .readFileSync(path.join(root, 'src/marketing/data/festivalTemplates.ts'), 'utf8')
      .matchAll(/^    slug: '([a-z0-9-]+)',\n    updated: '(\d{4}-\d{2}-\d{2})'/gm),
  ].map(([, slug, updated]) => [`/whatsapp-festival-templates/${slug}`, updated]),
);

/**
 * Blog archive pages (/blog, /blog/page/N, /blog/category/<slug>) date from the
 * posts they actually show, not from the last edit of the blog data files
 * (20 Dec 2026: one factual fix to one post moved all 11 archive pages to that
 * day, though 10 of them were byte-identical; DAILY-PROMPT 10, shared-date trap;
 * MISTAKES-REGISTER A10). Mirrors src/pages/Blog.tsx: posts sorted by publish
 * date, newest first, hiddenFromMarketing left out, BLOG_PAGE_SIZE a page;
 * categories grouped by BLOG_CATEGORIES.matches in blogCategories.ts.
 * A page's date is the newest `updated` (or `date`) of the posts on it. The
 * paginated pages also take the newest publish date of any post, because a new
 * post shifts every card down one slot. stamp-date-modified.mjs then copies the
 * lastmod into each archive page's WebPage dateModified.
 */
function loadBlogArchiveDates() {
  const src = ['blogPosts.ts', 'blogPostsQ4.ts', 'blogPostsRoundups.ts']
    .map((f) => path.join(root, 'src/data', f))
    .filter((f) => fs.existsSync(f))
    .map((f) => fs.readFileSync(f, 'utf8'))
    .join('\n');
  const posts = [];
  for (const block of src.split(/\n  \{\n    id:\s*\d+/).slice(1)) {
    const slug = block.match(/\n    slug:\s*'([^']+)'/)?.[1];
    const date = block.match(/\n    date:\s*'(\d{4}-\d{2}-\d{2})'/)?.[1];
    if (!slug || !date) continue;
    if (/\n    hiddenFromMarketing:\s*true/.test(block)) continue;
    const updated = block.match(/\n    updated:\s*'(\d{4}-\d{2}-\d{2})'/)?.[1];
    const category = block.match(/\n    category:\s*'([^']+)'/)?.[1] || '';
    posts.push({ slug, date, modified: updated && updated > date ? updated : date, category });
  }
  if (!posts.length) return new Map();
  posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  const newest = (list) => list.reduce((m, x) => (x > m ? x : m), '');
  const newestPublish = newest(posts.map((x) => x.date));
  const byPath = new Map();
  const pages = Math.max(1, Math.ceil(posts.length / BLOG_PAGE_SIZE));
  for (let n = 1; n <= pages; n++) {
    const slice = posts.slice((n - 1) * BLOG_PAGE_SIZE, n * BLOG_PAGE_SIZE);
    const d = newest([newestPublish, ...slice.map((x) => x.modified)]);
    byPath.set(n === 1 ? '/blog' : `/blog/page/${n}`, d);
  }
  const catFile = path.join(root, 'src/marketing/data/blogCategories.ts');
  if (fs.existsSync(catFile)) {
    const cats = fs.readFileSync(catFile, 'utf8');
    for (const m of cats.matchAll(/slug:\s*'([^']+)'[\s\S]*?matches:\s*\[([^\]]*)\]/g)) {
      const matches = [...m[2].matchAll(/'([^']+)'/g)].map((x) => x[1]);
      const inCat = posts.filter((x) => matches.includes(x.category));
      if (inCat.length) byPath.set(`/blog/category/${m[1]}`, newest(inCat.map((x) => x.modified)));
    }
  }
  return byPath;
}

const blogArchiveDates = loadBlogArchiveDates();

function lastmodFor(p) {
  if (blogArchiveDates.has(p)) return blogArchiveDates.get(p);
  if (compareBoardDates.has(p)) return compareBoardDates.get(p);
  if (festivalDates.has(p)) return festivalDates.get(p);
  if (featurePageDates.has(p)) return featurePageDates.get(p);
  if (docDates.has(p)) return docDates.get(p);
  if (p === '/') return dates.home || dates.featurePages;
  if (p === '/pricing') return dates.pricing;
  if (p === '/pricing/meta-rates') return dates.metaRates || dates.pricing;
  if (p === '/privacy' || p === '/terms') return dates.legal || dates.featurePages;
  if (p.startsWith('/watch/')) return '2026-12-08';
  // The festival hub's own content date: 19 Dec 2026, when 21 festival pages
  // were folded into it (brief table). Move it only when the hub's copy changes.
  if (p === '/whatsapp-festival-templates') return '2026-12-19';
  if (p === '/customers') return dates.customers || dates.featurePages;
  if (p === '/contact') return dates.contact || dates.featurePages;
  if (p === '/about') return dates.about || dates.featurePages;
  if (p === '/integrations') return dates.integrations || dates.featurePages;
  if (p === '/partners') return dates.partners || dates.featurePages;
  if (p === '/partners/terms') return dates.partnersTerms || dates.featurePages;
  // Both multi-vendor boards are built from the same approved cells, so they
  // share one content date.
  // Fixed date (25 Dec 2026): compareFeatureMatrix.ts also holds the two-way
  // boards, so an Updatrr-only edit moved these. Move it when their cells change.
  if (p.startsWith('/compare/topedge-vs-')) return '2026-12-24';
  if (p === '/compare/alternatives') return dates.compareAlternatives || dates.compareTwoWay;
  if (p.startsWith('/compare/')) return dates.compareTwoWay;
  if (p.startsWith('/blog/')) {
    const slug = p.slice('/blog/'.length);
    return dates.blogBySlug?.[slug] || dates.blogPosts;
  }
  if (p.startsWith('/features/') || p === '/features') return dates.featurePages;
  if (p === '/blog') return dates.blogPosts;
  if (p === '/compare') return '2026-12-24'; // same reason as the boards above
  return dates.featurePages;
}


/**
 * Video sitemap entries, from the same JSON the feature pages emit VideoObject
 * from (src/marketing/data/featureFilms.json) plus any blog post carrying a
 * `video`. Google documents the video extension as a discovery route for
 * videos it would otherwise have to find by rendering the page
 * (developers.google.com/search/docs/crawling-indexing/sitemaps/video-sitemaps).
 *
 * `content_loc` is the film's bytes on the media CDN, the same URL the page's
 * <source> names. For the YouTube film we do not host the bytes, so that entry
 * uses `player_loc` instead, which is what Google asks for in that case.
 */
function loadFilmVideos() {
  const byPath = new Map();
  const filmsPath = path.join(root, 'src/marketing/data/featureFilms.json');
  const cdnPath = path.join(root, 'src/marketing/data/generated/mediaCdn.json');
  if (!fs.existsSync(filmsPath)) return byPath;
  const { films } = JSON.parse(fs.readFileSync(filmsPath, 'utf8'));
  let origin = '';
  let cdnFiles = new Set();
  if (fs.existsSync(cdnPath)) {
    const m = JSON.parse(fs.readFileSync(cdnPath, 'utf8'));
    origin = String(m.origin || '').replace(/\/$/, '');
    cdnFiles = new Set(m.files || []);
  }
  for (const film of Object.values(films)) {
    const onCdn = origin && cdnFiles.has(film.src);
    byPath.set(film.page, {
      title: film.name,
      description: film.description,
      thumbnail: `${SITE}${film.poster}`,
      contentLoc: `${onCdn ? origin : SITE}${film.src}`,
      duration: isoToSeconds(film.duration),
      publicationDate: film.uploadDate,
    });
  }
  return byPath;
}

/** "PT2M40S" -> 160. Google's video sitemap wants seconds, not ISO 8601. */
function isoToSeconds(iso) {
  const m = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(String(iso || ''));
  if (!m) return null;
  return Number(m[1] || 0) * 3600 + Number(m[2] || 0) * 60 + Number(m[3] || 0);
}

/** Blog posts that embed a video of ours (BlogPost `video`). */
function loadBlogVideos() {
  const byPath = new Map();
  for (const file of ['blogPostsQ4.ts', 'blogPosts.ts', 'blogPostsRoundups.ts']) {
    const f = path.join(root, 'src/data', file);
    if (!fs.existsSync(f)) continue;
    const src = fs.readFileSync(f, 'utf8');
    // `video:` sits above `slug:` in the post object, so read the block first
    // and then take the next slug after it.
    for (const m of src.matchAll(/video:\s*\{([\s\S]*?)\n    \},([\s\S]*?)slug:\s*'([^']+)'/g)) {
      const blk = m[1];
      const slug = m[3];
      const g = (k) => (blk.match(new RegExp(k + ":\\s*'([^']*)'")) || [])[1];
      const id = g('youtubeId');
      if (!id) continue;
      byPath.set(`/blog/${slug}`, {
        title: g('name'),
        description: g('description'),
        thumbnail: `${SITE}${g('poster')}`,
        playerLoc: `https://www.youtube.com/embed/${id}`,
        duration: isoToSeconds(g('duration')),
        publicationDate: g('uploadDate'),
      });
    }
  }
  return byPath;
}

const xmlEscape = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function videoBlock(v) {
  if (!v) return '';
  const loc = v.contentLoc
    ? `      <video:content_loc>${xmlEscape(v.contentLoc)}</video:content_loc>`
    : `      <video:player_loc>${xmlEscape(v.playerLoc)}</video:player_loc>`;
  return (
    `\n    <video:video>\n` +
    `      <video:thumbnail_loc>${xmlEscape(v.thumbnail)}</video:thumbnail_loc>\n` +
    `      <video:title>${xmlEscape(v.title)}</video:title>\n` +
    `      <video:description>${xmlEscape(v.description)}</video:description>\n` +
    `${loc}\n` +
    (v.duration ? `      <video:duration>${v.duration}</video:duration>\n` : '') +
    (v.publicationDate
      ? `      <video:publication_date>${v.publicationDate}</video:publication_date>\n`
      : '') +
    `      <video:family_friendly>yes</video:family_friendly>\n` +
    `      <video:live>no</video:live>\n` +
    `    </video:video>\n  `
  );
}

const videosByPath = new Map([...loadFilmVideos(), ...loadBlogVideos()]);

/**
 * Canonical locs: no trailing slash (matches React Router + MarketingSEO).
 * Prerender writes `path.html` so Netlify serves these with HTTP 200 (no slash redirect).
 */
const paths = getSitemapPaths();
const urls = paths
  .map((p) => {
    const loc = p === '/' ? `${SITE}/` : `${SITE}${p}`;
    const changefreq = p === '/' || p === '/blog' || p === '/docs' ? 'weekly' : 'monthly';
    const video = videoBlock(videosByPath.get(p));
    return `  <url><loc>${loc}</loc><lastmod>${lastmodFor(p)}</lastmod><changefreq>${changefreq}</changefreq><priority>${priorityFor(p)}</priority>${video}</url>`;
  })
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${urls}
</urlset>
`;

fs.writeFileSync(out, xml, 'utf8');
console.log(`✅ Wrote ${out} (${paths.length} URLs, ${videosByPath.size} with video, truthful lastmod)`);
