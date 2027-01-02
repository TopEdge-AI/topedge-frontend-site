/**
 * Build the static Google Ads landing pages in public/lp/<slug>/index.html.
 *
 * Why static HTML: the React app currently replaces prerendered HTML with a loader, so
 * mobile LCP on React routes is 4-7s. Ad pages must paint immediately, so they ship as
 * plain HTML with inline CSS and one inline script, no React, no external requests.
 *
 * Why generated: plan prices and the COD-to-prepaid gating come from FALLBACK_CATALOG
 * (the same source the pricing page seeds from, checked against the live API by
 * check-catalog-drift.mjs), so a landing page cannot drift from /pricing.
 *
 * Theme: scripts/lp/base.css mirrors the --mkt-* tokens in src/marketing/styles/marketing.css
 * and the .mkt-pf hero/step/card patterns, with the same system font stack (no webfont download).
 *
 * Since 20 Nov 2026 the pages are search landing pages as well as ad pages: each
 * PAGES entry with `index: true` is written to public/<out>/index.html with a
 * canonical, schema and an exact-keyword H1, and is listed in STATIC_LANDING_PATHS
 * (scripts/marketing-urls.mjs) for the sitemap. The platform panels play the home
 * page's product films instead of drawn illustrations (owner, 20 Nov 2026).
 *
 * Usage: node scripts/generate-landing-pages.mjs
 */
import { build as esbuild } from 'esbuild';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadBillingCatalog, resolveViteEnv } from './load-billing-catalog.mjs';
import { injectTracking, trackingLoaderJs, trackingSnippet } from './lib/tracking-snippet.mjs';
import { mediaUrl, MEDIA_ORIGIN } from './lib/media-cdn.mjs';
// Landing pages run close to their byte budget: a CDN film URL is written as "~/path"
// and page.js expands "~" from <body data-cdn>, so the host appears once per page.
const cdnShort = (src) => { const u = mediaUrl(src); return MEDIA_ORIGIN && u.startsWith(MEDIA_ORIGIN) ? '~' + u.slice(MEDIA_ORIGIN.length) : u; };

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

/** Third-party proof, shared with the React site. See the file's own _comment. */
const SOCIAL_PROOF = JSON.parse(
  fs.readFileSync(path.join(root, 'src/marketing/data/socialProof.json'), 'utf8'),
);
const lpDir = path.join(__dirname, 'lp');
/**
 * Byte budget for the whole page, inline CSS and inline JS included.
 *
 * It was 60 KB when the page argued one feature. It is 88 KB now, and the extra
 * buys the entire illustration layer: every panel on this page is markup and CSS
 * rather than a screenshot, including the layered compositions inside the five
 * platform panels. The four dashboard screenshots this replaced were 83 KB of
 * webp on their own, and they went soft on a retina screen and stale whenever a
 * button moved; the drawings do neither, and they compress. 88 KB of HTML is
 * about 12 KB over the wire after Brotli, and the page still makes no external
 * request before first paint.
 *
 * This is not a licence to grow. If an edit needs more than this, cut something.
 */
// Raised from 88 KB on 13 Oct 2026, when the hero took on the value ticker and
// the three anchors and the comparison copy roughly doubled. A budget that
// moves whenever it binds is not a budget, so: it moves when the page is asked
// to carry more, never to make room for slack. The last three times it bound,
// what paid for the content was finding waste (five star svgs collapsed into
// one, markup indentation stripped from the output), and that is still the
// first thing to try.
// 9 Dec 2026: raised 1 KB because the owner asked the ribbon to carry six more brands
// (fourteen logos). The waste went first: the ribbon dropped from three copies to two and
// the named copy lost decoding="async" (about 1.1 KB), which still left it ~130 bytes over.
const MAX_BYTES = 101 * 1024;

// 6 December 2026. A Netlify build failed this check at 102,429 bytes on a page
// that measured 102,210 on a laptop. Nothing was wrong with either number: the
// page embeds env Vite resolves (VITE_DASH_URL, VITE_GOOGLE_ADS_ID,
// VITE_GOOGLE_ADS_LP_CTA_LABEL, VITE_META_PIXEL_ID and friends), and a laptop's
// .env carries almost none of them. So a local run is systematically SMALLER
// than the deploy, and shaving to MAX_BYTES locally ships a page that is over.
//
// ENV_ALLOWANCE is the gap, measured from that failure (219 bytes) and rounded
// up to a round kilobyte. Local runs fail at MAX_BYTES - ENV_ALLOWANCE so the
// build breaks on the machine that can fix it. Netlify itself has the real env,
// so there the allowance is nil and the full budget applies.
//
// If you add an env-driven string to this page, re-measure the gap; do not
// raise the allowance to make room for content. Content still has to find its
// own waste, as the note above says.
const ON_NETLIFY = Boolean(process.env.NETLIFY);
const ENV_ALLOWANCE = ON_NETLIFY ? 0 : 1024;
const BUDGET = MAX_BYTES - ENV_ALLOWANCE;

const { FALLBACK_CATALOG, TRIAL, planBlurb, planFeatureKicker, dispatchLabel, planPricing, DASH_SIGNUP } =
  await loadBillingCatalog();
const plans = FALLBACK_CATALOG.plans;
/**
 * The no-JS fallback href for a trial CTA.
 *
 * attribution.js overwrites every one of these the moment it runs, adding the click
 * ids and the chosen plan/cycle. This value is what a visitor with JavaScript off
 * clicks, so it points at the same destination rather than the www /signup route —
 * there is no reason to make anyone pay for a 758 KB redirect page.
 */
const SIGNUP_FALLBACK = (slug) => `${DASH_SIGNUP}?lp=${slug}&from=www`;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');


