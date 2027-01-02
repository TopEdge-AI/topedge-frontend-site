/**
 * Build-time last-edit dates for schema dateModified + sitemap lastmod.
 * Source of truth = last git commit date of content modules (mtime if uncommitted
 * or no history) + per-post `updated`/`date` in blogPosts.ts.
 *
 * Run: node scripts/generate-content-dates.mjs
 * Wired into build:netlify / sitemap generation.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'src/marketing/data/generated');
const outFile = path.join(outDir, 'contentDates.ts');
const outJson = path.join(outDir, 'contentDates.json');

function git(args) {
  try {
    return execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 60000 }).trim();
  } catch {
    return '';
  }
}

/**
 * A fresh CI checkout stamps every file with the clone time, so mtime alone
 * makes every sitemap lastmod equal the deploy date. Prefer the file's last
 * commit date; history must be complete for that to mean anything.
 */
const gitReady = (() => {
  if (git(['rev-parse', '--is-inside-work-tree']) !== 'true') return false;
  if (git(['rev-parse', '--is-shallow-repository']) === 'true') {
    git(['fetch', '--unshallow', '--quiet']);
    return git(['rev-parse', '--is-shallow-repository']) === 'false';
  }
  return true;
})();

function isoDateFromMtime(relPath) {
  const abs = path.join(root, relPath);
  if (!fs.existsSync(abs)) {
    throw new Error(`Missing content file for dates: ${relPath}`);
  }
  const mtime = fs.statSync(abs).mtime.toISOString().slice(0, 10);
  if (!gitReady) return mtime;
  const dirty = git(['status', '--porcelain', '--', relPath]) !== '';
  const committed = git(['log', '-1', '--format=%cs', '--', relPath]);
  if (dirty || !/^\d{4}-\d{2}-\d{2}$/.test(committed)) return mtime;
  return committed;
}

function maxIso(...dates) {
  return dates.sort().at(-1);
}

/** Per-blog-post lastmod from `updated` (preferred) or `date` next to each slug. */
function blogDatesBySlug() {
  const src = ['src/data/blogPosts.ts', 'src/data/blogPostsQ4.ts', 'src/data/blogPostsRoundups.ts']
    .map((f) => fs.readFileSync(path.join(root, f), 'utf8'))
    .join('\n');
  const bySlug = {};
  // Match each post object roughly: slug + nearby date/updated fields
  const blocks = src.split(/\n  \{\n    id:\s*\d+/).slice(1);
  for (const block of blocks) {
    const slug = block.match(/\n    slug:\s*'([^']+)'/)?.[1];
    if (!slug) continue;
    const updated = block.match(/\n    updated:\s*'(\d{4}-\d{2}-\d{2})'/)?.[1];
    const date = block.match(/\n    date:\s*'(\d{4}-\d{2}-\d{2})'/)?.[1];
    bySlug[slug] = updated || date || null;
  }
  return bySlug;
}

const compareCompetitors = isoDateFromMtime('src/marketing/data/compareCompetitors.ts');
const compareFeatureMatrix = isoDateFromMtime('src/marketing/data/compareFeatureMatrix.ts');
const compareThreeWayPage = isoDateFromMtime('src/marketing/pages/CompareFourWayPage.tsx');
const blogPosts = maxIso(
  isoDateFromMtime('src/data/blogPosts.ts'),
  isoDateFromMtime('src/data/blogPostsQ4.ts'),
);
const features = isoDateFromMtime('src/marketing/data/features.ts');
// Fixed date (25 Dec 2026): this one file holds about 30 pages, so correcting one link moved
// the date of all of them. A page whose copy changes gets its own `updated` in productPages.ts;
// move this only when the shared copy of every feature page changes.
const productPages = '2026-12-23';
// Fixed date (2 Jan 2027): the live catalog gained a field no page shows, and syncing it here would
// have moved the date of /pricing. Move it when a price, limit or plan feature on a page changes.
const billingCatalog = '2026-12-20';
// The published Offers and the page that presents them change independently.
// lastmod is about the page a crawler fetches, so it follows the later of the two.
const pricingPage = maxIso(
  billingCatalog,
  isoDateFromMtime('src/marketing/pages/PricingPage.tsx'),
  isoDateFromMtime('src/marketing/styles/pricing.css'),
);

const compareTwoWay = maxIso(compareCompetitors, compareFeatureMatrix);
// Fixed date (27 Dec 2026): repointing one link on the page moved its date. Move it when the
// page's own copy or prices change.
const compareAlternatives = '2027-01-02';
const compareThreeWay = maxIso(compareThreeWayPage, compareFeatureMatrix);
const featurePages = maxIso(features, productPages);
const home = maxIso(
  isoDateFromMtime('src/marketing/data/home.ts'),
  isoDateFromMtime('src/pages/Home.tsx'),
);
const blogBySlug = blogDatesBySlug();
for (const [slug, d] of Object.entries(blogBySlug)) {
  if (!d) blogBySlug[slug] = blogPosts;
}

