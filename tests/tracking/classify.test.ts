/**
 * Unit tests for the tracking layer's pure rules (src/marketing/lib/tracking/classify.ts).
 * Run: npm run test:tracking   (node --test, Node 22.18+ strips the types itself)
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  classifyHref,
  classifyTouch,
  fallbackCtaId,
  needsConsent,
  pageTypeOf,
  regionFromTimeZone,
  viewportOf,
  CONSENT_REGIONS,
  OWN_WHATSAPP_E164,
} from '../../src/marketing/lib/tracking/classify.ts';

test('wa.me links count as sales clicks only for our own number', () => {
  assert.equal(classifyHref(`https://wa.me/${OWN_WHATSAPP_E164}`)?.destination, 'whatsapp_sales');
  assert.equal(classifyHref(`https://api.whatsapp.com/send?phone=${OWN_WHATSAPP_E164}&text=hi`)?.destination, 'whatsapp_sales');
  // The link generator renders links to the visitor's own number: not a sales click.
  assert.equal(classifyHref('https://wa.me/919876543210')?.destination, 'outbound');
  assert.equal(classifyHref('https://api.whatsapp.com/send?phone=919820011223')?.destination, 'outbound');
});

test('link destinations', () => {
  assert.equal(classifyHref('/signup?plan=growth&cycle=yearly')?.destination, 'signup');
  assert.equal(classifyHref('/signup?plan=growth&cycle=yearly')?.plan, 'growth');
  assert.equal(classifyHref('/signup?plan=growth&cycle=yearly')?.cycle, 'yearly');
  assert.equal(classifyHref('https://dash.topedgeai.com/signup?lp=x')?.destination, 'signup');
  assert.equal(classifyHref('https://dash.topedgeai.com/login')?.destination, 'login');
  assert.equal(classifyHref('https://apps.shopify.com/topedge-ai?utm_source=site')?.destination, 'app_store');
  assert.equal(classifyHref('mailto:team@topedgeai.com')?.destination, 'email');
  assert.equal(classifyHref('tel:+919429784875')?.destination, 'phone');
  assert.equal(classifyHref('/pricing')?.destination, 'internal');
  assert.equal(classifyHref('https://topedgeai.com/blog/x')?.destination, 'internal');
  assert.equal(classifyHref('https://www.wati.io/pricing')?.destination, 'outbound');
  assert.equal(classifyHref('#faq'), null);
  assert.equal(classifyHref('javascript:void(0)'), null);
});

test('channel classification', () => {
  assert.deepEqual(classifyTouch('https://www.google.com/', ''), { channel: 'organic_search', source: 'google', campaign: '' });
  assert.equal(classifyTouch('https://www.bing.com/search?q=x', '')?.channel, 'organic_search');
  assert.deepEqual(classifyTouch('https://chatgpt.com/', ''), { channel: 'ai_assistant', source: 'chatgpt', campaign: '' });
  assert.equal(classifyTouch('', '?utm_source=chatgpt.com')?.channel, 'ai_assistant');
  assert.equal(classifyTouch('https://www.perplexity.ai/', '')?.channel, 'ai_assistant');
  assert.equal(classifyTouch('https://gemini.google.com/app', '')?.channel, 'ai_assistant');
  assert.equal(classifyTouch('https://www.google.com/', '?gclid=abc')?.channel, 'paid_search');
  assert.equal(classifyTouch('', '?utm_source=facebook&utm_medium=cpc&fbclid=1')?.channel, 'paid_social');
  assert.equal(classifyTouch('https://l.facebook.com/', '')?.channel, 'social');
  assert.equal(classifyTouch('https://www.linkedin.com/', '')?.channel, 'social');
  assert.deepEqual(classifyTouch('', '?via=acme-co&vl=main'), { channel: 'partner', source: 'acme-co', campaign: '' });
  assert.equal(classifyTouch('', '?utm_source=newsletter&utm_medium=email')?.channel, 'email');
  assert.equal(classifyTouch('https://someblog.in/post', '')?.channel, 'referral');
  assert.equal(classifyTouch('https://someblog.in/post', '')?.source, 'someblog.in');
  assert.deepEqual(classifyTouch('', ''), { channel: 'direct', source: 'direct', campaign: '' });
  // A referrer from our own site is a navigation, not a new source.
  assert.equal(classifyTouch('https://topedgeai.com/pricing', ''), null);
  assert.equal(classifyTouch('https://dash.topedgeai.com/x', ''), null);
});

test('page types', () => {
  assert.equal(pageTypeOf('/'), 'home');
  assert.equal(pageTypeOf('/pricing'), 'pricing');
  assert.equal(pageTypeOf('/features/cart-recovery'), 'feature');
  assert.equal(pageTypeOf('/compare/wati'), 'compare');
  assert.equal(pageTypeOf('/blog'), 'blog_index');
  assert.equal(pageTypeOf('/blog/page/2'), 'blog_index');
  assert.equal(pageTypeOf('/blog/some-post'), 'blog_post');
  assert.equal(pageTypeOf('/docs/getting-started'), 'docs');
  assert.equal(pageTypeOf('/tools/rto-cost-calculator'), 'tool');
  assert.equal(pageTypeOf('/whatsapp-festival-templates/diwali'), 'template_library');
  assert.equal(pageTypeOf('/whatsapp-app-for-shopify'), 'landing_page');
  assert.equal(pageTypeOf('/partners'), 'partners');
  assert.equal(pageTypeOf('/privacy'), 'legal');
  assert.equal(pageTypeOf('/about'), 'company');
  assert.equal(pageTypeOf('/whatever', true), 'not_found');
});

test('consent regions from time zone', () => {
  assert.equal(regionFromTimeZone('Europe/Berlin'), 'EEA');
  assert.equal(regionFromTimeZone('Europe/London'), 'GB');
  assert.equal(regionFromTimeZone('Europe/Zurich'), 'CH');
  assert.equal(regionFromTimeZone('Atlantic/Canary'), 'EEA');
  assert.equal(regionFromTimeZone('Asia/Kolkata'), 'IN');
  assert.equal(regionFromTimeZone('America/New_York'), 'OTHER');
  assert.equal(needsConsent('EEA'), true);
  assert.equal(needsConsent('GB'), true);
  assert.equal(needsConsent('CH'), true);
  // India is not a consent region until IN is added (before 12 May 2027).
  assert.equal(needsConsent('IN'), false);
  assert.equal(needsConsent('IN', [...CONSENT_REGIONS, 'IN']), true);
});

test('fallback ids and viewport', () => {
  assert.equal(fallbackCtaId('pricing', 'pricing-plans', 'Choose Growth', 'signup'), 'pricing.pricing-plans.choose-growth');
  assert.equal(fallbackCtaId('blog_post', '', '', 'outbound'), 'blog_post.body.outbound');
  assert.equal(viewportOf(390), 'mobile');
  assert.equal(viewportOf(800), 'tablet');
  assert.equal(viewportOf(1440), 'desktop');
});

test('the static attribution.js consent regex matches classify.ts for EEA, UK and CH zones', () => {
  const src = fs.readFileSync(new URL('../../scripts/lp/attribution.js', import.meta.url), 'utf8');
  const m = src.match(/!(\/\^Europe.*?\/)\.test\(Intl/);
  assert.ok(m, 'consent regex not found in attribution.js');
  // eslint-disable-next-line no-eval
  const re = eval(m![1]) as RegExp;
  for (const tz of ['Europe/Berlin', 'Europe/London', 'Europe/Zurich', 'Atlantic/Madeira', 'Atlantic/Faroe', 'Atlantic/Faeroe', 'Atlantic/Cape_Verde', 'Atlantic/Bermuda', 'Arctic/Longyearbyen', 'Africa/Ceuta', 'Africa/Lagos', 'Asia/Kolkata', 'America/Chicago']) {
    assert.equal(re.test(tz), needsConsent(regionFromTimeZone(tz)), tz);
  }
});

test('catalogue: snake_case names, known property types', () => {
  const cat = JSON.parse(fs.readFileSync(new URL('../../src/marketing/lib/tracking/catalogue.json', import.meta.url), 'utf8'));
  for (const [name, e] of Object.entries<{ props: Record<string, string> }>(cat.events)) {
    assert.match(name, /^[a-z][a-z0-9_]*$/);
    for (const t of Object.values(e.props)) assert.ok(['string', 'number', 'boolean'].includes(t), `${name}: ${t}`);
  }
});