// Single source for company facts: read the string constants from companyIdentity.ts so this
// page cannot drift from the site. Fails the build if one is missing.
const identitySrc = fs.readFileSync(path.join(root, 'src/marketing/legal/companyIdentity.ts'), 'utf8');
function identity(name) {
  const m = identitySrc.match(new RegExp(`export const ${name} =\\s*'([^']+)'`));
  if (!m) throw new Error(`companyIdentity.ts: ${name} not found`);
  return m[1];
}
/** Same source, for the constants declared as an array or an object literal. */
function identityList(name) {
  const m = identitySrc.match(new RegExp(`export const ${name} = \\[([\\s\\S]*?)\\]`));
  if (!m) throw new Error(`companyIdentity.ts: ${name} not found`);
  return [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]);
}
function identityMap(name) {
  const m = identitySrc.match(new RegExp(`export const ${name} = \\{([\\s\\S]*?)\\}`));
  if (!m) throw new Error(`companyIdentity.ts: ${name} not found`);
  return Object.fromEntries([...m[1].matchAll(/(\w+):\s*'([^']+)'/g)].map((x) => [x[1], x[2]]));
}

const SHOPIFY_URL = identity('COMPANY_SHOPIFY_APP_URL');
const LEGAL_NAME = identity('COMPANY_LEGAL_NAME');
const COMPANY_EMAIL = identity('COMPANY_EMAIL');
const COMPANY_PHONE = identity('COMPANY_PHONE');
const COMPANY_PHONE_E164 = identity('COMPANY_PHONE_E164');
// COMPANY_WHATSAPP_URL is built from a template literal in the source, so it is rebuilt
// the same way here rather than read as a string. Throws if that shape ever changes.
const WHATSAPP_MSG = (identitySrc.match(/COMPANY_WHATSAPP_URL =[\s\S]{0,120}?encodeURIComponent\(\s*'([^']+)'/) || [])[1];
if (!WHATSAPP_MSG) throw new Error('companyIdentity.ts: COMPANY_WHATSAPP_URL message not found');
const WHATSAPP_URL = `https://api.whatsapp.com/send?phone=${COMPANY_PHONE_E164}&text=${encodeURIComponent(WHATSAPP_MSG)}`;

// The FAQ is gone. Six accordions at the bottom of an ad page answer objections to
// nobody: the visitor who still has a question wants a person, and this audience already
// lives on WhatsApp. The thread opens prefilled so the merchant does not have to explain
// where they came from, and so the reply can pick up the context.
const HELP_MSG =
  'Hi TopEdge AI, I have a question about WhatsApp COD confirmation for my Shopify store.';
const HELP_WHATSAPP_URL = `https://api.whatsapp.com/send?phone=${COMPANY_PHONE_E164}&text=${encodeURIComponent(HELP_MSG)}`;
const ADDRESS_LINES = identityList('COMPANY_ADDRESS_LINES');
const SOCIAL = identityMap('COMPANY_SOCIAL');

// The trial is orders AND sends; the old line named the orders only, so the
// landing pages described a smaller trial than /pricing and llms.txt do
// (content audit, 24 Nov 2026).
const TRIAL_SHORT = `${TRIAL.days}-day free trial on every plan: ${TRIAL.orders} orders and ${TRIAL.sends} sends, no credit card.`;

// ---- data for the redesigned page ----

/**
 * Hero headline per ad group. utm_content that starts with a key selects that
 * variant. The page is bought on platform terms as well as COD terms now, so
 * the default sells the subscription and the narrower ad groups keep their own
 * promise. Each headline is a lead plus a marked phrase, because the site
 * highlights the payload of a title rather than colouring the whole line.
 *
 * This is the whole reason there is one ad page and not five. An ad must land on
 * a page that repeats the promise the ad made, or the click is wasted — but at
 * this budget five separate pages would split a few hundred clicks a month into
 * samples too small to read, and each would rot separately. Swapping the hero per
 * ad group buys the message match at the point the visitor actually looks, and
 * every variant inherits the same proof, pricing and speed budget below the fold.
 *
 * A variant is added only when the ad group's promise genuinely differs. Adding
 * one costs a line here; adding a page costs a build.
 */
const HERO_VARIANTS = {
  platform: {
    lead: 'WhatsApp App for Shopify ',
    mark: 'TopEdge AI',
    sub: 'A WhatsApp app for Shopify that recovers abandoned carts, confirms COD orders and sends order updates. Built for Indian Shopify D2C brands, with 20 more features in one suite.',
  },
  cod: {
    lead: 'Confirm COD orders before you ',
    mark: 'ship them',
    sub: 'The buyer taps Confirm or Cancel in seconds, and the rest of the platform comes with it. Built for Indian Shopify D2C brands.',
  },
  cart: {
    lead: 'Win back the carts that ',
    mark: 'walked out',
    sub: 'A reminder on WhatsApp while the cart is still warm, plus the rest of the platform. Built for Indian Shopify D2C brands.',
  },
  // AG2/AG3. Problem-aware traffic: the searcher has already named the loss, so
  // the hero names it back rather than selling a feature.
  rto: {
    lead: 'Every returned COD parcel is paid for ',
    mark: 'twice',
    sub: 'Confirm on WhatsApp before dispatch, and move the buyers who say yes onto prepaid. Built for Indian Shopify D2C brands.',
  },
  // C3. Competitor-alternative searchers arrive mid-comparison and want the price
  // they could not find on the page they came from.
  switch: {
    lead: 'The whole platform, priced ',
    mark: 'in the open',
    sub: 'Every plan lists its price, Meta fees pass through at cost, and you can start without booking a demo. Built for Indian Shopify D2C brands.',
  },
};

/**
 * Verbatim Trustpilot reviews, retrieved 2 Jan 2027. Do not edit the text: they
 * are published under these authors' names, so a tidy-up is a misquote of a
 * real person. check-landing-pages.mjs holds its own second copy and fails the
 * build if the two diverge.
 */
const QUOTES = SOCIAL_PROOF.trustpilot.quotes;

/**
 * One glyph per comparison row, redrawn 13 Oct 2026. The old set was drawn by
 * hand and it showed at 20px: the dollar was an open S that did not close on
 * its stem, and the refresh arrows were two bare right angles floating off the
 * ends of the curves, which read as a squiggle rather than a loop. These are
 * the Lucide shapes at Lucide's own proportions, two or three paths each, all
 * on the same 24px grid and the same stroke.
 */
const ICONS = {
  // percent, not a currency sign: the row is about a markup, and the markup is
  // the number a reader is checking for.
  percent: '<line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
  // the same workflow glyph the setup step uses, because it is the same idea
  flow: '<rect x="3" y="3" width="8" height="8" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect x="13" y="13" width="8" height="8" rx="2"/>',
  identity: '<circle cx="10" cy="8" r="4.5"/><path d="M2.5 20.5a8 8 0 0 1 12.2-5.2"/><path d="m16 19 2 2 4-4"/>',
  // a return arrow: RTO is the parcel coming back, and recovery is stopping it
  ret: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
};

/**
 * The block under the hero, keyed on the same variant string.
 *
 * Every figure here is sourced and the source is printed next to it. Two come
 * from research already cited in our own blog: Baymard's cart-abandonment
 * average, and the Unicommerce/Shipway RTO read across 410M+ shipments. The
 * RTO one is the strongest number on the page because it is the mechanism this
 * product sells: the brands at 21% are the ones verifying orders.
 *
 * The courier arithmetic is labelled illustrative because it is: those are
 * round numbers to show the shape of the loss, not anyone's real rate card.
 */
const PROOF_VARIANTS = {
  platform: {
    h: '100% asset ownership. 0% WhatsApp API markup.',
    // No percentage here: the old "hidden 20% to 30%" had no source, and our own
    // dated vendor reads range from 0% upward (content audit, 24 Nov 2026).
    p: 'Stop paying a markup on every customer message. TopEdge AI connects straight to your own Meta Business account, so you pay Meta directly at cost. Your phone numbers, subscriber database, templates and green tick verification stay under your brand\u2019s control. We charge for the software suite only.',
    stat: '0%',
    // The mark earns its place on this one: the figure is about who bills you,
    // and Meta's own symbol says that faster than the label under it.
    statMark: '/brand/meta-mark.webp',
    statLabel: 'added to what Meta charges you',
    src: 'Meta bills your Business account at its own per-message rates. We charge for the software only.',
  },
  cod: {
    // Wording follows the registered source (src/data/sources.ts, unicommerceRto)
    // exactly: one report, March 2026, three practices together. The old line
    // credited "Unicommerce/Shipway, February" and a headline that put the whole
    // drop down to verification alone (content and GEO audits, 24 Nov 2026).
    h: 'Brands that verify before dispatch saw RTO fall from 39% to 21%',
    p: 'Pre-dispatch verification was one of three habits those brands shared, and it is one WhatsApp message before dispatch. Ask first and the parcels that leave your warehouse are the ones somebody still wants.',
    stat: '21% vs 39%',
    statLabel: 'RTO by March 2026 at brands that verify, route and reward prepaid, against the festive peak',
    src: 'Unicommerce\u2019s India D2C Report 2026, 410M+ shipments across 6,000+ brands: 39.2% at the November 2025 festive peak, 21.0% by March 2026 among brands running prepaid incentives, pincode-level courier routing and pre-dispatch address verification.',
  },
  rto: {
    h: 'Every refused parcel bills you twice',
    p: 'Freight out, freight back, and the handling in between, on an order that was never going to be paid for. The only cheap refusal is the one that never ships.',
    stat: '\u20b980 + \u20b980 + \u20b920',
    statLabel: 'out, back and handling: \u20b9180 gone per refused parcel',
    src: 'Illustrative courier rates, not a quoted tariff. At 50 refusals a month that is \u20b99,000 to ship what nobody wanted.',
  },
  cart: {
    h: 'Seven in ten carts are abandoned',
    p: 'Email gets opened tomorrow, if at all. A WhatsApp reminder while the cart is still warm reaches the buyer in the thread they already have open.',
    stat: '70.22%',
    statLabel: 'average online cart abandonment',
    src: 'Baymard Institute, average across 50 published studies, baymard.com/blog/cart-abandonment-rate, updated September 2025.',
  },
  switch: {
    h: 'You are paying a markup on messages Meta already bills you for',
    p: 'Most tools add a per-message fee on top of Meta\u2019s, then meter your automation runs and ration them as you grow. We do neither.',
    stat: '0%',
    statLabel: 'markup on Meta\u2019s message fees, on every plan',
    src: 'Flow automations run unlimited times on every plan. Plans are sized by orders and sends, never by automation runs.',
  },
};

/**
 * The four claims this audience checks before paying, as a comparison rather
 * than prose. The old version set each one as a struck-through line, a heading
 * and a paragraph, which made the reader assemble the contrast themselves; at
 * a glance it read as four more paragraphs. A two-column table does the work
 * for them: topic on the left, what they are used to in the middle, what
 * happens here on the right, in a column that is tinted so the eye lands on it.
 *
 * Nobody is named. "A typical WhatsApp tool" is the comparison, which is both
 * the honest framing (these are common practices, not one company's) and the
 * only one this page's contract allows.
 */
const SWITCH = [
  {
    icon: 'percent',
    topic: 'WhatsApp API pricing',
    them: 'A per-message fee added on top of the official Meta message rate',
    us: '0% Meta API markup. Meta bills you directly, and the number and templates stay yours.',
  },
  {
    icon: 'flow',
    topic: 'Flow automation',
    them: 'Metered flow runs, charged for again once you pass the allowance',
    us: 'Unlimited journey runs, cart recovery triggers and workflows, on every plan.',
  },
  {
    icon: 'identity',
    topic: 'Unified identity',
    them: 'A duplicate record every time a buyer checks out with a different number or email',
    us: 'One customer profile holding primary and alternate numbers and emails, stitched live across browsing sessions and past Shopify orders.',
  },
  {
    icon: 'ret',
    topic: 'RTO recovery',
    them: 'A delayed text notification that tells the buyer nothing is changing',
    us: 'Confirm COD orders on WhatsApp, run a COD to prepaid conversion journey, and more.',
  },
];

/**
 * The three states a visitor arrives in off a search ad: carrying a problem,
 * curious what the product is, or ready to start. One hero cannot speak to all
 * three, so the page forks here and each fork goes somewhere real. The artwork
 * under each card is markup and CSS, not a screenshot, so it stays sharp at any
 * width and costs nothing to download.
 */
const PATHS = [
  {
    h: 'COD and RTO are eating the margin',
    p: 'Parcels go out, come back, and the courier bills you both ways.',
    cta: 'See what it costs you',
    href: '#compare',
    solid: false,
    art: `<div class="art" aria-hidden="true">
          <span class="orb orb--warn"></span>
          <span class="ch">Orders nobody wanted<i>&times;</i></span>
          <span class="ch">Refused at the door<i>&times;</i></span>
          <span class="ch">Return freight<i>&times;</i></span>
          <span class="ch">Stock stuck in transit<i>&times;</i></span>
        </div>`,
  },
  {
    h: 'Must-use D2C suite',
    p: 'Journeys, campaigns, a shared inbox and a flow builder, on every plan.',
    cta: 'Explore the platform',
    href: '#platform',
    solid: false,
    art: `<div class="art art-rows" aria-hidden="true">
          <span class="orb orb--c"></span>
          <div class="rw"><b>&#10003;</b><span>COD order confirmation</span><em class="sw-on"></em></div>
          <div class="rw"><b>&#10003;</b><span>Abandoned cart recovery</span><em class="sw-on"></em></div>
          <div class="rw"><b>&#10003;</b><span>COD to prepaid nudge</span><em class="sw-on"></em></div>
          <div class="rw rw--off"><b>+</b><span>Campaign broadcast</span><em></em></div>
        </div>`,
  },
  {
    h: 'I am ready to start today',
    p: 'Install from the Shopify App Store and switch on your first journey today.',
    cta: 'Start free trial',
    href: null,
    solid: true,
    art: `<div class="art art-chat" role="img" aria-label="Example WhatsApp message to a buyer: Hi Priya, your order #1042 is Cash on Delivery for ₹1,499. Confirm it and we ship today. Two buttons follow, Confirm order and Cancel order, then a confirmation that the order ships today.">
          <span class="orb orb--wa"></span>
          <p class="chead"><i class="wa-dot"></i>Your store</p>
          <p class="cb">Hi Priya, your order #1042 is Cash on Delivery for ₹1,499. Confirm it and we ship today.</p>
          <div class="cq"><span class="is-on">Confirm order</span><span>Cancel order</span></div>
          <p class="ok">&#10003; Confirmed &middot; shipping today</p>
        </div>`,
  },
];

/**
 * The five jobs the subscription does, which is what the ad is now bought for.
 * The old page argued one feature and then had to admit at the bottom that the
 * product was bigger; this says it once, at the size the claim deserves. Every
 * illustration is drawn in CSS: no screenshot to re-cut when a button moves.
 * The sample values inside them are labelled illustrative under the grid.
 */
const WA_GLYPH =
  '<svg viewBox="0 0 24 24" width="22" height="22" fill="#fff" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.1-.2 0-.4.1-.5l.4-.5c.1-.2.2-.3.3-.5v-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.8.8-1 1.9-.7 3a7.6 7.6 0 0 0 1.6 2.8 9.2 9.2 0 0 0 4.4 3.1c1.4.4 2.2.3 2.9.2.6-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.4-.3z"/></svg>';

/**
 * The platform panels, each playing the product film for that feature.
 *
 * Until 20 Nov 2026 every panel was a drawing in markup and CSS. The owner asked
 * for the real product instead: these are the same films the home page plays
 * (video/src/comps/launch*.tsx, rendered to public/marketing/feature-clips/home),
 * so the page shows what the dashboard actually does and stays in step with the
 * home page. Each clip weighs nothing until it scrolls near the viewport
 * (page.js attaches one source, the phone cut on small screens) and pauses off
 * screen.
 */
const BENTO = [
  {
    w: true,
    h: 'Win back the carts that leave',
    p: 'A reminder on WhatsApp while the cart is still warm, then two more if they need it. Shopify tells us the cart; the buyer replies in the thread they already use.',
    film: 'cart',
    label: 'A shopper leaves a Shopify checkout, gets a WhatsApp reminder with the cart, and completes the order',
  },
  {
    w: true,
    h: 'Confirm COD before you ship',
    p: 'One message the moment the order lands. The buyer confirms, cancels, or pays online instead, and you decide what each answer does to the order in Shopify.',
    film: 'cod',
    label: 'A cash on delivery order is confirmed on WhatsApp before dispatch, and the order is tagged in Shopify',
  },
  {
    w: false,
    h: 'Broadcast to the right people',
    p: 'Segment by what they bought, when they last ordered, or where they dropped off.',
    film: 'campaigns',
    label: 'A WhatsApp campaign is sent to a segment built from Shopify order history',
  },
  {
    w: false,
    h: 'See every step before the sale',
    p: 'The pages they opened, the product they lingered on, and where they dropped off, tied to the same WhatsApp thread.',
    film: 'pixel',
    label: 'Store visits, products viewed and checkout drop-off appear on the shopper profile',
  },
  {
    w: false,
    h: 'Flows you build by dragging',
    p: 'No developer, no theme edits, no checkout scripts. Branch on what the buyer did.',
    film: 'flow',
    label: 'A WhatsApp journey is built by dragging steps onto a canvas',
  },
];


/**
 * Posts to send the visitor who is not buying today. Slugs only: the title, the
 * category, the read time and the image are read out of the real post data at
 * build time, so a renamed post fails the build instead of shipping a dead card.
 * None of these name a competitor, which this page may not do.
 */
const POST_SLUGS = [
  'how-to-reduce-rto-with-whatsapp-cod-confirmation',
  'whatsapp-abandoned-cart-recovery-shopify',
  'whatsapp-business-api-pricing-india',
];

/**
 * The value stack beside the price. It deliberately does not repeat the six
 * panels in the platform section: a visitor who has scrolled this far has read
 * those, and seeing them again as a tick list is the thing that makes a page
 * feel padded. These are the parts that never got a panel.
 */
/**
 * Grouped exactly as the pricing page groups it, and read from the catalog's
 * universalFeatures rather than retyped here: this list said six things while
 * the heading two inches above it said thirty, which is the page arguing with
 * itself in front of someone deciding whether to pay.
 *
 * The labels are the catalog's own, shortened only where the catalog is
 * verbose about a thing it names plainly elsewhere.
 */
const INCLUDED_GROUPS = [
  { title: 'Messaging', match: ['live chat', 'customer crm', 'flow builder', 'segments', 'broadcast campaigns', 'opt-in tools', 'intent detection', 'byok ai'] },
  { title: 'Commerce', match: ['order management', 'p&l analytics', 'discount codes', 'abandoned cart', 'website pixel', 'stock tracking', 'warranty assignment'] },
  { title: 'WhatsApp', match: ['meta templates', 'whatsapp qr', 'gst invoices'] },
];

// Keyed on the normalised label, and the same renames the pricing page makes
// in its own displayLabel, so a reader who checks both pages sees one product.
const INCLUDED_LABELS = {
  'abandoned cart 3-message': 'Cart recovery',
  'customer crm': 'Audience CRM',
  'broadcast campaigns': 'Campaigns',
  'order management': 'Orders',
  'warranty assignment': 'Warranty',
  'p&l analytics': 'P&L analytics',
  'discount codes': 'Discount codes',
  'intent detection': 'Intent detection',
};

// Marks that already sit in the site footer. An ad visitor has never heard of us.
const BADGES = [
  { src: '/badges/shopify-app-store.webp?v=5', alt: 'Available on the Shopify App Store' },
  { src: '/badges/meta-business-partner.webp?v=5', alt: 'Meta Business Partner' },
  { src: '/badges/whatsapp-cloud-api.webp?v=6', alt: 'Built on the official WhatsApp Cloud API' },
];

/**
 * The five customers this page may name, as companies. The older files are
 * white-on-transparent and the newer ones black-on-transparent; base.css runs
 * every mark through brightness(0) for the light band either way, and nothing
 * recolours them into our own violet.
 */
const TRUST_LOGOS = [
  { src: '/trust/delitech-white.png', alt: 'Delitech' },
  { src: '/trust/apex-white.png', alt: 'Apex Light' },
  { src: '/trust/ajeeb-black.png', alt: 'ajeeb' },
  { src: '/trust/ecom-black.png', alt: 'Ecom' },
  { src: '/trust/oleez-black.png', alt: 'Oleez Online' },
];

/**
 * The same customers for the hero row, as company marks rather than faces.
 * The owner asked for the founders' photographs to come off the page: a logo
 * says which business is running this, which is the thing a cold Google click
 * is weighing, and it costs nobody their face on an ad landing page.
 *
 * Order matches TRUST_LOGOS, so the hero row and the ribbon below it name the
 * same companies in the same order. One chip per company — the two Apex Light
 * founders were two faces but they are one logo.
 *
 * `name` is optional and only filled where we were actually given one; the
 * tooltip falls back to the company alone rather than invent a person.
 */
const BRAND_CHIPS = [
  { logo: '/trust/delitech-white.png', name: 'Ved Patel', company: 'Delitech' },
  { logo: '/trust/apex-white.png', name: '', company: 'Apex Light' },
  { logo: '/trust/ajeeb-black.png', name: '', company: 'ajeeb' },
  { logo: '/trust/ecom-black.png', name: '', company: 'Ecom' },
  { logo: '/trust/oleez-black.png', name: '', company: 'Oleez Online' },
];

// The site footer's link columns. Empty until 24 Nov 2026, when these pages were
// ad-only: the internal link audit that day (seo-audit/2026-11-24/full-audit/
// 04-sitemap-internal-links.md) found the two indexable landing pages linked to
// nothing but home, login, privacy and terms, so they passed no context to the
// rest of the site and a reader had nowhere to go but the trial button.
//
// Still left out on purpose: the Compare column (this page may not name a
// competitor, and paid traffic should not be sent shopping), blog links
// (check-landing-pages.mjs asserts none) and the newsletter form. Set this back
// to [] to return to a link-free ad page.
const FOOT_COLUMNS = [
  {
    title: 'Product',
    links: [
      ['All features', '/features'],
      ['Pricing', '/pricing'],
      ['Shopify COD app', '/features/cod-confirmation'],
      ['WhatsApp abandoned cart recovery app', '/whatsapp-abandoned-cart-recovery-app'],
      ['WhatsApp app for Shopify', '/whatsapp-app-for-shopify'],
      ['Shopify WhatsApp order notifications', '/shopify-whatsapp-order-notifications'],
      ['RTO reduction for Shopify', '/rto-reduction-shopify'],
      ['Shopify WhatsApp integration', '/shopify-whatsapp-integration'],
    ],
  },
  {
    title: 'Resources',
    links: [
      ['Docs', '/docs'],
      ['WhatsApp templates', '/whatsapp-templates'],
      ['Journey examples', '/whatsapp-journey-examples'],
      ['Free tools', '/tools'],
      ['Meta India rate card', '/pricing/meta-rates'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['About', '/about'],
      ['Customers', '/customers'],
      ['Partner program', '/partners'],
      ['Contact', '/contact'],
    ],
  },
];

// Same brand fills the site footer uses. Instagram's real mark is a radial gradient;
// a single mid-gradient magenta reads the same at 16px and costs no gradient def.
const SOCIAL_ICONS = {
  linkedin: '<path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0z"/>',
  instagram: '<path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.31.27 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.41-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z"/>',
  youtube: '<path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.56 9.38.56 9.38.56s7.5 0 9.38-.56a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/>',
};

/**
 * The pricing card from the site, not a second design.
 *
 * Two things here are load-bearing for the ad economics. Annual is the only
 * cycle where a click at 40-70 rupees clears on the first payment, so the card
 * leads with the yearly effective price and states the saving as a rupee
 * figure rather than a percentage, which is what actually moves people onto
 * annual. The old note said "billed yearly" twice and left the reader doing
 * arithmetic to check it.
 *
 * The gate note on Launch exists because the COD and RTO ad groups promise
 * COD-to-prepaid and Launch does not include it, so the cheapest plan silently
 * fails the promise the ad made. Saying so on the card is the honest patch.
 * The real fix is to move the feature into Launch, which is a change to the
 * billing catalog and the live plan config, not to this file: check-catalog-drift
 * compares FALLBACK_CATALOG's feature flags against the live API, so flipping
 * it here alone would ship a promise the backend does not honour. Same shell/panel/meters
 * structure and class names as `PlanGrid` + pricing.css, including the per-plan CTA
 * and the locked rows, so a visitor who later opens /pricing sees the same object.
 * React swaps on the billing cycle; here both cycles are in the HTML and the toggle
 * flips which one shows, so the page is correct before any script runs.
 */
const INR = (n) => Number(n).toLocaleString('en-IN');

function planMeters(p) {
  return [
    { text: `${INR(p.ordersPerCycle)} orders / month`, locked: false },
    { text: `${INR(p.campaignEmailSendsPerCycle)} campaign + email sends / month`, locked: false },
    { text: 'Journey Branch', locked: !p.features.journeyBranch },
    { text: 'COD to prepaid', locked: !p.features.journeyCodPrepaid },
    { text: dispatchLabel(p.features.dispatchPriority), locked: false },
  ];
}

/*
 * The tick and the lock are drawn once each and referenced after that.
 *
 * They are the two glyphs this generator repeats: the tick closes the three
 * hero anchors and marks every included row on all three plan cards, the lock
 * marks the rows a plan does not include. On the platform page that was 16
 * copies of a 200-byte svg and 2 of a 259-byte one, about 3.4 KB of the same
 * two paths. A <symbol> plus a <use> per instance carries the same pixels for
 * roughly 1.9 KB less, which is what paid for the options table added on
 * 6 December 2026 (MAX_BYTES above: find the waste before moving the budget).
 *
 * stroke="currentColor" still resolves against the <use> site, so a tick
 * inside a locked row stays the colour that row sets, as it did inline.
 */
const SPRITE =
  '<svg width="0" height="0" aria-hidden="true" style="position:absolute">' +
  '<symbol id="gt" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></symbol>' +
  '<symbol id="gl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></symbol>' +
  '<symbol id="gx" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></symbol>' +
  // Trustpilot's star keeps Trustpilot's own green on the symbol, so a <use>
  // of it cannot be repainted in our violet by a parent's color.
  '<symbol id="gs" viewBox="0 0 24 24" fill="#00b67a"><path d="M12 1.6l3.1 7.2 7.8.6-5.9 5.1 1.8 7.6L12 18l-6.8 4.1 1.8-7.6L1.1 9.4l7.8-.6z"/></symbol>' +
  '<symbol id="gb" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V7a3 3 0 0 1 6 0v1"/></symbol>' +
  '</svg>';
// 6 December 2026. The width/height pair cost 12 bytes on every one of the 44
// glyphs this page renders. The size now comes from a class, and GLYPH_CSS
// below carries the four sizes we actually use. Netlify builds this page with
// a different env to a laptop (VITE_DASH_URL, the Ads CTA label), so its bytes
// differ from a local run: leave real headroom, never shave to the budget.
const GLYPH_PX = { g1: 11, g2: 14, g3: 15, g4: 17 };
const GLYPH_CSS = Object.entries(GLYPH_PX)
  .map(([c, px]) => `.${c}{width:${px}px;height:${px}px}`)
  .join('');
const GLYPH_CLASS = Object.fromEntries(Object.entries(GLYPH_PX).map(([c, px]) => [px, c]));
const glyph = (id, px = 11) => {
  const c = GLYPH_CLASS[px];
  if (!c) throw new Error(`glyph(${id}): no class for ${px}px. Add it to GLYPH_PX.`);
  return `<svg class="${c}" aria-hidden="true"><use href="#${id}"/></svg>`;
};
// For a glyph whose parent already carries aria-hidden="true": the attribute
// inherits to descendants, so repeating it is 19 bytes a glyph for nothing.
const glyphIn = (id, px = 11) => glyph(id, px).replace(' aria-hidden="true"', '');
// Both sit inside <span class="mkt-plan__mark" aria-hidden="true">.
const TICK = glyphIn('gt');
const LOCK = glyphIn('gl');

function planCards(slug) {
  return plans
    .map((p) => {
      const y = planPricing(p, 'yearly');
      const m = planPricing(p, 'monthly');
      const cls = `mkt-plan mkt-plan--${p.slug}${p.emphasis ? ' mkt-plan--emphasis' : ''}`;
      const meters = planMeters(p)
        .map(
          (row) => `<li${row.locked ? ' class="is-locked"' : ''}><span class="mkt-plan__mark" aria-hidden="true">${row.locked ? LOCK : TICK}</span><span>${esc(row.text)}</span>${row.locked ? '<span class="sr">not included</span>' : ''}</li>`,
        )
        .join('');
      return `      <article class="${cls}">
        <div class="mkt-plan__shell">
          <div class="mkt-plan__panel">
            <div class="mkt-plan__title-row">
              <h3 class="mkt-plan__name">${esc(p.displayName)} Plan</h3>${p.emphasis ? '<span class="mkt-plan__badge">Most popular</span>' : ''}
            </div>
            <div class="mkt-plan__price-row">
              <p class="mkt-plan__price"><span class="p-yearly">${esc(y.effectiveMonthlyLabel)}</span><span class="p-monthly">${esc(m.effectiveMonthlyLabel)}</span></p>
              <span class="mkt-plan__period">per month</span>
            </div>
            <p class="mkt-plan__billing-note"><span class="p-yearly">${esc(y.billedLabel)} billed once a year <b class="save">save ${esc(y.saveLabel)}</b><em>Prefer monthly? ${esc(p.monthlyPriceLabel)}/mo</em></span><span class="p-monthly">${esc(p.monthlyPriceLabel)} every month, cancel anytime<em>Yearly works out at ${esc(y.effectiveMonthlyLabel)}/mo and saves ${esc(y.saveLabel)}</em></span></p>
            <p class="mkt-plan__blurb">${esc(planBlurb(p.slug))}</p>
            <a class="mkt-plan__cta mkt-plan__cta--${p.emphasis ? 'solid' : 'ghost'}" data-cta="trial" data-plan="${esc(p.slug)}" href="${SIGNUP_FALLBACK(slug)}">Start with ${esc(p.displayName)} <span aria-hidden="true">&rarr;</span></a>
          </div>
          <div class="mkt-plan__features">
            <p class="mkt-plan__kicker">${esc(planFeatureKicker(p.slug))}</p>
            <ul class="mkt-plan__meters">${meters}</ul>${
              p.features.journeyCodPrepaid
                ? ''
                : '<p class="mkt-plan__gate">COD to prepaid is on Growth and above.</p>'
            }
          </div>
        </div>
      </article>`;
    })
    .join('\n');
}

// The plan lists six questions. Answers about Meta approval and COD to prepaid keep the wording
// already verified on this page; the rest follow the plan with em dashes removed.
// The Trustpilot mark, as a logo lockup only. No per-review star rating is rendered
// anywhere: the published reviews give the text and the author, not the score each one
// carried, and a star row is a score claim. Real stars need the TrustBox embed and the
// business unit id (see Open items), or the per-review ratings from the owner.
/**
 * The real Trustpilot widget, which is the only honest way to show a star rating here.
 * Trustpilot owns the score; the published review page gives the text and the author but
 * not the rating each review carried, so a star row drawn by hand would be invented and a
 * "rated X out of 5" line would be a number nobody can source. The widget renders both
 * live, and keeps itself current.
 *
 * `businessUnitId` comes from the owner's Trustpilot Business account under
 * Integrations > TrustBox; it cannot be read off the public page. While it is empty the
 * verbatim cards below render on their own and no Trustpilot script is requested at all.
 * Once it is set, the cards become the widget's fallback content: they are what shows
 * before the script lands and if it never does, so the proof never disappears.
 */
/**
 * The live TrustScore and the published reviews now live in
 * src/marketing/data/socialProof.json, because the pricing and customers pages
 * show the same numbers and the same three reviews. Two copies of a sourced
 * figure is one copy that goes stale; `asOf` is when a human last looked.
 */
/*
 * "Your options", the block the 24 November audit asked for (finding H10).
 *
 * The query this page is trying to hold, "whatsapp app for shopify", is held
 * in India by listicles and by App Store listings, not by vendor pages: the
 * searcher is choosing between options, and a page that only argues for one
 * of them answers a different question. So the page names all four, including
 * the two free ones, and says where each stops.
 *
 * Two columns on purpose. A four-by-three grid of prose is unreadable at
 * 375px, and this is the same `.perm` table the integration page uses, so it
 * adds markup and no new CSS.
 *
 * No row carries a star rating. check-landing-pages.mjs allows only the scores
 * in socialProof.json on this page, and a competitor's 4.4 printed beside our
 * own score reads as a trust comparison when the row is about capability.
 *
 * Every competitor line is a dated reading from src/data/sources.ts, not a
 * recollection: metaWhatsAppShopifyApp (5 December 2026),
 * shopifyMessagingWhatsAppPricing and shopifyMessagingAutomationTemplates
 * (20 November 2026), shopifyCustomerNotifications (25 November 2026). The
 * broadcast-first row names no vendor price, because a price on this page has
 * to be re-read the day it is stated and a category cannot be re-read.
 * Our own row is built from the catalog, so it cannot drift from the plans
 * two sections below it.
 */
const optionRow = (name, body) =>
  `<tr><th scope="row">${name}</th><td>${body}</td></tr>`;
const optionsHtml = `<table class="perm">
<caption>WhatsApp on a Shopify store in India: what each option costs</caption>
<thead><tr><th scope="col">Option</th><th scope="col">What it does, and what it costs</th></tr></thead>
<tbody>
${optionRow(
  'Meta&rsquo;s own WhatsApp app',
  'Free to install, read 5 December 2026. Order updates and abandoned cart messages to shoppers who opt in, from Meta&rsquo;s own templates. Meta bills the messages separately, in USD. No COD confirmation on the listing.',
)}
${optionRow(
  'Shopify Messaging',
  'Already in your admin. WhatsApp automations cover abandoned browse, cart and checkout, and reach marketing subscribers only. India rates read 20 November 2026: $0.024 a marketing message, $0.0014 a service message, 1,000 service messages free a month. Its order notifications do not send on WhatsApp.',
)}
${optionRow(
  'A broadcast-first WhatsApp tool',
  'Campaigns, templates and a shared inbox, usually billed per message or per conversation above Meta&rsquo;s fees. Strong at sending. Order-level work such as confirming a COD order before dispatch is an add-on, or absent.',
)}
${optionRow(
  'TopEdge AI',
  `Cart recovery, COD confirmation, COD to prepaid, order updates and journeys in one suite. ${plans
    .map((p) => esc(p.monthlyPriceLabel))
    .join(', ')} a month including 18% GST, covering ${plans
    .map((p) => INR(p.ordersPerCycle))
    .join(', ')} orders. 0% markup on Meta&rsquo;s rates, billed to your own account. ${TRIAL.days}-day free trial.`,
)}
</tbody>
</table>`;

const TRUSTPILOT = SOCIAL_PROOF.trustpilot;

const TP_GREEN = '#00b67a';
const TP_GREY = '#dcdce6';
const STAR_PATH = 'M12 1.6l3.1 7.2 7.8.6-5.9 5.1 1.8 7.6L12 18l-6.8 4.1 1.8-7.6L1.1 9.4l7.8-.6z';
// One star glyph for the whole page: the review cards mark and the lockup next
// to the rating draw the same file, so the mark cannot drift between them.
const TP_STAR = glyph('gs', 14);

function iconChip(name) {
  return `<span class="ic"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg></span>`;
}

// The cross and the tick in the comparison rows, four of each, from the same
// sprite as the plan-card tick (see SPRITE above).
const XMARK = glyph('gx', 15);
// gc was the same path as gt at stroke-width 2.6 against 2.5, which nobody can
// see at 15px. One symbol now serves both, 6 December 2026.
const CHECK = glyph('gt', 15);

const switchRows = (rows) =>
  rows
    .map(
      (w) => `      <div class="cmp-row">
        <p class="cmp-t">${iconChip(w.icon)}<span>${esc(w.topic)}</span></p>
        <p class="cmp-x"><i>${XMARK}</i>${esc(w.them)}</p>
        <p class="cmp-v"><i>${CHECK}</i>${esc(w.us)}</p>
      </div>`,
    )
    .join('\n');
const switchHtml = switchRows(SWITCH);

/** One sourced figure with its argument, in the proof block's layout. */
const costHtml = (c) => `      <div class="pf" data-pf="platform">
        <div class="pf-stat"><p class="pf-fig"><b>${esc(c.stat)}</b></p><span>${esc(c.statLabel)}</span></div>
        <div class="pf-copy">
          <h2>${esc(c.h)}</h2>
          <p>${esc(c.p)}</p>
          <p class="pf-src">${esc(c.src)}</p>
        </div>
      </div>`;

const quoteCardsHtml = QUOTES.map(
  (q) => `      <blockquote class="card quote">
        <p class="tp-mark">${TP_STAR}<span>Trustpilot</span></p>
        <p class="tp-text">${esc(q.text)}</p>
        <footer>${esc(q.author)}</footer>
      </blockquote>`,
).join('\n');

const quotesHtml = TRUSTPILOT.businessUnitId
  ? `    <div class="trustpilot-widget" data-locale="${TRUSTPILOT.locale}" data-template-id="${TRUSTPILOT.templateId}" data-businessunit-id="${esc(TRUSTPILOT.businessUnitId)}" data-style-height="${TRUSTPILOT.height}" data-style-width="100%" data-theme="light">
      <div class="quotes">
${quoteCardsHtml}
      </div>
    </div>`
  : `    <div class="quotes">
${quoteCardsHtml}
    </div>`;

function pathsHtml(slug) {
  return PATHS.map(
    (c, i) => `      <article class="path" data-rv style="--d:${i * 90}ms">
        <div class="path-c"><h3>${esc(c.h)}</h3><p>${esc(c.p)}</p></div>
        <a class="go${c.solid ? ' go--solid' : ''}"${c.solid ? ' data-cta="trial"' : ''} href="${c.href === null ? SIGNUP_FALLBACK(slug) : c.href}">${esc(c.cta)} <span aria-hidden="true">&rarr;</span></a>
        ${c.art}
      </article>`,
  ).join('\n');
}

/** Home films. The number is the edition (see homeFeatureMedia.ts). */
const FILMS_PENDING = JSON.parse(fs.readFileSync(path.join(root, 'src/marketing/data/filmsPending.json'), 'utf8'));
const homeFilm = (name) => {
  const ed = FILMS_PENDING.includes(name) ? 6 : 7;
  const base = `/marketing/feature-clips/home/${name}${ed}`;
  if (!fs.existsSync(path.join(root, 'public', `${base}.mp4`))) throw new Error(`no home film ${base}.mp4`);
  return {
    lg: cdnShort(`${base}.mp4`),
    sm: cdnShort(`${base}-mobile.mp4`),
    // Posters stay on this origin: on the landing pages they are the above-the-fold image.
    poster: `${base}-poster.jpg`,
    posterSm: `${base}-mobile-poster.jpg`,
  };
};

/** A feature clip: no src, no autoplay attribute; page.js loads and plays it on screen. */
function clipHtml(film, label) {
  const f = homeFilm(film);
  return `<video class="clip" muted loop playsinline preload="none" poster="${f.poster}" data-psm="${f.posterSm}" data-lg="${f.lg}" data-sm="${f.sm}" width="1600" height="900" aria-label="${esc(label)}"></video>`;
}

const bentoHtml = (items) =>
  items
    .map(
      (b, i) => `      <article class="bx bx--${b.w ? 'w' : 'n'}" data-rv style="--d:${i * 70}ms">
        <h3>${esc(b.h)}</h3>
        <p>${esc(b.p)}</p>
        ${clipHtml(b.film, b.label)}
      </article>`,
    )
    .join('\n');


const includedHtml = (() => {
  const norm = (s) => String(s).toLowerCase().replace(/[()]/g, '').replace(/\s+/g, ' ').trim();
  const left = [...(FALLBACK_CATALOG.universalFeatures || [])];
  const used = new Set();
  const groups = INCLUDED_GROUPS.map((g) => ({
    title: g.title,
    list: left.filter((f) => {
      const k = norm(f);
      if (used.has(k)) return false;
      if (!g.match.some((m) => k === m || k.includes(m))) return false;
      used.add(k);
      return true;
    }),
  })).filter((g) => g.list.length);
  // Anything the catalog adds that no group claims still has to appear, or a
  // new feature goes live and the page quietly stops listing it.
  const rest = left.filter((f) => !used.has(norm(f)));
  if (rest.length) groups[groups.length - 1].list.push(...rest);
  return groups
    .map(
      (g) =>
        `<div class="incl-g"><p class="incl-t">${esc(g.title)}</p><ul class="ticks">${g.list
          .map((f) => `<li>${esc(INCLUDED_LABELS[norm(f)] || f)}</li>`)
          .join('')}</ul></div>`,
    )
    .join('');
})();



/**
 * The variant proof block: all five in the markup, one shown.
 *
 * Which one is decided in CSS, off a `data-v` attribute the inline script in
 * the hero puts on <html> before the body is parsed, so the right block is
 * painted first rather than swapped in afterwards. A visitor never sees the
 * wrong statistic flash. With no match, or with JS off, the platform block is
 * what stands, which is also what a direct visitor should see.
 */
function proofHtml() {
  return Object.entries(PROOF_VARIANTS)
    .map(
      ([k, v]) => `      <div class="pf" data-pf="${k}">
        <div class="pf-stat"><p class="pf-fig">${
          v.statMark ? `<img src="${v.statMark}" alt="" width="128" height="87" loading="lazy" decoding="async">` : ''
        }<b>${v.stat}</b></p><span>${esc(v.statLabel)}</span></div>
        <div class="pf-copy">
          <h2>${esc(v.h)}</h2>
          <p>${esc(v.p)}</p>
          <p class="pf-src">${esc(v.src)}</p>
        </div>
      </div>`,
    )
    .join('\n');
}

/**
 * Going live, as the three things the merchant actually does. It answers the
 * question a founder with no developer asks before any other, and the answer
 * is genuinely good, so leaving it buried in a feature card's body copy was
 * wasting it.
 */
/**
 * Each step is marked by the thing it is about rather than by its number: the
 * Shopify bag, Meta's symbol, and the workflow glyph the site already uses for
 * Journeys. The marks carry no chip, border or tinted square, because a brand
 * logo in a box of our colour reads as our badge for their product.
 */
const WORKFLOW_MARK =
  '<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/></svg>';

const STEPS = [
  {
    mark: '<img src="/brand/shopify-mark.webp" alt="" width="112" height="132" loading="lazy" decoding="async">',
    h: 'Install from the Shopify App Store',
    p: 'One click from your admin. No theme edits and no code on the storefront.',
  },
  {
    mark: '<img src="/brand/meta-mark.webp" alt="" width="128" height="87" loading="lazy" decoding="async">',
    h: 'Connect your Meta Business account',
    p: 'It stays yours, and we take your templates through Meta approval with you.',
  },
  { mark: WORKFLOW_MARK, h: 'Switch on your first journey', p: 'COD confirmation is pre-built. Edit the wording and turn it on.' },
];

/**
 * The seven questions a merchant has at eleven at night, answered on the page
 * rather than pushed into a WhatsApp thread they will never open. Native
 * <details>, closed by default, so it costs nothing until it is used and works
 * with no JavaScript at all.
 *
 * Nothing here is softened. The order-limit answer and the migration answer
 * both state a limit, which is the point: a page willing to say what it does
 * not do reads as more honest than one that only sells.
 */
const FAQS = [
  // Question-first (owner, 24 Nov 2026): the page's own query, answered in one line.
  {
    q: 'What is a WhatsApp app for Shopify?',
    a: 'A WhatsApp app for Shopify connects your store\u2019s carts and orders to WhatsApp, so cart reminders, COD confirmations and order updates go out automatically and replies come back to your team. TopEdge AI runs on Meta\u2019s official Cloud API with 0% markup on Meta\u2019s rates, from \u20b91,999 a month or $19 on the Shopify App Store.',
  },
  {
    q: 'Will my WhatsApp number get banned?',
    a: 'Messages send on the official WhatsApp Cloud API, not an unofficial bridge, which is where bans come from. Every template is approved by Meta on your own Business account before it can send, so nothing goes out that Meta has not already cleared.',
  },
  {
    q: 'What does Meta actually charge me?',
    a: 'Meta bills your own Business account directly, at its own per-message rates, and TopEdge AI adds 0% on top. You pay us for the software and Meta for the messages, and you can see both bills separately.',
  },
  {
    q: 'Do I need my own Meta Business account, or do you give me a number?',
    a: 'Your own. Your number, your templates, your quality rating. If you ever leave, you keep all three; there is nothing to migrate back off us.',
  },
  {
    q: 'How long does setup take?',
    a: 'Installing from the Shopify App Store and switching on a journey takes about 30 minutes. The part that is not in your hands is Meta template approval, which is usually same day but is Meta’s clock, not ours.',
  },
  {
    q: 'I am already on another WhatsApp tool. Can I move my flows?',
    a: 'Yes. Send us what you have running and we rebuild it here before you cancel anything, so you are never between two tools. There is no import button for this; a person does it with you.',
  },
  {
    q: 'What happens if I cross my order limit?',
    a: 'Nothing switches off mid-month and no message is silently dropped. You get a notice as you approach the limit and the option to move up a plan; the difference is prorated against what you have already paid.',
  },
  {
    q: 'Do I get a GST invoice?',
    a: 'Automatically, every cycle, with your GSTIN on it. Prices on this page include 18% GST.',
  },
];

/**
 * Shown only on the switch variant, where it is the whole argument: the thing
 * stopping somebody moving is never the price, it is the fortnight of rebuilding
 * flows while two tools both bill them.
 */
const MIGRATION = {
  h: 'Moving from another WhatsApp tool?',
  p: 'Send us what you have running and we rebuild your journeys, templates and segments here before you cancel anything. You are never paying for two tools or running without one.',
};

/**
 * The site navbar, as a static capsule. Same shell as MarketingNavbar: floating, ghost
 * over the hero and solid once scrolled on desktop, always solid on mobile. The mega
 * menu is deliberately not ported. Its fourteen feature links are the site's job; on a
 * page bought by the click, every one of them is a way to leave without signing up, so
 * the two links here are in-page anchors instead.
 */
function navHtml(slug) {
  return `<header class="mkt-nav" id="nav">
  <div class="mkt-nav__shell">
    <div class="mkt-nav__capsule" id="nav-capsule">
      <div class="mkt-nav__bar">
        <a class="mkt-nav__brand" href="/">
          <img class="mkt-nav__brand-mark" src="/brand-mark-56.webp" width="40" height="40" alt="" decoding="async">
          <span class="mkt-nav__brand-text">TopEdge <span>AI</span></span>
        </a>
        <nav class="mkt-nav__desktop" aria-label="Primary">
          <a class="mkt-nav__link" href="#compare">Why TopEdge AI</a>
          <a class="mkt-nav__link" href="#platform">Platform</a>
          <a class="mkt-nav__link" href="#pricing">Pricing</a>
          <a class="mkt-nav__link" href="#faq">FAQ</a>
        </nav>
        <div class="mkt-nav__actions">
          <a class="mkt-nav__link" href="/login">Log in</a>
          <a class="mkt-btn-primary" data-cta="trial" href="${SIGNUP_FALLBACK(slug)}">Start free</a>
        </div>
      </div>
    </div>
  </div>
</header>`;
}

/**
 * The site footer, same structure and type scale as MarketingFooter: brand and real
 * contact details, the sitemap, partner badges, legal bar. Two things are left out on
 * purpose. The Compare column names competitors, which this page may not do and which
 * would send paid traffic shopping. The newsletter form is a second thing to fill in,
 * competing with the one conversion this page is paid for.
 */
// `self` is the page's own path: a page does not list itself in its footer.
function footHtml(self) {
  const cols = !FOOT_COLUMNS.length ? '' : FOOT_COLUMNS.map(
    (c) => `        <div class="mkt-foot__col">
          <p class="mkt-foot__capsule">${esc(c.title)}</p>
          <ul class="mkt-foot__list">${c.links.filter(([, href]) => href !== self).map(([label, href]) => `<li><a class="mkt-foot__link" href="${href}">${esc(label)}</a></li>`).join('')}</ul>
        </div>`,
  ).join('\n');
  const socials = Object.entries(SOCIAL)
    .filter(([k]) => SOCIAL_ICONS[k])
    .map(([k, href]) => `<li><a class="mkt-foot__social-btn" href="${esc(href)}" target="_blank" rel="noopener" aria-label="${k[0].toUpperCase() + k.slice(1)}"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">${SOCIAL_ICONS[k]}</svg></a></li>`)
    .join('');
  return `<footer class="mkt-foot" aria-label="Site footer">
  <div class="mkt-foot__shell">
    <div class="mkt-foot__top">
      <div class="mkt-foot__brand">
        <a class="mkt-foot__logo" href="/">
          <img class="mkt-foot__logo-mark" src="/brand-mark-56.webp" width="28" height="28" alt="" decoding="async" loading="lazy">
          <span class="mkt-foot__logo-text">TopEdge <span>AI</span></span>
        </a>
        <div class="mkt-foot__company-rows">
          <p class="mkt-foot__company-row"><span class="mkt-foot__company-text">${ADDRESS_LINES.map(esc).join('<br>')}</span></p>
          <p class="mkt-foot__company-row"><span class="mkt-foot__company-text"><a href="mailto:${esc(COMPANY_EMAIL)}">${esc(COMPANY_EMAIL)}</a></span></p>
          <p class="mkt-foot__company-row"><span class="mkt-foot__company-text"><a href="tel:+${COMPANY_PHONE_E164}">${esc(COMPANY_PHONE)}</a><span class="mkt-foot__company-sep" aria-hidden="true">&middot;</span><a href="${esc(WHATSAPP_URL)}" target="_blank" rel="noopener">WhatsApp</a></span></p>
        </div>
        <ul class="mkt-foot__social-list">${socials}</ul>
      </div>
${cols ? `      <nav class="mkt-foot__cols" aria-label="Site">\n${cols}\n      </nav>` : ''}
    </div>
    <div class="mkt-foot__legal">
      <p>&copy; 2026 ${esc(LEGAL_NAME)}. Meta&rsquo;s WhatsApp fees are billed by Meta on your own account. TopEdge AI adds 0% markup.</p>
      <div class="mkt-foot__legal-links"><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/privacy#cookies">Cookie settings</a></div>
    </div>
  </div>
</footer>`;
}

/**
 * Trustpilot's own star, in Trustpilot's own colours: a filled box is #00b67a
 * and an empty one is #dcdce6, which is how their widget draws it and how a
 * reader recognises whose rating this is. Gold stars next to the word
 * Trustpilot would be our rendering of their mark.
 *
 * `starRow` draws the score it is handed. Five filled stars beside a 4.0 is
 * the exact misrepresentation this whole thread has been avoiding, so the
 * fill count is computed, a half is drawn as a half, and `check:lp` counts
 * the filled boxes against the number.
 */
// A Trustpilot star is a white star knocked out of a coloured box, not a
// coloured star on the page background. The box is drawn inside the svg so a
// partial score can clip the green one and still show the white star on top.
// All five boxes share one <svg> and one <path>: five standalone svgs cost
// 1.5 KB of the page budget to draw the same mark five times.
const star = (fill, i) =>
  `<g transform="translate(${i * 27})"><rect width="24" height="24" rx="2" fill="${TP_GREY}"/>${
    fill > 0
      ? `<rect width="24" height="24" rx="2" fill="${TP_GREEN}"${fill < 1 ? ` clip-path="inset(0 ${Math.round((1 - fill) * 100)}% 0 0)"` : ''}/>`
      : ''
  }<use href="#tps"/></g>`;

/**
 * Trustpilot's own lockup, in place of the word set as a link. Their star is
 * the recognisable half of it and it is the same glyph the rating row already
 * draws, so it costs one more <use> and no new file. The wordmark is set in
 * the page's own face at Trustpilot's ink rather than ours: a brand name
 * rendered in our violet reads as our word, not theirs.
 */
const TP_LOCKUP = `<a class="tp" href="${TRUSTPILOT.reviewUrl}" target="_blank" rel="noopener">${TP_STAR}Trustpilot</a>`;

/**
 * Product Hunt's lockup, beside Trustpilot's.
 *
 * Same rule as above: Product Hunt's own mark and ink, never ours. The rating
 * only appears once somebody has read it off the listing; until then this is
 * a plain link, which is the whole claim the page is entitled to make. See
 * the `_comment` block in socialProof.json.
 */
const PRODUCT_HUNT = SOCIAL_PROOF.productHunt ?? {};
const PH_MARK =
  '<svg class="phm" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">' +
  '<circle cx="12" cy="12" r="12" fill="#da552f"/>' +
  '<path fill="#fff" d="M13.4 6.6H8.9v10.8h2.7v-3.3h1.8a3.75 3.75 0 0 0 0-7.5zm0 5.1h-1.8V9h1.8a1.35 1.35 0 0 1 0 2.7z"/>' +
  '</svg>';
const PH_LOCKUP = `<a class="ph" href="${PRODUCT_HUNT.productUrl ?? 'https://www.producthunt.com/products/topedge-ai'}" target="_blank" rel="noopener">${PH_MARK}Product Hunt</a>`;

function starRow(score) {
  const n = Number(score);
  const boxes = Array.from({ length: 5 }, (_, i) => star(Math.max(0, Math.min(1, n - i)), i)).join('');
  return `<svg class="st" viewBox="0 0 132 24" width="110" height="20" aria-hidden="true"><defs><path id="tps" fill="#fff" d="${STAR_PATH}"/></defs>${boxes}</svg>`;
}

/**
 * The proof row under the hero button: the five customers as company marks,
 * the Trustpilot rating, and one line.
 *
 * The paid-traffic audit wanted this replaced by a price line and a pull
 * quote. That version tested worse to the owner's eye and it was right to say
 * so: a row of real businesses reads as "other founders did this" in a glance,
 * which is the job above the fold, where a price line reads as a disclaimer.
 * The price still appears, in the pricing section where someone goes looking.
 *
 * The review count is not on the visible line. It is the owner's call and the
 * number is one click away on the Trustpilot page the rating links to, so it
 * is withheld rather than hidden: a reader who wants the sample size reaches
 * it from here. It stays in the accessible text, because a screen reader
 * cannot glance at the link to find it.
 *
 * The marks are 2:1 to 4:1 wordmarks, so these are pill chips sitting side by
 * side rather than the overlapping round avatars the faces used: a wordmark in
 * a 45px circle crops DELITECH to a grey smear.
 */
function heroProof() {
  const faces = BRAND_CHIPS.map(
    (p2) =>
      `<span><img class="hp-ph" src="${p2.logo}" alt="" height="34" decoding="async"><i class="hp-tip">${esc(p2.company)}${p2.name ? `<em>${esc(p2.name)}</em>` : ''}</i></span>`,
  ).join('');
  const who = BRAND_CHIPS.map((p2) => (p2.name ? `${p2.name} of ${p2.company}` : p2.company)).join(', ');
  const stars = TRUSTPILOT.score
    ? `<p class="hp-stars">${starRow(TRUSTPILOT.score)}<span><b>${esc(TRUSTPILOT.score)}</b> on ${TP_LOCKUP}<i class="vh"> from ${esc(TRUSTPILOT.reviews)} reviews</i></span></p>`
    : `<p class="hp-stars hp-stars--none">${TP_LOCKUP} &mdash; read the reviews</p>`;
  const ph = PRODUCT_HUNT.rating
    ? `<p class="hp-ph2"><span><b>${esc(PRODUCT_HUNT.rating)}</b> on ${PH_LOCKUP}<i class="vh"> from ${esc(PRODUCT_HUNT.reviews)} reviews</i></span></p>`
    : `<p class="hp-ph2">${PH_LOCKUP}</p>`;
  return `<div class="hp">
        <div class="hp-faces" role="img" aria-label="Running on TopEdge AI: ${esc(who)}">${faces}</div>
        <div class="hp-col">
          ${stars}
          ${ph}
          <p class="hp-t">Loved by Shopify founders in India</p>
        </div>
      </div>`;
}

/**
 * The three anchors that close the hero. A paid click lands knowing one thing
 * it searched for; these are the three claims that decide whether the rest of
 * the page is worth a scroll, so they are the last thing in the first screen
 * rather than a section somewhere below it.
 *
 * A tick and a line, with no card around it and no paragraph under it. They
 * were cards with subtext and read as a third feature grid two screens before
 * the feature grid; the claim is the whole content, and the parenthetical is
 * what makes each one an argument rather than a label.
 */
const PILLARS = [
  'Built for the whole order lifecycle, not just a WhatsApp chat widget',
  'RTO cut at the source: confirm COD and move buyers to prepaid',
  'Zero message markup (keep total asset and phone number ownership)',
];

// The .vh heading is there so the three claims, which are h3s, sit under an h2
// rather than jumping a level straight from the page h1. Hidden because the
// hero reads as one block and a visible title over the ticks would break it.
const pillarsHtml = (items) =>
  `<h2 class="vh">Why brands choose TopEdge AI</h2><ul class="pil">${items
    .map((x) => `<li><i class="pil-t">${TICK}</i><h3>${esc(x)}</h3></li>`)
    .join('')}</ul>`;

/**
 * The customer ribbon. Four copies of the five marks: the band runs full
 * bleed now, so the track has to be long enough to fill any viewport and still
 * travel exactly one copy per lap, which is what keeps the loop seamless. Only
 * the first copy is announced; the rest are aria-hidden, or a screen reader
 * reads the same five companies four times.
 */
// Owner, 8 Dec 2026: the ribbon now carries the same colour logos as the home hero and
// /lp/suite (src/marketing/data/trustBrands.json), bigger, wider and always moving.
const TRUST_BRANDS = JSON.parse(fs.readFileSync(path.join(root, 'src/marketing/data/trustBrands.json'), 'utf8'));
// Owner, 11 Dec 2026: nine client logos (Delitech Smart Home, Apex Light and seven new clients).
// One copy is about 2,400px wide, wider than the 76rem window, so two copies loop
// seamlessly and keep the page inside its byte budget; base.css moves the track one
// copy (-50%) per lap.
const stripHtml = [0, 1]
  .flatMap((copy) =>
    TRUST_BRANDS.map(
      (b) =>
        copy
          ? `<li aria-hidden="true"><img src="${b.src}" alt="" width="${b.w}" height="112"></li>`
          : `<li><img src="${b.src}" alt="${esc(b.name)}" width="${b.w}" height="112"></li>`,
    ),
  )
  .join('');

/**
 * The platform marks, beside the price. "Who actually bills me for the messages"
 * is a question that arrives when someone is looking at a number, not when they
 * are looking at a headline.
 */
const badgesHtml = BADGES.map(
  (b) => `<li><img src="${b.src}" alt="${esc(b.alt)}" height="96" loading="lazy" decoding="async"></li>`,
).join('');

/**
 * The aside beside the primary button: the owner's own hand-drawn arrow with
 * its cream ground stripped (threshold on luminance, alpha ramped across the
 * antialiased edge so the stroke keeps a smooth outline, ink recoloured to the
 * page's deep violet) and two words in the margin. Inert decoration: hidden
 * from assistive tech and dropped entirely below 1100px.
 */
/**
 * The owner's hand-drawn arrow with its cream ground stripped, and two words in
 * the margin. Inert decoration: hidden from assistive tech, positioned out of
 * flow, and dropped entirely below 1100px rather than allowed to wrap.
 */
const FREE_NOTE = `<span class="free" aria-hidden="true"><img src="/lp/free-arrow.webp" width="140" height="55" alt="" decoding="async"><b>Free for ${TRIAL.days} days</b></span>`;

const SHOPIFY_BUTTON = `<a class="btn btn-out" data-cta="shopify" href="${SHOPIFY_URL}" target="_blank" rel="noopener">${glyph('gb', 17)}Install on Shopify</a>`;


const VIDEO = {
  lg: cdnShort('/marketing/demos/topedge-launch-v6.mp4'),
  sm: cdnShort('/marketing/demos/topedge-launch-v6-mobile.mp4'),
  poster: '/marketing/demos/topedge-launch-poster-v6.webp',
  label: 'TopEdge AI launch film: turning Shopify visitors into WhatsApp contacts, recovering abandoned carts, and confirming COD orders before dispatch.',
};

/**
 * The launch film, in the hero, playing by itself. The owner wants the first
 * screen to be the product moving, so the hero is a full viewport and the film
 * fills what the headline and the buttons leave. `max-height` on the element
 * keeps it inside that viewport instead of pushing the buttons off the bottom.
 *
 * `preload="none"` plus no `src` in the markup means the page still paints from
 * the 37 KB poster alone; page.js attaches ONE source and starts playback when
 * the film scrolls into view, so a viewer who never reaches it downloads no
 * video at all. A `media` attribute on <source> is not honoured inside <video>
 * and two <video> elements would fetch both files, hence data-lg/data-sm.
 * `controls` stays: a loop longer than five seconds needs a way to stop it
 * (WCAG 2.2.2), and it is also how a viewer turns the sound on.
 */
function filmHtml(v = VIDEO) {
  // No in-video fallback text: every supported browser plays MP4, and the page sits at its byte budget.
  return `<figure class="film-wrap"><video id="lv" class="film" controls muted loop playsinline preload="none" poster="${v.poster}" width="1280" height="720" data-lg="${v.lg}" data-sm="${v.sm}" aria-label="${esc(v.label)}"></video></figure>`;
}

/**
 * Blog cards, read out of the real post data rather than retyped here, so the
 * title, the category, the read time and the image cannot drift and a renamed
 * post fails the build. The page is noindex, so these links are for the person
 * reading it, not for a crawler: someone who is not buying today leaves with
 * something to read instead of leaving with nothing.
 */
async function loadPosts() {
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'topedge-lp-blog-'));
  const outfile = path.join(outDir, 'blogPosts.mjs');
  try {
    await esbuild({
      entryPoints: [path.join(root, 'src/data/blogPosts.ts')],
      bundle: true,
      format: 'esm',
      platform: 'node',
      outfile,
      logLevel: 'error',
    });
    const all = (await import(pathToFileURL(outfile).href)).blogPosts;
    return POST_SLUGS.map((slug) => {
      const post = all.find((x) => x.slug === slug);
      if (!post) throw new Error(`/lp: POST_SLUGS names ${slug}, which is not a published post`);
      return post;
    });
  } finally {
    fs.rmSync(outDir, { recursive: true, force: true });
  }
}

const postsHtml = (await loadPosts())
  .map(
    (b, i) => `      <a class="post" data-rv style="--d:${i * 80}ms" href="/blog/${b.slug}">
        <img src="${b.image}" width="800" height="450" loading="lazy" decoding="async" alt="${esc(b.imageAlt || b.title)}">
        <div class="post-b">
          <p class="post-m"><span>${esc(b.category)}</span><span>${esc(b.readTime)} read</span></p>
          <h3>${esc(b.title)}</h3>
          <p class="post-go">Read the playbook <span aria-hidden="true">&rarr;</span></p>
        </div>
      </a>`,
  )
  .join('\n');

const SITE = 'https://topedgeai.com';

/**
 * The cart recovery page (keyword map #1, PLAN-AND-LOG section 3b). Facts come
 * from the product docs (docs/guides/abandoned-cart-recovery: 25 minutes, then
 * 4 hours, then 36 hours; remaining reminders cancelled on order), Meta's India
 * card in src/data/sources.ts (metaPricing, re-read 16 Nov 2026) and Shopify's
 * Help Center and Changelog (read 20 Nov 2026).
 */
const CART = {
  hero: {
    lead: 'WhatsApp Abandoned Cart ',
    mark: 'Recovery App',
    sub: 'Install it on Shopify and shoppers who leave checkout get up to three timed WhatsApp reminders, cancelled the moment they buy. Built for Indian D2C brands.',
  },
  film: {
    lg: homeFilm('cart').lg,
    // The hero frame is 16:9 at every width, so phones get the same cut.
    sm: homeFilm('cart').lg,
    poster: homeFilm('cart').poster,
    label: 'TopEdge AI cart recovery film: a shopper leaves a Shopify checkout, gets a WhatsApp reminder with the cart, and completes the order',
  },
  pillars: [
    'First WhatsApp reminder about 25 minutes after the shopper leaves',
    'Every remaining reminder cancelled the moment the order is placed',
    'Meta’s own rate, ₹0.8631 per reminder in India, with 0% markup',
  ],
  steps: [
    { h: 'A shopper leaves checkout', p: 'They type a phone number at checkout and close the tab. TopEdge AI saves the cart with its products. No phone number, no message.' },
    { h: 'Reminder 1 after about 25 minutes', p: 'The product and a link back to the same checkout, while they are still deciding. You can change the wait.' },
    { h: 'Reminder 2 four hours later', p: 'Answers what stopped them: delivery time, returns, or whether cash on delivery is available.' },
    { h: 'Reminder 3 thirty-six hours later', p: 'The last nudge, and the only one where a discount belongs.' },
    { h: 'Order placed, sequence stops', p: 'The rest are cancelled, the cart is marked recovered and the revenue is credited to the reminder that won it back.' },
  ],
  bento: [
    { w: true, h: 'The reminder, with the cart inside it', p: 'Line items, price and a resume-checkout link in an approved WhatsApp template, sent from your own number.', film: 'cart', label: 'An abandoned Shopify cart triggers a WhatsApp reminder that carries the products and a resume-checkout link' },
    { w: true, h: 'Build the sequence on a canvas', p: 'Start from the Cart recovery playbook, then change the waits, the copy and the branches without a developer.', film: 'flow', label: 'The cart recovery journey is edited on a drag-and-drop canvas' },
    { w: false, h: 'Know where they dropped off', p: 'Pages viewed and the checkout step they left at, beside the WhatsApp thread.', film: 'pixel', label: 'The shopper profile shows pages viewed and where checkout was abandoned' },
    { w: false, h: 'One profile per shopper', p: 'A new number or email at checkout joins the same customer, so reminders never double up.', film: 'identity', label: 'Two phone numbers and an email resolve to one customer profile' },
    { w: false, h: 'Then confirm the COD order', p: 'A recovered cart that comes back as COD gets a confirmation before it ships.', film: 'cod', label: 'A cash on delivery order is confirmed on WhatsApp before dispatch' },
  ],
  them: 'Shopify’s own reminders',
  switch: [
    { icon: 'flow', topic: 'Channel', them: 'Abandoned checkout email; since 28 Oct 2026, WhatsApp reminders through Shopify Messaging', us: 'WhatsApp and email, from one journey' },
    { icon: 'identity', topic: 'Who it reaches', them: 'WhatsApp goes to WhatsApp marketing subscribers only, and Shopify does not let you widen that', us: 'Every shopper who left a phone number and opted in to WhatsApp messages from your store' },
    { icon: 'percent', topic: 'Price per WhatsApp message in India', them: '$0.024, about ₹2.25, on your Shopify bill', us: '₹0.8631, Meta’s own rate, billed by Meta, with 0% markup' },
    { icon: 'ret', topic: 'COD orders', them: 'No COD confirmation or order updates on WhatsApp', us: 'COD confirmation on every plan, COD to prepaid from Growth' },
  ],
  migration: {
    h: 'When Shopify’s own reminders are enough',
    p: 'If your store is mostly prepaid and you only want cart reminders for WhatsApp marketing subscribers, Shopify Messaging can send them itself. You need an app when you also confirm COD orders, send order updates and answer replies with the order beside the chat.',
  },
  cost: {
    h: 'What it costs per 100 abandoned checkouts',
    p: 'Each reminder is a Meta marketing template at ₹0.8631 in India. If all three reach 100 shoppers who opted in, Meta bills ₹258.93. That is the ceiling: every shopper who buys after the first or second reminder stops the rest.',
    stat: '₹258.93',
    statLabel: 'Meta’s bill for 300 reminders, the most 100 abandoned checkouts can cost',
    src: 'Meta India marketing rate ₹0.8631 per delivered message, re-read 24 December 2026. Shopify Messaging India rate $0.024, read 24 December 2026.',
  },
  faqs: [
    { q: 'What is a WhatsApp abandoned cart recovery app?', a: 'An app that watches your Shopify checkouts and messages shoppers on WhatsApp when they leave without paying, with the products and a link back to the same checkout. TopEdge AI sends up to three reminders and cancels the rest the moment the order is placed.' },
    { q: 'When should the first abandoned cart message go out?', a: 'About 25 minutes after the shopper leaves, the default in the Cart recovery playbook. Sooner chases people who only switched tabs, and waiting several hours loses the ones still deciding.' },
    { q: 'How much does WhatsApp cart recovery cost on Shopify?', a: 'Meta charges ₹0.8631 per delivered marketing message in India, so three reminders cost ₹2.59 at most per cart. TopEdge AI plans start at ₹1,999 a month including GST, or $19 on the Shopify App Store, with no markup on Meta’s rate.' },
    { q: 'Can Shopify send abandoned cart messages on WhatsApp without an app?', a: 'Yes since 28 October 2026. Shopify Messaging can send WhatsApp abandoned cart and checkout reminders to WhatsApp marketing subscribers, at $0.024 a message in India. It lists no COD confirmation or order updates, which is where an app is still needed.' },
    { q: 'Should an abandoned cart message include a discount?', a: 'Not the first one. Most recovered carts come back without a discount, so keep any offer for the third reminder and you avoid paying for sales you would have made anyway.' },
    { q: 'Do I need opt-in to send cart reminders on WhatsApp?', a: 'Yes. Meta requires opt-in before a business messages someone, and a phone number typed at checkout is not consent on its own. Add a WhatsApp opt-in at checkout or on your storefront before you switch reminders on.' },
  ],
};


/**
 * The order notifications page (keyword map #4, PLAN-AND-LOG section 3b, Day 8,
 * 25 Nov 2026). Facts come from the product docs (docs/guides/order-status-updates:
 * order placed, shipped and delivered journeys, no "order confirmed" trigger,
 * fulfilment permissions, cancelled orders stop pending steps, missed webhooks
 * re-read with a duplicate guard, about 20 minutes to set up), Meta's India card
 * in src/data/sources.ts (metaPricing: ₹0.1150 per utility message, re-read
 * 16 Nov 2026) and Shopify's Help Center (customer notifications are email and
 * SMS; Shopify Messaging WhatsApp is marketing only, read 25 Nov 2026).
 */
const ORDERS = {
  hero: {
    lead: 'Shopify WhatsApp ',
    mark: 'Order Notifications',
    sub: 'Shopify WhatsApp order notifications at every stage, from confirmed to delivered, sent from your own number at Meta’s ₹0.1150 rate.',
  },
  film: {
    lg: homeFilm('cod').lg,
    sm: homeFilm('cod').lg,
    poster: homeFilm('cod').poster,
    label: 'TopEdge AI order film: a cash on delivery order is confirmed on WhatsApp before dispatch, and the order is tagged in Shopify',
  },
  pillars: [
    'One journey per stage: order placed, shipped and delivered, each with its own approved template',
    'Utility messages at Meta’s ₹0.1150 in India, no marketing consent needed, 0% markup',
    'A cancelled order stops every pending update, and no stage sends twice',
  ],
  steps: [
    { h: 'Connect Shopify with fulfilment access', p: 'Order and fulfilment webhooks start each journey. Shipped and delivered need fulfilment permissions on the connection; confirmations only need orders.' },
    { h: 'Get one template approved per stage', p: 'Meta Manager’s order lifecycle blueprint prefills confirmed, shipped, out for delivery and delivered, with an image header and a Track order button.' },
    { h: 'Publish the three playbooks', p: 'Order placed, Order shipped and Order delivered each create a journey with the right trigger. Map every variable to an order field so nothing sends blank.' },
    { h: 'Test the whole lifecycle', p: 'Place a test order, then move it through shipped and delivered from the Orders screen. Each stage should send exactly one message.' },
  ],
  bento: [
    { w: true, h: 'The confirmation, the moment the order lands', p: 'Order number, items, total and payment method in an approved utility template. A COD order also gets a confirm or cancel reply.', film: 'cod', label: 'A cash on delivery order is confirmed on WhatsApp before dispatch, and the order is tagged in Shopify' },
    { w: true, h: 'One journey per order stage', p: 'Start from the Order placed, Order shipped and Order delivered playbooks, then change the copy and the waits on a canvas.', film: 'flow', label: 'A WhatsApp journey is built by dragging steps onto a canvas' },
    { w: false, h: '“Where is my order?” goes to the right flow', p: 'Shipping, returns and COD questions in the chat are spotted and routed.', film: 'intent', label: 'A shipping question in the WhatsApp chat is detected and routed to the right flow' },
    { w: false, h: 'Every number, one customer', p: 'The full order history sits beside the chat, across every number and email.', film: 'identity', label: 'Two phone numbers and an email resolve to one customer profile' },
    { w: false, h: 'Then see what the order kept', p: 'Net profit after COD fees, RTO and ad spend, order by order.', film: 'profit', label: 'Net profit after cost of goods, COD fees, RTO, gateway charges and ad spend' },
  ],
  them: 'Shopify’s own notifications',
  switch: [
    { icon: 'flow', topic: 'Channel', them: 'Email, and SMS in supported countries', us: 'WhatsApp from your own number, plus email' },
    { icon: 'identity', topic: 'WhatsApp order updates', them: 'Not offered; Shopify Messaging’s WhatsApp sends marketing to subscribers only', us: 'Utility templates for confirmed, shipped, out for delivery and delivered' },
    { icon: 'percent', topic: 'Price per WhatsApp update in India', them: 'Not available', us: '₹0.1150, Meta’s utility rate, billed by Meta, with 0% markup' },
    { icon: 'ret', topic: 'COD orders', them: 'No confirm or cancel reply before dispatch', us: 'COD confirmation on every plan, COD to prepaid from Growth' },
  ],
  migration: {
    h: 'When Shopify’s own notifications are enough',
    p: 'If most orders are prepaid and your customers read email, Shopify’s built-in confirmation and shipping emails cost nothing. Meta’s free WhatsApp app for Shopify also sends order updates. You need more when COD orders must be confirmed before they ship and replies have to land beside the order.',
  },
  cost: {
    h: 'What a month of order updates costs',
    p: 'Confirmed, shipped and delivered are three utility messages per order. At Meta’s ₹0.1150 each, 500 orders a month is 1,500 updates and ₹172.50 to Meta. At 100 orders it is ₹34.50, at 1,500 orders ₹517.50.',
    stat: '₹172.50',
    statLabel: 'Meta’s bill for three WhatsApp updates on each of 500 orders, before GST',
    src: 'Meta India utility rate ₹0.1150 per delivered message, re-read 24 December 2026. Shopify customer notifications and Shopify Messaging WhatsApp read 24 December 2026.',
  },
  faqs: [
    { q: 'How do I send Shopify order confirmations on WhatsApp?', a: 'Install a WhatsApp app, get an order confirmation approved by Meta as a utility template, and publish a journey on the order placed event. In TopEdge AI that is the Order placed playbook, about 20 minutes from install to a tested message.' },
    { q: 'Can Shopify send order notifications on WhatsApp without an app?', a: 'No. Shopify’s own customer notifications go by email and SMS, and Shopify Messaging’s WhatsApp sends marketing to subscribers only (read 24 December 2026). For WhatsApp order updates you need an app, such as Meta’s free WhatsApp app or TopEdge AI.' },
    { q: 'How much does a WhatsApp order update cost in India?', a: 'Meta charges ₹0.1150 per delivered utility message in India, so confirmed, shipped and delivered cost about ₹0.35 per order. TopEdge AI adds 0% to that; plans start at ₹1,999 a month including GST, or $19 on the Shopify App Store.' },
    { q: 'Do WhatsApp order updates need marketing consent?', a: 'No. Order and shipping updates send as utility templates, which do not need marketing consent. They must stay strictly transactional: one promotional word such as sale or offer gets a utility template rejected.' },
    { q: 'Why do shipped and delivered messages not send when confirmations do?', a: 'Almost always missing fulfilment permissions on the Shopify connection. Confirmations only need order access, so they keep working while shipping updates send nothing; reconnect Shopify and approve the full list.' },
    { q: 'How is a COD confirmation different from an order confirmation?', a: 'A COD confirmation asks the buyer to confirm or cancel before you ship, with quick-reply buttons, and writes the answer back to the Shopify order. TopEdge AI includes COD confirmation on every plan and moves buyers from COD to prepaid from Growth.' },
    { q: 'Which WhatsApp Business API provider works best with Shopify order notifications for Indian stores?', a: 'The one that passes Meta’s ₹0.1150 utility rate through without a markup and writes the buyer’s reply back to the Shopify order. On published rates re-read 24 December 2026, TopEdge AI and Getgabs add 0%, while AiSensy charges ₹0.145 and Interakt’s web Growth plan ₹0.150 for the same message. We sell one of these, so check the three tests below against any provider rather than taking our word for it.' },
    { q: 'Is Meta’s free WhatsApp app enough for Shopify order notifications?', a: 'Yes, if order updates are all you need. Meta’s official app is free to install, rated 4.4 from 1,045 reviews on the Shopify App Store (read 24 December 2026), and you pay Meta’s ₹0.1150 per utility message. It lists no COD confirmation, no journey that branches on a reply and no team inbox, so a COD-heavy store needs something alongside it.' },
  ],
};

/**
 * The RTO reduction page (keyword map #5, PLAN-AND-LOG section 3b, Day 9,
 * 26 Nov 2026). Product facts come from the docs (docs/guides/cod-confirmation:
 * Order placed trigger filtered to COD, Confirm and Cancel quick replies, a
 * 5 to 15 minute wait, branch on the answer from Growth, one follow-up for
 * silence, COD to prepaid from Growth that voids the COD order and creates a
 * paid one, about 25 minutes to set up). Outside figures were re-read on
 * 26 Nov 2026: GoKwik's intent split via First Resort (sources.ts
 * firstResortReturns), Unicommerce's festive COD and prepaid return rates and
 * prepaid conversion (unicommerceRto), Amazon Shipping India's ₹32 support
 * touchpoint (amazonShippingTrueCost). The blog post owns "how to reduce rto";
 * this page owns "rto reduction".
 */
const RTO = {
  hero: {
    lead: 'RTO Reduction for ',
    mark: 'Shopify Stores',
    sub: 'RTO reduction that starts before dispatch: every COD order confirmed on WhatsApp, one reminder for silent buyers, and a prepaid offer.',
  },
  film: {
    lg: homeFilm('cod').lg,
    sm: homeFilm('cod').lg,
    poster: homeFilm('cod').poster,
    label: 'TopEdge AI COD film: a cash on delivery order is confirmed on WhatsApp before dispatch, and the order is tagged in Shopify',
  },
  pillars: [
    'Every COD order gets Confirm and Cancel buttons on WhatsApp within minutes, on every plan',
    'From Growth, the same thread offers a prepaid link that replaces the COD order with a paid one',
    'RTO, COD fees and ad spend in one profit view, order by order, so you see what each fix saved',
  ],
  steps: [
    { h: 'Start from the COD confirmation playbook', p: 'It creates a journey on the Order placed trigger. Add a payment method rule set to COD, so prepaid buyers are never asked to confirm.' },
    { h: 'Get a Confirm and Cancel template approved', p: 'A utility template with quick-reply buttons, sent 5 to 15 minutes after the order. Keep it factual: one offer in the copy turns it into marketing.' },
    { h: 'Branch on the answer and follow up once', p: 'Confirmed orders are tagged for dispatch, cancelled ones stop. Silence gets one more message a few hours later. Branching is on Growth; on Launch you act from the Orders screen.' },
    { h: 'Offer the prepaid switch', p: 'On Growth and above, a payment link in the confirmation replaces the COD order with a paid one, tagged as a conversion so it is not counted twice.' },
  ],
  bento: [
    { w: true, h: 'Every COD order confirmed before it ships', p: 'Confirm and Cancel buttons in an approved utility template, answered in one tap and written back to the Shopify order.', film: 'cod', label: 'A cash on delivery order is confirmed on WhatsApp before dispatch, and the order is tagged in Shopify' },
    { w: true, h: 'See what RTO cost you, order by order', p: 'Net profit after cost of goods, COD fees, RTO and ad spend, so a fix shows up as money, not as message opens.', film: 'profit', label: 'Net profit after cost of goods, COD fees, RTO, gateway charges and ad spend' },
    { w: false, h: 'Address questions reach a person', p: 'Delivery and COD questions in the chat are spotted and routed.', film: 'intent', label: 'A shipping question in the WhatsApp chat is detected and routed to the right flow' },
    { w: false, h: 'One buyer, every number', p: 'The order history sits beside the chat, across every number and email.', film: 'identity', label: 'Two phone numbers and an email resolve to one customer profile' },
    { w: false, h: 'Change the waits on a canvas', p: 'Tune the follow-up and the hold to your category.', film: 'flow', label: 'A WhatsApp journey is built by dragging steps onto a canvas' },
  ],
  them: 'Calling every COD buyer',
  switch: [
    { icon: 'percent', topic: 'Cost per order checked', them: 'Staff time: Amazon Shipping India prices a support touchpoint at ₹32 (20 minutes at ₹96 an hour)', us: '₹0.1150, Meta’s utility rate, plus your plan, with 0% markup' },
    { icon: 'flow', topic: 'When it happens', them: 'When the shift is on and the buyer picks up', us: '5 to 15 minutes after every order, day or night' },
    { icon: 'identity', topic: 'Where the answer goes', them: 'A note someone has to type into the order', us: 'Written to the Shopify order, with the thread beside it' },
    { icon: 'ret', topic: 'Moving buyers to prepaid', them: 'Read a payment link out on the phone', us: 'A prepaid link in the same WhatsApp thread, from Growth' },
  ],
  migration: {
    h: 'When calling is enough',
    p: 'Under about 100 COD orders a month, a founder confirming each order by phone or WhatsApp Business is a fair start, and our own docs suggest a call for high-value orders nobody confirms. Automate when the calls start running behind dispatch.',
  },
  cost: {
    h: 'Why the prepaid switch matters most',
    p: 'In Unicommerce’s 2025 festive quarter, COD orders came back at 58% and prepaid ones at under 15%. The same report says a prepaid incentive converts 20% to 30% of COD intenders, which is why the offer sits inside the confirmation thread.',
    stat: '58%',
    statLabel: 'of COD orders came back in the 2025 festive quarter, against under 15% of prepaid orders',
    src: 'Unicommerce India D2C Report 2026 (410M+ shipments, 6,000+ brands), read 26 November 2026. Support cost: Amazon Shipping India, true cost of shipping per order, read 26 November 2026.',
  },
  faqs: [
    { q: 'What is RTO reduction?', a: 'RTO reduction is the work of stopping COD parcels from coming back to you undelivered. Most of it happens before dispatch: confirming the buyer still wants the order, fixing the address and moving buyers to prepaid. GoKwik puts 60% to 70% of RTOs down to low buying intent, the share a WhatsApp confirmation catches.' },
    { q: 'Which Shopify app helps with RTO reduction?', a: 'An app that confirms COD orders on WhatsApp before dispatch and offers prepaid, such as TopEdge AI, which does both. Courier-side tools handle failed deliveries and courier choice, and checkout apps handle COD fees and part payment. TopEdge AI integrates with GoKwik and Shiprocket.' },
    { q: 'Does COD confirmation actually reduce RTO?', a: 'Yes, for the share caused by impulse, duplicate and mistaken orders, which is the largest part you can remove. It cannot fix wrong addresses found at the door or a buyer who changes their mind after dispatch, so measure RTO on confirmed against unconfirmed orders.' },
    { q: 'Does TopEdge AI handle NDR and failed deliveries?', a: 'No. TopEdge AI confirms COD orders and converts them to prepaid before dispatch; NDR calls and reattempts stay with your courier or shipping aggregator. It also does not offer partial COD.' },
    { q: 'How much does RTO reduction cost on TopEdge AI?', a: 'Plans start at ₹1,999 a month including GST, or $19 on the Shopify App Store, with COD confirmation on every plan and the prepaid switch from Growth at ₹3,999. Meta charges ₹0.1150 per confirmation message in India, with 0% markup from us.' },
    { q: 'Should I turn off COD to cut RTO?', a: 'No. Cash still pays for most Indian ecommerce orders, so turning it off loses real buyers. Confirm every COD order, offer prepaid in the same thread, and remove COD only for past refusers or PIN codes that keep failing.' },
  ],
};

const INTEG = {
  hero: {
    lead: 'Shopify WhatsApp ',
    mark: 'Integration',
    sub: 'A Shopify WhatsApp integration that runs order updates, cart reminders and COD replies on live store data, set up in about 30 minutes.',
  },
  film: {
    lg: homeFilm('flow').lg,
    sm: homeFilm('flow').lg,
    poster: homeFilm('flow').poster,
    label: 'Shopify WhatsApp integration in TopEdge AI: a WhatsApp journey is built by dragging steps onto a canvas',
  },
  pillars: [
    'One Shopify approval connects orders, checkouts, customers and products; you never type your store domain',
    'Meta’s embedded signup connects your own WhatsApp Business Account, so Meta bills you directly at 0% markup',
    'Order, cart and COD journeys start from playbooks and send only once a template shows Approved',
  ],
  steps: [
    { h: 'Connect Shopify', p: 'Settings, Shopify, Connect, then approve the full permission list inside Shopify admin. A partial grant breaks features silently, so approve all of it.' },
    { h: 'Connect WhatsApp', p: 'Settings, WhatsApp, Connect runs Meta’s embedded signup: pick the WhatsApp Business Account and verify the number. Use a number that is not active in the WhatsApp Business app.' },
    { h: 'Sync orders and get a template approved', p: 'Press Sync on Orders and real orders appear within a minute or two. Submit the order template from the Blueprints tab and wait for Approved.' },
    { h: 'Publish one journey and test it', p: 'Publish the Order placed playbook, then check out on your own store with your own phone. The WhatsApp message should arrive within seconds.' },
  ],
  bento: [
    { w: true, h: 'Store activity on the shopper profile', p: 'The web pixel sends store visits, products viewed and checkout drop-off to the same profile as the WhatsApp thread.', film: 'pixel', label: 'Store visits, products viewed and checkout drop-off appear on the shopper profile' },
    { w: true, h: 'COD orders branch on their own', p: 'The payment method on the order decides the path, so only COD buyers are asked to confirm.', film: 'cod', label: 'A cash on delivery order is confirmed on WhatsApp before dispatch, and the order is tagged in Shopify' },
    { w: false, h: 'Checkouts come back', p: 'Abandoned checkouts sync with the cart and the phone number.', film: 'cart', label: 'An abandoned Shopify cart triggers a WhatsApp reminder with the product and a link back to checkout' },
    { w: false, h: 'Customers merge', p: 'Every number and email a buyer used becomes one profile.', film: 'identity', label: 'Two phone numbers and an email resolve to one customer profile' },
    { w: false, h: 'Campaigns from order history', p: 'Send to buyers by what and when they ordered.', film: 'campaigns', label: 'A WhatsApp campaign is sent to a segment built from Shopify order history' },
  ],
  them: 'Your own Cloud API build',
  switch: [
    { icon: 'flow', topic: 'Shopify connection', them: 'Your code subscribes to Shopify webhooks and keeps them alive', us: 'One approval in Shopify admin; webhooks register on install' },
    { icon: 'identity', topic: 'WhatsApp account', them: 'Tokens from the Meta developer console that you store and renew', us: 'Meta’s embedded signup stores a long-lived token for you' },
    { icon: 'percent', topic: 'Template approval', them: 'Checked by hand before a send fails', us: 'A journey sends only templates that show Approved' },
    { icon: 'ret', topic: 'COD and prepaid', them: 'Branch logic and payment links you write', us: 'COD confirmation on every plan, prepaid switch from Growth' },
  ],
  migration: {
    h: 'When your own build makes sense',
    p: 'If you have a developer, one message type and a store that rarely changes, Meta’s Cloud API and Shopify webhooks are enough. Meta’s own free WhatsApp app for Shopify also sends order updates and cart reminders. Buy an integration when COD, branching and an inbox with the order beside each chat start to matter.',
  },
  cost: {
    h: 'Replies in the inbox start free',
    p: 'Since 1 October 2026 Meta gives every business phone number 1,000 free service messages a month, the replies you send inside the 24-hour window. Because TopEdge AI connects your own WhatsApp Business Account and adds 0% markup, that free tier reaches you as Meta sets it. Order updates are utility messages at ₹0.1150 each.',
    stat: '1,000',
    statLabel: 'free service messages a month per business phone number, from Meta, since 1 October 2026',
    src: 'Meta WhatsApp Business Platform pricing, read 24 December 2026 (page updated 15 December 2026). Utility rate from Meta’s India card. Meta’s Shopify app: Shopify App Store listing, read 24 December 2026.',
  },
  faqs: [
    { q: 'How do I connect WhatsApp to Shopify?', a: 'Install an app that links both, then approve it twice: once in Shopify admin for store data and once in Meta’s embedded signup for your WhatsApp Business Account. In TopEdge AI both steps are under Settings and the whole setup, with one approved template and a test order, takes about 30 minutes.' },
    { q: 'Is there a free Shopify WhatsApp integration?', a: 'Yes. Meta’s own WhatsApp app for Shopify is free to install and sends order updates and cart reminders, rated 4.4 from 1,045 reviews (24 December 2026). Meta still charges per message on any app; TopEdge AI starts at ₹1,999 a month including GST and adds COD confirmation and branching.' },
    { q: 'Do I need the WhatsApp Business API for Shopify?', a: 'Yes, for automated messages. Order updates and cart reminders go through Meta’s WhatsApp Cloud API from a WhatsApp Business Account, not the WhatsApp Business app on your phone. TopEdge AI connects that account for you through Meta’s embedded signup.' },
    { q: 'Can I use my existing WhatsApp number?', a: 'Yes, if it is not active in the WhatsApp Business app, or if coexistence is enabled for it. Otherwise move the number off the app first or use a new one; the number needs to receive an SMS or call to verify.' },
    { q: 'What does a Shopify WhatsApp integration cost in India?', a: 'Two parts: the app’s plan and Meta’s fee per message. TopEdge AI is ₹1,999, ₹3,999 or ₹6,499 a month including GST, or $19, $39 or $65 on the Shopify App Store; Meta charges ₹0.1150 per utility message and ₹0.8631 per marketing message in India, with 0% markup from us.' },
    { q: 'What store data does the integration read?', a: 'Orders, checkouts, customers, products and inventory, fulfilments, draft orders and discounts, and the web pixel’s cart events. Each permission powers a named feature, such as COD to prepaid payment links from draft orders; the full list is in the table on this page.' },
  ],
};

/**
 * Pages built from this generator. `index: true` pages are search landing pages
 * as well as ad pages: canonical, in the sitemap, with schema. The ad page that
 * lived at /lp/shopify-whatsapp moved to /whatsapp-app-for-shopify on 20 Nov 2026
 * (owner: rank it on its keyword); /lp/shopify-whatsapp 301s there with the query
 * string, so running ads keep their UTMs and click ids. `attr` is the lp= value
 * attribution sends, kept as it was so reporting does not break.
 */
/**
 * /lp/suite: the one Meta ad page for the whole suite (owner, 7 Dec 2026). No form and no
 * menu: every button opens WhatsApp with the first message typed, and the chatbot takes over.
 * It has its own body, CSS and JS (scripts/lp/suite.*) and is noindex, because the home page
 * already owns this intent in search. WhatsApp links carry data-cta-id and never data-cta:
 * attribution.js counts every data-cta as a trial click and would send an Ads conversion.
 */
const waLink = (text) => `https://wa.me/${COMPANY_PHONE_E164}?text=${encodeURIComponent(text)}`;
const suiteWa = (text) => waLink(`Hi TopEdge AI, I saw your ad. ${text}`);
// Each card names the moment the sale is lost, then what the suite does about it.
const SUITE_CARDS = [
  // Owner, 9 Dec 2026: the first five cards are titled by the feature, not the moment.
  // Owner, 10 Dec 2026: titles and lines rewritten to the owner's exact copy.
  ['pixel', 'Live Shopper Tracking', 'See what people view & the exact step they drop off.'],
  ['optin', 'High-Converting Popups', 'Capture them before visitors leave.'],
  ['cart', 'Smart Cart Recovery', 'Recover high-intent cart abandoners.'],
  ['cod', 'Reduce RTO Risk', 'Verify COD orders or convert to prepaid on WhatsApp.'],
  ['campaigns', 'Smart Marketing', 'Customer-groups for accurate campaigns.'],
  ['profit', 'Sales went up. Did your profit?', 'See what you really kept, after costs.'],
];
// This page takes paid clicks: the font and the poster for this screen start first, and
// the video host is already connected when the film asks for it.
const SUITE_PRELOADS = `
<link rel="preload" href="/fonts/geist-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/marketing/demos/topedge-launch-poster-v6-portrait.webp" as="image" media="(max-width:48rem)" fetchpriority="high">
<link rel="preload" href="/marketing/demos/topedge-launch-poster-v6.webp" as="image" media="(min-width:48.01rem)" fetchpriority="high">
<link rel="preconnect" href="${MEDIA_ORIGIN}">`;
// Owner, 10 Dec 2026: the /lp/suite hero shows a few colour logos with no title. Only logos
// that stay readable in colour on the dark hero are picked; the full strip stays below.
// Owner, 10 Dec 2026: four only (fits one row on phones). Owner, 11 Dec 2026: new client set;
// logos marked "dark" in trustBrands.json are dark ink, so they are whitened on the dark hero.
const SUITE_HERO_LOGOS = ['Clothra', 'LovenBook', 'Aurora', 'Apex Light'];
function suiteMap() {
  const tp = '<span class="tp"><svg aria-hidden="true"><use href="#gs"/></svg>Trustpilot</span>';
  const brands = JSON.parse(fs.readFileSync(path.join(root, 'src/marketing/data/trustBrands.json'), 'utf8'));
  const quotes = SOCIAL_PROOF.trustpilot.quotes;
  const apex = SOCIAL_PROOF.customers.find((c) => c.slug === 'apex-light');
  const devansh = SOCIAL_PROOF.reviews.find((r) => r.author === 'Devansh Patel');
  const phunt = `<span class="tp">${PH_MARK}Product Hunt</span>`;
  return {
    WA: esc(suiteWa('Set it up for my Shopify store.')),
    HERO_BRANDS: SUITE_HERO_LOGOS.map((n) => brands.find((b) => b.name === n))
      .map((b) => `<li><img src="${b.src}" alt="${esc(b.name)}" width="${b.w}" height="112" decoding="async"${b.dark ? ' class="wh"' : ''}></li>`)
      .join(''),
    TICKS: '<svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="#34b7f1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m1 5.5 3 3 6-7M7.5 8l.5.5L14 1.5"/></svg>',
    PER_DAY: esc(String(planPricing(plans[0], 'yearly').perDayLabel).match(/₹[\d,]+/)[0]),
    FILM_LG: cdnShort('/marketing/demos/topedge-launch-v6.mp4'),
    FILM_SM: cdnShort('/marketing/demos/topedge-launch-v6-portrait.mp4'),
    FILM_POSTER: '/marketing/demos/topedge-launch-poster-v6.webp',
    FILM_POSTER_SM: '/marketing/demos/topedge-launch-poster-v6-portrait.webp',
    BRANDS: [0, 1]
      .flatMap((copy) =>
        brands.map(
          (b) => copy
          ? `<li aria-hidden="true"><img src="${b.src}" alt="" width="${b.w}" height="112" loading="lazy"></li>`
          : `<li><img src="${b.src}" alt="${esc(b.name)}" width="${b.w}" height="112" loading="lazy" decoding="async"></li>`,
        ),
      )
      .join(''),
    TP: tp,
    Q0_TEXT: esc(quotes[0].text),
    Q0_AUTHOR: esc(quotes[0].author),
    // Only words on record in socialProof.json: a brand's quote goes there first,
    // once the brand has given it to us.
    REVIEWS: [
      { art: 'apex-light', logo: '<img src="/marketing/reviews/apex-light-logo.webp" alt="" width="389" height="161" loading="lazy">', h: 'Recovery sequences finally feel like Apex', text: apex.quote, by: apex.person, from: '<img src="/trust/brands/apex-light.webp" alt="Apex Light" width="173" height="112" loading="lazy">' },
      { art: 'order', logo: tp, h: 'The better USP they have is the after support', text: quotes[2].text, by: quotes[2].author, from: tp },
      // Two of the review's sentences, word for word; the headline is its last one.
      { art: 'cart', logo: phunt, h: 'This tool is honestly a no-brainer', text: devansh.text.split(' The whole setup')[0], by: devansh.author, from: phunt },
    ]
      .map((q) => {
        if (![apex.quote, quotes[2].text, devansh.text].some((t) => t.toLowerCase().includes(q.h.toLowerCase()))) throw new Error(`review headline is not in the review: ${q.h}`);
        return `<blockquote class="rv"><div class="rv-t"><img class="rv-a" src="/marketing/reviews/${q.art}.webp" alt="" width="800" height="480" loading="lazy">${q.logo}</div><h3>&ldquo;${esc(q.h)}&rdquo;</h3><p>${esc(q.text)}</p><footer><i aria-hidden="true">${esc(q.by[0])}</i><span><b>${esc(q.by)}</b>${q.from}</span></footer></blockquote>`;
      })
      .join(''),
    CARDS: SUITE_CARDS.map(([film, h, p]) => {
      const f = homeFilm(film);
      return `<article class="card"><video class="clip" muted loop playsinline preload="none" data-poster="${f.posterSm.replace('.jpg', '.webp')}" data-src="${f.sm}" width="720" height="900" aria-label="${esc(h)}"></video><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`;
    }).join('\n'),
    // Same list as /pricing (IncludedFeatures.tsx).
    INCLUDED: JSON.parse(fs.readFileSync(path.join(root, 'src/marketing/data/includedFeatures.json'), 'utf8'))
      .map((g) => `<div><h4>${esc(g.title)}</h4><ul>${g.items
        .map((i) => `<li><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10"/><path d="m6.500 10.200 2.400 2.400 4.600-5"/></svg>${esc(i.name ? `${i.name} (${i.note})` : i)}</li>`)
        .join('')}</ul></div>`)
      .join(''),
    // Same board as /pricing (PlanGrid.tsx): one colour per plan, limits as label and value.
    PLANS: plans
      .map((p) => {
        const y = planPricing(p, 'yearly');
        const row = (label, value, off) => `<li${off ? ' class="off"' : ''}><span>${label}</span><b>${value}</b></li>`;
        const gate = (label, on) => row(label, on ? 'Included' : `Not on ${esc(p.displayName)}`, !on);
        return `<article class="pl pl-${esc(p.slug)}"><div class="pl-h"><h3>${esc(p.displayName)} Plan${p.emphasis ? '<i>Most popular</i>' : ''}</h3><p class="pl-p"><span class="y">${esc(y.effectiveMonthlyLabel)}</span><span class="mo">${esc(p.monthlyPriceLabel)}</span></p><p class="pl-d"><span class="y">a month, billed yearly, GST included</span><span class="mo">a month, GST included</span></p><a class="pl-c" data-cta-id="suite_plan_${esc(p.slug)}_whatsapp" href="${esc(waLink(`Hey, i want to start 14-days free trial of your ${p.displayName} plan for D2C Brand.`))}"><svg class="ic" aria-hidden="true"><use href="#wa"/></svg>Start 14-days free trial</a></div><ul class="pl-l">${row('Orders a month', INR(p.ordersPerCycle))}${row('Campaign and email sends', INR(p.campaignEmailSendsPerCycle))}${row('COD confirmation', 'Included')}${gate('COD to prepaid', p.features.journeyCodPrepaid)}${gate('Journey Branch', p.features.journeyBranch)}${row('Send priority', esc(dispatchLabel(p.features.dispatchPriority)))}<li class="all"><b>20+ features included with <svg viewBox="0 0 24 12" width="26" height="13" role="img" aria-label="unlimited" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 6C10 3 8.5 1.5 6 1.5a4.5 4.5 0 0 0 0 9C8.5 10.5 10 9 12 6s3.500-4.500 6-4.500a4.500 4.500 0 0 1 0 9C15.500 10.500 14 9 12 6Z"/></svg> usage</b></li></ul></article>`;
      })
      .join(''),
  };
}