/**
 * Standalone pages, each tracking its own source.
 *
 * These used to fall through to `featurePages`, which is the mtime of
 * features.ts / productPages.ts. So editing a product page moved the lastmod
 * on /privacy and /terms, whose text had not changed at all. Repeatedly
 * moving lastmod without changing content teaches Google to ignore the field,
 * which costs us the only thing it is good for (audit TE-022).
 */
const legal = maxIso(
  isoDateFromMtime('src/pages/PrivacyPolicy.tsx'),
  isoDateFromMtime('src/marketing/pages/TermsPage.tsx'),
);
const customers = maxIso(
  isoDateFromMtime('src/marketing/pages/CustomersPage.tsx'),
  isoDateFromMtime('src/marketing/data/socialProof.json'),
  isoDateFromMtime('src/marketing/styles/customers.css'),
);
const contact = maxIso(
  isoDateFromMtime('src/pages/Contact.tsx'),
  isoDateFromMtime('src/marketing/styles/contact.css'),
);
/**
 * /partners fell through to `featurePages` too, so editing a product page moved
 * the partner page's lastmod and editing the partner page moved nothing. Same
 * bug as /privacy and /terms above (audit TE-022). The terms page is tracked
 * apart from the program page: they change for different reasons.
 */
const partners = maxIso(
  isoDateFromMtime('src/marketing/pages/PartnersPage.tsx'),
  isoDateFromMtime('src/marketing/components/partners/PartnerSections.tsx'),
  isoDateFromMtime('src/marketing/components/partners/PartnerDashboardPreview.tsx'),
  isoDateFromMtime('src/marketing/data/partners.ts'),
  isoDateFromMtime('src/marketing/data/decks.ts'),
  isoDateFromMtime('src/marketing/styles/partners.css'),
);
const partnersTerms = isoDateFromMtime('src/marketing/pages/PartnersTermsPage.tsx');
const about = isoDateFromMtime('src/pages/About.tsx');
/**
 * /pricing/meta-rates followed `featurePages` in the sitemap and `pricing` in its
 * schema, so neither moved when the page itself changed, and both moved when an
 * unrelated product or plan file did. It tracks its own page now (12 Dec 2026).
 */
const metaRates = maxIso(
  isoDateFromMtime('src/marketing/pages/MetaRatesPage.tsx'),
  isoDateFromMtime('src/marketing/styles/meta-rates.css'),
);
const integrations = isoDateFromMtime('src/marketing/pages/IntegrationsPage.tsx');

const payload = {
  compareTwoWay,
  compareAlternatives,
  compareThreeWay,
  blogPosts,
  featurePages,
  pricing: pricingPage,
  metaRates,
  home,
  legal,
  customers,
  contact,
  about,
  integrations,
  partners,
  partnersTerms,
  blogBySlug,
};

const source = `/**
 * AUTO-GENERATED by scripts/generate-content-dates.mjs — do not edit by hand.
 * Regenerated on each build from content file mtimes + blog updated/date.
 */
export const CONTENT_DATES = {
  /** Last edit of compare competitor data (+ feature matrix). */
  compareTwoWay: '${compareTwoWay}',
  /** Last edit of 3-way compare page (+ feature matrix). */
  compareThreeWay: '${compareThreeWay}',
  /** Last edit of blogPosts.ts (used as Article dateModified fallback). */
  blogPosts: '${blogPosts}',
  /** Last edit of feature / product page content. */
  featurePages: '${featurePages}',
  /** Last edit of published plan catalog (pricing Offers). */
  pricing: '${pricingPage}',
  /** Last edit of the /pricing/meta-rates page. */
  metaRates: '${metaRates}',
} as const;

export const BLOG_DATES_BY_SLUG = ${JSON.stringify(blogBySlug, null, 2)} as const;

export type ContentDateKey = keyof typeof CONTENT_DATES;
`;

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, source, 'utf8');
fs.writeFileSync(outJson, JSON.stringify(payload, null, 2) + '\n', 'utf8');
console.log(`✅ Wrote ${outFile}`);
console.log(`✅ Wrote ${outJson} (${Object.keys(blogBySlug).length} blog lastmods)`);
console.log(
  `   compareTwoWay=${compareTwoWay}  compareThreeWay=${compareThreeWay}  blogPosts=${blogPosts}  featurePages=${featurePages}  pricing=${pricingPage}`,
);
