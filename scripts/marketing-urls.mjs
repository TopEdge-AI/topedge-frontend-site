/**
 * Single source of marketing URLs for prerender + sitemap generation.
 * Keep in sync with App.tsx routes, MARKETING_FEATURES, and blogPosts.
 *
 * Rules:
 * - Only canonical, indexable URLs (no aliases that 301 elsewhere).
 * - Paths have no trailing slash (except `/`).
 * - Do NOT include `/features/shopify` — it redirects to `/integrations`.
 *
 * Documentation URLs are the exception: they are read from the docs content
 * itself (src/marketing/docs/content/docs.json), so adding an article there is
 * all it takes for it to be prerendered, sitemapped and listed in llms.txt.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DOCS_JSON = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../src/marketing/docs/content/docs.json',
);

/** The docs content (groups + articles), parsed once. */
export function loadDocsContent() {
  return JSON.parse(fs.readFileSync(DOCS_JSON, 'utf8'));
}

/** `/docs` for the home article, `/docs/<slug>` otherwise (mirrors docPathFor in registry.ts). */
export function docPathFor(slug) {
  return slug ? `/docs/${slug}` : '/docs';
}

/** Every doc URL, in sidebar reading order. */
export const DOC_PATHS = (() => {
  const { groups, articles } = loadDocsContent();
  const known = new Set(articles.map((a) => a.slug));
  const ordered = groups.flatMap((g) => g.slugs).filter((s) => known.has(s));
  const rest = articles.map((a) => a.slug).filter((s) => !ordered.includes(s));
  return [...new Set([...ordered, ...rest])].map(docPathFor);
})();
/** Live feature detail pages (must match MARKETING_FEATURES slugs). */
export const FEATURE_SLUGS = [
  'journeys',
  'flow-builder',
  'ai-brain',
  'campaigns',
  'analytics',
  'meta-manager',
  'audience-crm',
  'chat-rules',
  'warranty',
  'opt-in-tools',
  'profit-loss',
  'intent-detection',
  // Dedicated page (src/marketing/pages/CodConfirmationPage.tsx), not in MARKETING_FEATURES.
  'cod-confirmation',
];

export const COMPARE_SLUGS = [
  'wati',
  'aisensy',
  'interakt',
  'bitespeed',
  'zoko',
  'getgabs',
  'kanal',
  'dondy',
  'updatrr',
  'gupshup',
  'shopify-messaging',
  'alternatives',
];

/**
 * Multi-vendor boards. These are explicit routes, not /compare/:competitor, so
 * they live here rather than in COMPARE_SLUGS.
 */
export const COMPARE_MULTIWAY_SLUGS = [
  'topedge-vs-wati-vs-aisensy',
  'topedge-vs-wati-vs-interakt-vs-aisensy',
];

/**
 * React topic pages. Empty since 27 Nov 2026: /shopify-whatsapp-integration moved to
 * the static landing page design (STATIC_LANDING_PATHS below), same URL.
 */
export const TOPIC_SLUGS = [];

/**
 * Static landing pages built by scripts/generate-landing-pages.mjs into
 * public/<path>/index.html. Indexable and in the sitemap, never prerendered
 * (prerendering would write a second copy beside the static file).
 */
export const STATIC_LANDING_PATHS = ['/whatsapp-app-for-shopify', '/whatsapp-abandoned-cart-recovery-app', '/shopify-whatsapp-order-notifications', '/rto-reduction-shopify', '/shopify-whatsapp-integration'];

export const BLOG_SLUGS = [
  'ecommerce-funnel-drop-off-benchmarks-visitor-identity-resolution',
  'whatsapp-abandoned-cart-recovery-shopify',
  'best-shopify-app-for-abandoned-cart-recovery-india',
  'whatsapp-automation-for-shopify',
  'best-whatsapp-apps-for-shopify',
  'ecommerce-automation-whatsapp-vs-email-india',
  'meta-whatsapp-cloud-api-shopify-templates',
  'whatsapp-shared-inbox-shopify-order-context',
  'shopify-automation-checklist-whatsapp-cart-recovery',
  'best-whatsapp-automation-tools-shopify-india',
  'how-to-reduce-rto-with-whatsapp-cod-confirmation',
  'what-is-ecommerce-automation-shopify-whatsapp',
  'ai-whatsapp-chatbot-for-shopify-india',
  'zoko-alternative-shopify-india',
  'getgabs-alternative-shopify-whatsapp',
  'kanal-whatsapp-alternative-shopify',
  'how-to-choose-whatsapp-app-shopify-app-store',
  'whatsapp-business-api-pricing-india',
  'dondy-alternative-shopify-india',
  'organic-vs-paid-ecommerce-marketing-2026',
  'cod-rto-benchmark-india-2026',
  'profitable-ecommerce-business-india',
  'how-to-automate-ecommerce-store-india',
  'organic-ecommerce-leads-short-form-video',
  'trending-products-to-sell-online-india-2026',
  'wati-alternative-shopify-india',
  'aisensy-alternative-shopify-india',
  'interakt-alternative-shopify-india',
  'interakt-pricing-india',
  'wati-pricing-india',
  'aisensy-pricing-india',
  'gokwik-pricing-india',
  'gallabox-pricing-india',
  'bitespeed-pricing-india',
  'how-to-stop-fake-cod-orders-shopify',
  'shiprocket-engage-alternative',
  'whatsapp-business-app-vs-api-shopify',
  'best-cod-app-for-shopify-india',
  'best-shopify-order-tracking-app',
  'how-to-increase-repeat-customers-shopify',
  'best-shopify-marketing-apps',
  'facebook-ads-cost-india-by-category',
  'bitespeed-alternative-shopify-india',
  'whatsapp-template-rejected-meta-shopify-fix',
  'whatsapp-opt-in-shopify-india',
  'updatrr-alternative-shopify-india',
  'cod-to-prepaid-whatsapp-shopify-india',
  'best-shopify-upsell-apps',
  'shopify-seo-experts',
  'rto-meaning-ecommerce',
  'add-whatsapp-chat-button-shopify',
  'best-shipping-aggregators-logistics-tools-india',
  'best-shopify-development-companies-india',
];