const PAGES = [
  {
    slug: 'shopify-whatsapp',
    attr: 'shopify-whatsapp',
    template: 'shopify-whatsapp',
    out: 'whatsapp-app-for-shopify',
    index: true,
    title: 'WhatsApp App for Shopify: Cart Recovery & COD | TopEdge AI',
    description:
      'WhatsApp app for Shopify India: recover carts, confirm COD orders and send order updates on WhatsApp. 0% Meta markup, 14-day free trial.',
    name: 'WhatsApp App for Shopify',
    hero: HERO_VARIANTS.platform,
    variants: HERO_VARIANTS,
    film: VIDEO,
    pillars: PILLARS,
    bento: BENTO,
    steps: STEPS,
    faqs: FAQS,
  },
  {
    slug: 'whatsapp-abandoned-cart-recovery-app',
    attr: 'cart-recovery-app',
    template: 'whatsapp-abandoned-cart-recovery-app',
    out: 'whatsapp-abandoned-cart-recovery-app',
    index: true,
    title: 'WhatsApp Abandoned Cart Recovery App for Shopify',
    description:
      'WhatsApp abandoned cart recovery app for Shopify. Install it to send 3 timed reminders, stopped on purchase, at Meta’s ₹0.8631 each. 14-day free trial.',
    name: 'WhatsApp Abandoned Cart Recovery App for Shopify',
    hero: CART.hero,
    variants: {},
    film: CART.film,
    pillars: CART.pillars,
    bento: CART.bento,
    steps: CART.steps.map((x, i) => ({ mark: `<span class="stp-n">${i + 1}</span>`, h: x.h, p: x.p })),
    faqs: CART.faqs,
  },
  {
    slug: 'shopify-whatsapp-order-notifications',
    attr: 'order-notifications',
    template: 'shopify-whatsapp-order-notifications',
    out: 'shopify-whatsapp-order-notifications',
    index: true,
    title: 'Shopify WhatsApp Order Notifications (India) | TopEdge AI',
    description:
      'Shopify WhatsApp order notifications for Indian stores: confirmed, shipped and delivered updates as utility messages at Meta’s ₹0.1150, 0% markup.',
    name: 'Shopify WhatsApp Order Notifications',
    hero: ORDERS.hero,
    variants: {},
    film: ORDERS.film,
    pillars: ORDERS.pillars,
    bento: ORDERS.bento,
    steps: ORDERS.steps.map((x, i) => ({ mark: `<span class="stp-n">${i + 1}</span>`, h: x.h, p: x.p })),
    faqs: ORDERS.faqs,
    extra: ORDERS,
  },
  {
    slug: 'rto-reduction-shopify',
    attr: 'rto-reduction',
    template: 'rto-reduction-shopify',
    out: 'rto-reduction-shopify',
    index: true,
    title: 'RTO Reduction for Shopify: Cut COD Returns | TopEdge AI',
    description:
      'RTO reduction for Shopify stores in India: confirm every COD order on WhatsApp at ₹0.1150, remind silent buyers and offer prepaid. 14-day free trial.',
    name: 'RTO Reduction for Shopify Stores',
    hero: RTO.hero,
    variants: {},
    film: RTO.film,
    pillars: RTO.pillars,
    bento: RTO.bento,
    steps: RTO.steps.map((x, i) => ({ mark: `<span class="stp-n">${i + 1}</span>`, h: x.h, p: x.p })),
    faqs: RTO.faqs,
    extra: RTO,
  },
  {
    slug: 'shopify-whatsapp-integration',
    attr: 'shopify-integration',
    template: 'shopify-whatsapp-integration',
    out: 'shopify-whatsapp-integration',
    index: true,
    title: 'Shopify WhatsApp Integration India | Meta Cloud API',
    description:
      'A Shopify WhatsApp integration connects your store by OAuth and the Meta Cloud API, syncing carts, orders and the COD flag. India rates at 0% markup.',
    name: 'Shopify WhatsApp Integration',
    hero: INTEG.hero,
    variants: {},
    film: INTEG.film,
    pillars: INTEG.pillars,
    bento: INTEG.bento,
    steps: INTEG.steps.map((x, i) => ({ mark: `<span class="stp-n">${i + 1}</span>`, h: x.h, p: x.p })),
    faqs: INTEG.faqs,
    extra: INTEG,
  },
  {
    slug: 'suite',
    attr: 'suite',
    template: 'suite',
    out: 'lp/suite',
    index: false,
    own: suiteMap,
    title: 'TopEdge AI: the all-in-one suite for Shopify stores',
    ogTitle: 'One software to replace 10+ Shopify apps | TopEdge AI',
    description: 'Recover carts, confirm COD and sell again on WhatsApp. Claim a free setup from the TopEdge AI team. 14 days free access.',
    name: 'TopEdge AI suite',
    hero: { lead: '', mark: '', sub: '' },
    variants: {},
    pillars: [],
    bento: [],
    steps: [],
    faqs: [],
  },
];

