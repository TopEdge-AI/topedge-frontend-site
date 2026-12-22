/**
 * Pure classification rules for the tracking layer: no DOM, no storage, no
 * import.meta. Everything here is unit-tested in tests/tracking/*.test.ts, and the
 * static-page tracker (scripts/lp/tracking.js) repeats the same rules in plain JS;
 * scripts/check-tracking.mjs runs both over the same cases so they cannot drift.
 */

/* ------------------------------------------------------------------ */
/* Channels                                                            */
/* ------------------------------------------------------------------ */

export const CHANNELS = [
  'organic_search',
  'ai_assistant',
  'paid_search',
  'paid_social',
  'social',
  'email',
  'partner',
  'referral',
  'direct',
] as const;
export type Channel = (typeof CHANNELS)[number];

const SEARCH_HOSTS: Array<[RegExp, string]> = [
  [/(^|\.)google\./, 'google'],
  [/(^|\.)bing\.com$/, 'bing'],
  [/(^|\.)duckduckgo\.com$/, 'duckduckgo'],
  [/(^|\.)search\.yahoo\.com$|(^|\.)yahoo\.com$/, 'yahoo'],
  [/(^|\.)yandex\./, 'yandex'],
  [/(^|\.)baidu\.com$/, 'baidu'],
  [/(^|\.)ecosia\.org$/, 'ecosia'],
  [/(^|\.)search\.brave\.com$/, 'brave'],
  [/(^|\.)naver\.com$/, 'naver'],
];

/** AI assistants that link out to sources. Host first, then the utm_source they append. */
const AI_HOSTS: Array<[RegExp, string]> = [
  [/(^|\.)chatgpt\.com$|(^|\.)chat\.openai\.com$/, 'chatgpt'],
  [/(^|\.)perplexity\.ai$/, 'perplexity'],
  [/(^|\.)gemini\.google\.com$|(^|\.)bard\.google\.com$/, 'gemini'],
  [/(^|\.)copilot\.microsoft\.com$/, 'copilot'],
  [/(^|\.)claude\.ai$/, 'claude'],
  [/(^|\.)you\.com$/, 'you'],
  [/(^|\.)phind\.com$/, 'phind'],
  [/(^|\.)deepseek\.com$/, 'deepseek'],
  [/(^|\.)meta\.ai$/, 'meta_ai'],
  [/(^|\.)grok\.com$/, 'grok'],
];
const AI_UTM = /^(chatgpt(\.com)?|openai|perplexity(\.ai)?|gemini|copilot|claude(\.ai)?|phind|you\.com|deepseek|meta\.ai|grok)$/i;

const SOCIAL_HOSTS: Array<[RegExp, string]> = [
  [/(^|\.)facebook\.com$|(^|\.)fb\.com$|(^|\.)fb\.me$/, 'facebook'],
  [/(^|\.)instagram\.com$/, 'instagram'],
  [/(^|\.)linkedin\.com$|(^|\.)lnkd\.in$/, 'linkedin'],
  [/(^|\.)twitter\.com$|(^|\.)x\.com$|(^|\.)t\.co$/, 'x'],
  [/(^|\.)youtube\.com$|(^|\.)youtu\.be$/, 'youtube'],
  [/(^|\.)reddit\.com$/, 'reddit'],
  [/(^|\.)quora\.com$/, 'quora'],
  [/(^|\.)pinterest\./, 'pinterest'],
  [/(^|\.)whatsapp\.com$|(^|\.)wa\.me$/, 'whatsapp'],
  [/(^|\.)t\.me$|(^|\.)telegram\.org$/, 'telegram'],
  [/(^|\.)threads\.net$/, 'threads'],
];

const SOCIAL_UTM = /^(facebook|fb|instagram|ig|linkedin|twitter|x|youtube|reddit|quora|pinterest|whatsapp|telegram|threads)$/i;
const PAID_MEDIUM = /^(cpc|ppc|paid|paidsearch|paid_search|cpm|display|paid_social|paidsocial|social_paid|ads?)$/i;

function match(host: string, table: Array<[RegExp, string]>): string {
  for (const [re, name] of table) if (re.test(host)) return name;
  return '';
}

/** Lowercased host of a URL string, or '' when it is not a URL. */
export function hostOf(url: string | null | undefined): string {
  if (!url) return '';
  try {
    return new URL(url).hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return '';
  }
}

/** True for our own hosts: a referrer from here is a navigation, not a source. */
export function isOwnHost(host: string): boolean {
  return host === 'topedgeai.com' || host.endsWith('.topedgeai.com') || host === 'localhost' || host === '127.0.0.1';
}

export type Touch = { channel: Channel; source: string; campaign: string };

/**
 * Where did this visit come from?
 *
 * Order matters: partner link, then paid click ids, then UTMs, then the referrer host.
 * Returns null when the referrer is our own site and nothing in the URL names a
 * source, which means "same visit, keep the last touch you already have".
 */