/**
 * Partner program (src/marketing/pages/PartnersPage.tsx and PartnersTermsPage.tsx).
 * /partners is indexable. /partners/terms is a draft for the lawyer: prerendered
 * (so it serves a 200 as a flat partners/terms.html) but noindex, and kept out of
 * the sitemap and llms by NOINDEX_PRERENDER_PATHS until it is approved.
 */
export const PARTNER_PATHS = ['/partners', '/partners/terms'];

/** Prerendered pages that carry noindex: never in sitemap.xml or llms.txt. */
export const NOINDEX_PRERENDER_PATHS = ['/partners/terms'];

/** Soft-404 shell — prerendered to dist/404.html (Netlify 404 document). Not in sitemap. */
export const NOT_FOUND_PRERENDER_PATH = '/404';

/** Static marketing paths (no trailing slash except root as '/') */
/**
 * Blog archive URLs. Category groups must stay in sync with
 * src/marketing/data/blogCategories.ts, and the page count with
 * BLOG_PAGE_SIZE there (12) against BLOG_SLUGS.length.
 *
 * These are real indexable archives, each self-canonical: they give the deeper
 * posts a second route in from the index instead of only a dated list.
 */
export const BLOG_CATEGORY_SLUGS = [
  'comparisons',
  'automation',
  'cod-rto',
  'meta-templates',
  'ai-and-inbox',
  'growth',
];

export const BLOG_PAGE_SIZE = 12;

/** Page 1 lives at /blog, so this is pages 2..N. */
export function blogPageNumbers() {
  const total = Math.max(1, Math.ceil(BLOG_SLUGS.length / BLOG_PAGE_SIZE));
  return Array.from({ length: total - 1 }, (_, i) => i + 2);
}

/**
 * Festive template pages (src/marketing/data/festivalTemplates.ts).
 *
 * Calendar order, matching FESTIVALS in that file. `check:festivals` fails the
 * build when the two lists disagree, because a slug that exists here and not
 * there sitemaps a 404, and one that exists there and not here ships a page
 * Googlebot is never told about.
 */
export const FESTIVAL_SLUGS = [
  // January
  'new-year',
  'makar-sankranti-pongal',
  'vasant-panchami',
  // February to April
  'maha-shivaratri',
  'holi',
  'ugadi-gudi-padwa',
  'eid-ul-fitr',
  'rama-navami',
  'good-friday',
  'easter',
  'akshaya-tritiya',
  // May to August
  'eid-ul-adha',
  'onam',
  'milad-un-nabi',
  'raksha-bandhan',
  // September to November
  'krishna-janmashtami',
  'ganesh-chaturthi',
  'navratri-durga-puja',
  'dussehra',
  'karwa-chauth',
  'dhanteras',
  'diwali',
  'bhai-dooj',
  'chhath-puja',
  // December
  'christmas',
];

/** Worked journey examples (src/marketing/data/journeyExamples.ts). */
export const JOURNEY_EXAMPLE_SLUGS = [
  'abandoned-cart-recovery',
  'cod-confirmation',
  'cod-to-prepaid',
  'order-status-updates',
];

export function getMarketingPrerenderPaths() {
  // privacy/terms are static HTML in public/ (Meta crawler-safe) — do not overwrite via prerender
  return [
    '/',
    '/pricing',
    '/pricing/meta-rates',
    '/features',
    '/services',
    '/integrations',
    '/customers',
    '/watch/topedge-ai-demo',
    '/compare',
    ...COMPARE_MULTIWAY_SLUGS.map((s) => `/compare/${s}`),
    '/about',
    '/contact',
    '/blog',
    ...blogPageNumbers().map((n) => `/blog/page/${n}`),
    ...BLOG_CATEGORY_SLUGS.map((s) => `/blog/category/${s}`),
    ...FEATURE_SLUGS.map((s) => `/features/${s}`),
    ...COMPARE_SLUGS.map((s) => `/compare/${s}`),
    ...TOPIC_SLUGS.map((s) => `/${s}`),
    '/tools',
    '/tools/best-whatsapp-tool-for-shopify',
    '/tools/rto-cost-calculator',
    '/tools/cart-recovery-calculator',
    '/tools/whatsapp-link-generator',
    '/whatsapp-templates',
    '/whatsapp-festival-templates',
    ...FESTIVAL_SLUGS.map((s) => `/whatsapp-festival-templates/${s}`),
    '/whatsapp-journey-examples',
    ...JOURNEY_EXAMPLE_SLUGS.map((s) => `/whatsapp-journey-examples/${s}`),
    ...BLOG_SLUGS.map((s) => `/blog/${s}`),
    ...DOC_PATHS,
    ...PARTNER_PATHS,
    NOT_FOUND_PRERENDER_PATH,
  ];
}

/** Indexable URLs for sitemap.xml (includes static legal pages; excludes soft-404 shell). */
export function getSitemapPaths() {
  return [
    ...getMarketingPrerenderPaths().filter(
      (p) => p !== NOT_FOUND_PRERENDER_PATH && !NOINDEX_PRERENDER_PATHS.includes(p),
    ),
    ...STATIC_LANDING_PATHS,
    '/privacy',
    '/terms',
  ];
}