const priceNumber = (label) => Number(String(label).replace(/[^0-9.]/g, ''));

/** Schema for an indexable page: the same Organization @id the site uses, so they merge. */
function jsonLdHtml(page) {
  const url = `${SITE}/${page.out}`;
  const graph = [
    {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: 'TopEdge AI',
      alternateName: ['TopEdge', LEGAL_NAME],
      url: SITE,
      logo: { '@type': 'ImageObject', url: `${SITE}/og-image.png` },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'TopEdge AI',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, Shopify',
      url: SITE,
      publisher: { '@id': `${SITE}/#organization` },
      offers: plans.map((p) => ({
        '@type': 'Offer',
        name: p.displayName,
        price: priceNumber(p.monthlyPriceLabel),
        priceCurrency: 'INR',
        url: `${SITE}/pricing`,
      })),
    },
    { '@type': 'WebPage', '@id': url, url, name: page.name, description: page.description, inLanguage: 'en-IN' },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: page.name, item: url },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;
}

// Share cards (11 Dec 2026): one per route, drawn by scripts/og/render-og-cards.mjs into
// public/share/. The same manifest feeds MarketingSEO for the React pages.
const SHARE = JSON.parse(fs.readFileSync(new URL('../src/marketing/data/generated/shareCards.json', import.meta.url), 'utf8'));
function shareCard(route) {
  const hit = SHARE.exact[route];
  if (!hit) throw new Error(`No share card for ${route}: add it to scripts/og/cards.mjs and run scripts/og/render-og-cards.mjs`);
  return { src: hit.src, w: SHARE.width, h: SHARE.height, alt: hit.alt };
}