export function classifyTouch(referrer: string, search: string): Touch | null {
  const p = new URLSearchParams(search || '');
  const get = (k: string) => (p.get(k) || '').trim().toLowerCase().slice(0, 80);
  const utmSource = get('utm_source');
  const utmMedium = get('utm_medium');
  const campaign = get('utm_campaign');
  const refHost = hostOf(referrer);

  if (/^[a-z0-9-]{3,24}$/.test(get('via'))) {
    return { channel: 'partner', source: get('via'), campaign };
  }
  if (get('gclid') || get('gbraid') || get('wbraid')) {
    return { channel: 'paid_search', source: utmSource || 'google', campaign };
  }
  if (get('fbclid') && PAID_MEDIUM.test(utmMedium)) {
    return { channel: 'paid_social', source: utmSource || 'meta', campaign };
  }
  if (utmSource || utmMedium) {
    if (AI_UTM.test(utmSource)) return { channel: 'ai_assistant', source: utmSource.replace(/\.(com|ai)$/, ''), campaign };
    if (/^e-?mail|newsletter$/i.test(utmMedium)) return { channel: 'email', source: utmSource || 'email', campaign };
    if (PAID_MEDIUM.test(utmMedium)) {
      const social = SOCIAL_UTM.test(utmSource) || /social/.test(utmMedium);
      return { channel: social ? 'paid_social' : 'paid_search', source: utmSource || 'unknown', campaign };
    }
    if (SOCIAL_UTM.test(utmSource) || /social/.test(utmMedium)) return { channel: 'social', source: utmSource, campaign };
    if (utmMedium === 'partner' || utmMedium === 'affiliate') return { channel: 'partner', source: utmSource, campaign };
    if (utmMedium === 'organic') return { channel: 'organic_search', source: utmSource, campaign };
    return { channel: 'referral', source: utmSource || refHost || 'unknown', campaign };
  }
  if (refHost && isOwnHost(refHost)) return null;
  if (!refHost) return { channel: 'direct', source: 'direct', campaign: '' };
  const ai = match(refHost, AI_HOSTS);
  if (ai) return { channel: 'ai_assistant', source: ai, campaign: '' };
  const engine = match(refHost, SEARCH_HOSTS);
  if (engine) return { channel: 'organic_search', source: engine, campaign: '' };
  const social = match(refHost, SOCIAL_HOSTS);
  if (social) return { channel: 'social', source: social, campaign: '' };
  if (/mail\./.test(refHost) || /outlook\.|mail\.google\./.test(refHost)) return { channel: 'email', source: refHost, campaign: '' };
  return { channel: 'referral', source: refHost, campaign: '' };
}

/* ------------------------------------------------------------------ */
/* Pages                                                               */
/* ------------------------------------------------------------------ */

export const PAGE_TYPES = [
  'home', 'pricing', 'feature', 'compare', 'blog_post', 'blog_index', 'docs', 'tool',
  'template_library', 'landing_page', 'partners', 'legal', 'company', 'not_found', 'other',
] as const;
export type PageType = (typeof PAGE_TYPES)[number];

const STATIC_LANDING = new Set([
  '/whatsapp-app-for-shopify',
  '/whatsapp-abandoned-cart-recovery-app',
  '/shopify-whatsapp-order-notifications',
  '/rto-reduction-shopify',
  '/shopify-whatsapp-integration',
  '/lp/suite',
]);

/** The page type for a path. `notFound` wins over everything. */
export function pageTypeOf(path: string, notFound = false): PageType {
  if (notFound) return 'not_found';
  const p = (path || '/').replace(/\/+$/, '') || '/';
  if (p === '/') return 'home';
  if (STATIC_LANDING.has(p)) return 'landing_page';
  if (p === '/pricing' || p.startsWith('/pricing/')) return 'pricing';
  if (p === '/features' || p.startsWith('/features/') || p === '/integrations' || p === '/services') return 'feature';
  if (p === '/compare' || p.startsWith('/compare/')) return 'compare';
  if (p === '/blog' || p.startsWith('/blog/page/') || p.startsWith('/blog/category/')) return 'blog_index';
  if (p.startsWith('/blog/')) return 'blog_post';
  if (p === '/docs' || p.startsWith('/docs/')) return 'docs';
  if (p === '/tools' || p.startsWith('/tools/')) return 'tool';
  if (/^\/(whatsapp-templates|whatsapp-festival-templates|whatsapp-journey-examples)(\/|$)/.test(p)) return 'template_library';
  if (p === '/partners' || p.startsWith('/partners/')) return 'partners';
  if (/^\/(privacy|privacy-policy|terms|terms-of-service)$/.test(p)) return 'legal';
  if (/^\/(about|contact|customers)$/.test(p)) return 'company';
  return 'other';
}

export function pageSlugOf(path: string): string {
  const parts = (path || '/').split('?')[0].split('/').filter(Boolean);
  return parts.length ? parts[parts.length - 1].slice(0, 80) : 'home';
}

export function viewportOf(width: number): 'mobile' | 'tablet' | 'desktop' {
  if (width < 640) return 'mobile';
  if (width < 1024) return 'tablet';
  return 'desktop';
}