/**
 * Link-preview tags. Every page gets them, noindex ones included: /lp/suite is pasted into
 * WhatsApp and ads, and until 8 Dec 2026 it carried no og:image at all, so chat apps showed
 * a bare link. The picture is the route's share card; a page can override it with `og: { src, w, h, alt }`.
 */
function ogTags(page, url) {
  const og = page.og || shareCard(`/${page.out}`);
  const img = `${SITE}${og.src}`;
  return `<meta property="og:type" content="website">
<meta property="og:site_name" content="TopEdge AI">
<meta property="og:title" content="${esc(page.ogTitle || page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="${og.w}">
<meta property="og:image:height" content="${og.h}">
<meta property="og:image:alt" content="${esc(og.alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.ogTitle || page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">
<meta name="twitter:image" content="${img}">
<meta name="twitter:image:alt" content="${esc(og.alt)}">`;
}

function headSeo(page) {
  const url = `${SITE}/${page.out}`;
  if (!page.index) return `<meta name="robots" content="noindex,nofollow">\n${ogTags(page, url)}`;
  return `<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${url}">
${ogTags(page, url)}
${jsonLdHtml(page)}`;
}

// Tagging is optional: with neither id set the page makes no analytics request at all.
// When set, gtag.js loads only after the window `load` event, so it cannot delay first paint.
//
// Both ids matter and they do different jobs. GA4 measures; the Google Ads tag (AW-) is
// what builds the remarketing audience and receives conversions. These pages ARE the ad
// traffic, so without the AW tag here there is no retargeting list to build from the
// people the ads were bought for.
//
// Consent mirrors src/marketing/lib/analytics.ts: ad signals granted by default because
// this account advertises in India, denied across the EEA/UK/CH by a region-scoped
// default. The previous blanket `ad_storage: denied` stopped remarketing lists
// populating anywhere, which quietly made retargeting impossible.
const viteEnv = resolveViteEnv();
const gaId = String(viteEnv.VITE_GA_MEASUREMENT_ID || '').trim();
const adsId = String(viteEnv.VITE_GOOGLE_ADS_ID || '').trim();
const GA_OK = /^G-[A-Z0-9]{4,}$/.test(gaId);
const ADS_OK = /^AW-[0-9]{6,}$/.test(adsId);
const tagId = GA_OK ? gaId : ADS_OK ? adsId : '';
const DENY_REGION =
  "['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH']";
// `AW-xxx/label` for the "reached signup" conversion, or '' to send nothing.
// Both halves must be present: a send_to without a label is not a valid conversion.
// NOT VITE_GOOGLE_ADS_SIGNUP_LABEL. That label belongs to the dashboard's
// "account created" conversion; sharing it made every trial-button click count as a
// signup in Google Ads (3 reported conversions, 0 real accounts, 18 Oct 2026).
const adsLpCtaLabel = String(viteEnv.VITE_GOOGLE_ADS_LP_CTA_LABEL || '').trim();
const ADS_SEND_TO = ADS_OK && adsLpCtaLabel ? `${adsId}/${adsLpCtaLabel}` : '';
// Partner click beacon origin for attribution.js (same default as src/marketing/lib/partnerRef.ts).
const PARTNERS_API = String(viteEnv.VITE_PARTNERS_API_URL || 'https://partners-api.topedgeai.com')
  .trim()
  .replace(/\/+$/, '');
const analytics = tagId
  ? `<script>
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:${DENY_REGION},wait_for_update:500});
gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});
gtag('js',new Date());
${GA_OK ? `gtag('config','${gaId}');\n` : ''}${ADS_OK ? `gtag('config','${adsId}');\n` : ''}addEventListener('load',function(){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${tagId}';document.head.appendChild(s)});
</script>
`
  : '';