/* ------------------------------------------------------------------ */
/* Links                                                               */
/* ------------------------------------------------------------------ */

export const DESTINATIONS = [
  'signup', 'app_store', 'whatsapp_sales', 'partner_signup', 'login', 'email', 'phone', 'internal', 'outbound',
] as const;
export type Destination = (typeof DESTINATIONS)[number];

/** Our own WhatsApp business number. A wa.me link to any other number is not a sales click. */
export const OWN_WHATSAPP_E164 = '919429784875';
const PARTNER_SIGNUP = /^https:\/\/(partners\.topedgeai\.com|partners-app\.topedgeai\.com)\/(signup|apply|join)/i;

/**
 * What a link does when clicked. Returns null for anchors that go nowhere
 * (#hash on the same page, javascript:).
 */
export function classifyHref(href: string, origin = 'https://topedgeai.com'): { destination: Destination; host: string; plan: string; cycle: string } | null {
  const raw = (href || '').trim();
  if (!raw || raw.startsWith('#') || /^javascript:/i.test(raw)) return null;
  if (/^mailto:/i.test(raw)) return { destination: 'email', host: '', plan: '', cycle: '' };
  if (/^tel:/i.test(raw)) return { destination: 'phone', host: '', plan: '', cycle: '' };
  let u: URL;
  try {
    u = new URL(raw, origin);
  } catch {
    return null;
  }
  const host = u.hostname.toLowerCase().replace(/^www\./, '');
  const path = u.pathname.replace(/\/+$/, '') || '/';
  const plan = (u.searchParams.get('plan') || '').slice(0, 40);
  const cycle = (u.searchParams.get('cycle') || '').slice(0, 20);
  const base = { host, plan, cycle };

  if ((host === 'dash.topedgeai.com' || host === 'topedgeai.com' || isOwnHost(host)) && path === '/signup') return { destination: 'signup', ...base };
  if ((host === 'dash.topedgeai.com' || host === 'topedgeai.com' || isOwnHost(host)) && path === '/login') return { destination: 'login', ...base };
  if (host === 'apps.shopify.com' && path.startsWith('/topedge-ai')) return { destination: 'app_store', ...base };
  if (host === 'wa.me' || host === 'api.whatsapp.com' || host === 'web.whatsapp.com') {
    const num = host === 'wa.me' ? path.replace(/^\//, '') : u.searchParams.get('phone') || '';
    if (num.replace(/\D/g, '') === OWN_WHATSAPP_E164) return { destination: 'whatsapp_sales', ...base };
    return { destination: 'outbound', ...base };
  }
  if (PARTNER_SIGNUP.test(u.href)) return { destination: 'partner_signup', ...base };
  if (isOwnHost(host) && host !== 'dash.topedgeai.com' && !host.startsWith('partners')) return { destination: 'internal', ...base };
  return { destination: 'outbound', ...base };
}

/** A stable, readable id from free text: "Start free trial" -> "start-free-trial". */
export function slugify(text: string, max = 48): string {
  return String(text || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, max)
    .replace(/-$/, '');
}

/** Fallback cta id for a link nobody named: page type, section, label. */
export function fallbackCtaId(pageType: string, sectionId: string, label: string, destination: string): string {
  const parts = [pageType || 'page', sectionId || 'body', slugify(label, 32) || destination];
  return parts.join('.').slice(0, 96);
}

/* ------------------------------------------------------------------ */
/* Consent regions                                                     */
/* ------------------------------------------------------------------ */

/**
 * Regions where analytics cookies, session replay and ad measurement wait for a choice.
 * EEA + UK + Switzerland today. Add 'IN' before 12 May 2027 (DPDP) and nothing else
 * has to change: the region test below maps Asia/Kolkata and Asia/Calcutta to IN.
 */
export const CONSENT_REGIONS: readonly string[] = ['EEA', 'GB', 'CH'];

/**
 * Decide the region from the device time zone. Every Europe/* zone counts as a
 * consent region (over-includes a few non-EEA countries, which is the safe
 * direction), plus the Atlantic and African zones of EEA territories.
 * No network call, no IP lookup.
 */
export function regionFromTimeZone(tz: string): string {
  const z = String(tz || '');
  if (/^Europe\/London$|^Europe\/Belfast$|^Europe\/Guernsey$|^Europe\/Jersey$|^Europe\/Isle_of_Man$|^GB/.test(z)) return 'GB';
  if (/^Europe\/(Zurich|Busingen)$/.test(z)) return 'CH';
  if (/^Europe\//.test(z)) return 'EEA';
  if (/^Atlantic\/(Azores|Madeira|Canary|Reykjavik|Faroe|Faeroe)$/.test(z)) return 'EEA';
  // Ceuta is Spain. Svalbard (Arctic/Longyearbyen) is outside the EEA.
  if (/^Africa\/Ceuta$/.test(z)) return 'EEA';
  if (/^Asia\/(Kolkata|Calcutta)$/.test(z)) return 'IN';
  return 'OTHER';
}

export function needsConsent(region: string, regions: readonly string[] = CONSENT_REGIONS): boolean {
  return regions.includes(region);
}