// PostHog and the rest of the tracking layer (docs/tracking-plan.md): a few hundred
// bytes of inline loader that pulls /te-track.js after `load` + idle. The tracker is
// built from the React app's own tracking modules (scripts/build-static-tracker.mjs),
// so these pages send the same events with the same properties, honour the same
// consent choice and use the same PostHog options as every other page.
//
// `cross_subdomain_cookie` (in posthog-config.json) is still the load-bearing
// option: the id cookie lives on `.topedgeai.com`, so the same person keeps one
// identity when the CTA sends them to dash.topedgeai.com.
const trackingJs = trackingLoaderJs(viteEnv);

// The static legal pages get the same loader, between markers, on every build.
for (const legal of ['privacy.html', 'terms.html']) {
  injectTracking(path.join(root, 'public', legal), trackingSnippet(viteEnv));
}

/**
 * The stylesheet ships inline, so every byte of it is page weight against the 60 KB
 * budget. Comments and indentation are for whoever edits base.css next, not for the
 * browser: they are dropped here rather than written out of the source. CSS has no
 * line-sensitive syntax and the file has no `/*` inside a string, so this is safe.
 */
/**
 * Same reasoning for the two inline scripts. Only whole-line `//` comments and the
 * leading indentation go: stripping mid-line would have to tell a comment from a URL
 * or a regex literal, and neither file has a comment that does not own its line.
 */
const squashJs = (src) =>
  src
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('//'))
    .join('\n');

/**
 * Markup indentation is 3 KB of the page: it buys nothing a reader can see and
 * it is the first thing to go when the budget binds. Only the leading run goes,
 * and the newline stays, so every line break still collapses to the single
 * space it already was between two inline elements. Nothing here is inside a
 * <pre> or a <textarea>, where the whitespace would be the content.
 */
const squashHtml = (src) =>
  src
    .split('\n')
    .map((l) => l.replace(/^[\t ]+/, ''))
    .filter(Boolean)
    .join('\n');

const squashCss = (src) =>
  src
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .join('');

const css = squashCss(fs.readFileSync(path.join(lpDir, 'base.css'), 'utf8'));
const attribution = squashJs(fs.readFileSync(path.join(lpDir, 'attribution.js'), 'utf8'));
const behavior = squashJs(fs.readFileSync(path.join(lpDir, 'page.js'), 'utf8'));

// Function replacers: a catalog string containing `$&` must never be interpreted as a pattern.
const variantCss = Object.keys(PROOF_VARIANTS)
  .filter((k) => k !== 'platform')
  .map((k) => `html[data-v="${k}"] .pf[data-pf="platform"]{display:none}html[data-v="${k}"] .pf[data-pf="${k}"]{display:grid}`)
  .join('');


/**
 * Drop CSS rules whose class selectors match nothing on this page.
 *
 * base.css serves every page this generator builds, and since 20 Nov 2026 the
 * platform panels play films instead of drawn illustrations, so the drawing
 * rules are dead weight on every page. Rather than hand-delete them (and lose
 * them for a page that might want one back), each page keeps only the rules it
 * can use. A class counts as used when it appears in the page markup or as a
 * word anywhere in the page's scripts (page.js adds `on`, `is-solid`, `js-rv`).
 * At-rules recurse; keyframes and font-face blocks are kept whole.
 */
function usedClasses(markupParts, scriptParts) {
  const set = new Set();
  for (const h of markupParts) for (const m of h.matchAll(/class="([^"]+)"/g)) m[1].split(/\s+/).forEach((c) => set.add(c));
  for (const j of scriptParts) for (const m of j.matchAll(/[A-Za-z][\w-]*/g)) set.add(m[0]);
  return set;
}

function blockEnd(src, open) {
  let depth = 1;
  let j = open + 1;
  while (depth && j < src.length) {
    if (src[j] === '{') depth++;
    else if (src[j] === '}') depth--;
    j++;
  }
  return j;
}

function purgeCss(src, used) {
  let out = '';
  let i = 0;
  while (i < src.length) {
    const open = src.indexOf('{', i);
    if (open < 0) break;
    const head = src.slice(i, open);
    if (head.startsWith('@media') || head.startsWith('@supports') || head.startsWith('@container')) {
      const end = blockEnd(src, open);
      const inner = purgeCss(src.slice(open + 1, end - 1), used);
      if (inner) out += `${head}{${inner}}`;
      i = end;
      continue;
    }
    if (head.startsWith('@')) {
      const end = blockEnd(src, open);
      out += src.slice(i, end);
      i = end;
      continue;
    }
    const close = src.indexOf('}', open);
    const keep = head
      .split(',')
      .filter((sel) => [...sel.matchAll(/\.([A-Za-z][\w-]*)/g)].every((m) => used.has(m[1])));
    if (keep.length) out += `${keep.join(',')}${src.slice(open, close + 1)}`;
    i = close + 1;
  }
  return out;
}

const fill = (tpl, map) => tpl.replace(/\{\{([A-Z0-9_]+)\}\}/g, (m, k) => (k in map ? map[k] : m));

for (const page of PAGES) {
  const body = fill(fs.readFileSync(path.join(lpDir, `${page.template}.body.html`), 'utf8'), {
    PLAN_CARDS: planCards(page.attr),
    QUOTES: quotesHtml,
    NAV: navHtml(page.attr),
    FOOTER: footHtml(`/${page.out}`),
    PATHS: pathsHtml(page.attr),
    BENTO: bentoHtml(page.bento),
    POSTS: postsHtml,
    SWITCH_ROWS: switchHtml,
    TP_STAR,
    INCLUDED_LIST: includedHtml,
    PILLARS: pillarsHtml(page.pillars),
    STRIP_LOGOS: stripHtml,
    STRIP_BADGES: badgesHtml,
    FILM: filmHtml(page.film),
    SLUG: page.attr,
    SIGNUP_FALLBACK: SIGNUP_FALLBACK(page.attr),
    SHOPIFY_URL,
    HELP_WHATSAPP_URL: esc(HELP_WHATSAPP_URL),
    COMPANY_PHONE: esc(COMPANY_PHONE),
    TRIAL_SHORT,
    HERO_LEAD: esc(page.hero.lead),
    HERO_MARK: esc(page.hero.mark),
    HERO_SUB: esc(page.hero.sub),
    HERO_PROOF: heroProof(),
    PROOF_BLOCKS: proofHtml(),
    STEPS: page.steps.map(
      (x, i) => `      <li class="stp" data-rv style="--d:${i * 70}ms"><b class="stp-m">${x.mark}</b><h3>${esc(x.h)}</h3><p>${esc(x.p)}</p></li>`,
    ).join('\n'),
    FAQS: page.faqs.map(
      (f, i) => `      <details class="fq"><summary><span>${i + 1}. ${esc(f.q)}</span><i aria-hidden="true"></i></summary><p>${esc(f.a)}</p></details>`,
    ).join('\n'),
    LAUNCH_YEARLY: esc(planPricing(plans[0], 'yearly').effectiveMonthlyLabel),
    OPTIONS: optionsHtml,
    TRIAL_DAYS: String(TRIAL.days),
    MIGRATION_H: esc(MIGRATION.h),
    MIGRATION_P: esc(MIGRATION.p),
    SHOPIFY_BTN: SHOPIFY_BUTTON,
    FREE_NOTE,
    HERO_VARIANTS_JSON: JSON.stringify(page.variants).replace(/</g, '\\u003c'),
    CART_SWITCH_ROWS: switchRows(CART.switch),
    CART_THEM: esc(CART.them),
    CART_MIG_H: esc(CART.migration.h),
    CART_MIG_P: esc(CART.migration.p),
    CART_COST: costHtml(CART.cost),
    PAGE_SWITCH_ROWS: page.extra ? switchRows(page.extra.switch) : '',
    PAGE_THEM: page.extra ? esc(page.extra.them) : '',
    PAGE_MIG_H: page.extra ? esc(page.extra.migration.h) : '',
    PAGE_MIG_P: page.extra ? esc(page.extra.migration.p) : '',
    PAGE_COST: page.extra ? costHtml(page.extra.cost) : '',
    LEGAL_NAME: esc(LEGAL_NAME),
    COMPANY_EMAIL: esc(COMPANY_EMAIL),
    ...(page.own ? page.own() : {}),
  });
  const pageCss = page.own ? squashCss(fs.readFileSync(path.join(lpDir, `${page.template}.css`), 'utf8')) : css + variantCss + GLYPH_CSS;
  const pageJs = page.own ? squashJs(fs.readFileSync(path.join(lpDir, `${page.template}.js`), 'utf8')) : behavior;

  const html = squashHtml(`<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
${headSeo(page)}
<meta name="theme-color" content="#7C3AED">
<link rel="icon" type="image/png" sizes="96x96" href="/favicon.png">${page.slug === 'suite' ? SUITE_PRELOADS : ''}
<style>${purgeCss(pageCss, usedClasses([body, analytics], [pageJs, attribution]))}</style>
</head>
<body${MEDIA_ORIGIN ? ` data-cdn="${MEDIA_ORIGIN}"` : ''}>
${SPRITE}
${body}
${analytics}<script>
${pageJs}
</script>
<script>
${attribution.replaceAll('{{SLUG}}', page.attr).replaceAll('{{ADS_SEND_TO}}', ADS_SEND_TO).replaceAll('{{SIGNUP_URL}}', DASH_SIGNUP).replaceAll('{{PARTNERS_API}}', PARTNERS_API)}${trackingJs ? `\n${trackingJs}` : ''}
</script>
</body>
</html>
`);

  // Guardrails: fail the build rather than ship a page that breaks the ad-page contract.
  // Content assertions live in scripts/check-landing-pages.mjs (npm run check:lp).
  const bytes = Buffer.byteLength(html);
  // Markup-shape rules read the document with inline <script> bodies removed:
  // JS source is not markup, and a tag name inside a comment or string is not
  // an element. Byte budget still measures the real, whole file.
  const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
  const problems = [];
  if (bytes > BUDGET)
    problems.push(
      `${bytes} bytes exceeds the ${BUDGET} byte budget` +
        (ENV_ALLOWANCE ? ` (${MAX_BYTES} less a ${ENV_ALLOWANCE} byte allowance for the env Netlify has and this machine does not)` : ''),
    );
  if (page.index) {
    if (!html.includes(`<link rel="canonical" href="${SITE}/${page.out}">`)) problems.push('missing canonical');
    if ((markup.match(/<h1\b/g) || []).length !== 1) problems.push('needs exactly one h1');
  } else if (!html.includes('<meta name="robots" content="noindex,nofollow">')) problems.push('missing noindex');
  if (/\{\{[A-Z0-9_]+\}\}/.test(html)) problems.push('unreplaced {{placeholder}}');
  if (/<script[^>]+src=|<link[^>]+rel="stylesheet"|fonts\.googleapis/.test(html)) problems.push('external script/stylesheet/font');
  if (/<iframe\b/.test(markup)) problems.push('iframe not allowed');
  // A hero film is allowed since 2026-10-07, but only on the terms that keep
  // first paint instant: it must weigh nothing until someone presses play.
  // check:lp asserts the rest (poster, playsinline, controls, aria-label).
  for (const v of markup.match(/<video\b[^>]*>/g) || []) {
    if (!/\bpreload="none"/.test(v)) problems.push('<video> without preload="none"');
    if (/\bautoplay\b/.test(v)) problems.push('<video> must not autoplay');
    if (!/\bposter="/.test(v)) problems.push('<video> without a poster');
  }
  if (problems.length) {
    console.error(`✖ /${page.out}: ${problems.join('; ')}`);
    process.exit(1);
  }

  const outDir = path.join(root, 'public', page.out);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  console.log(`✅ public/${page.out}/index.html (${(bytes / 1024).toFixed(1)} KB)`);
}
