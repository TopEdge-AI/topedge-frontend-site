/**
 * POST /api/lead: the /lp/suite quick setup form (owner, 11 Dec 2026).
 *
 * Forwards a lead to TopEdge Ops' public inbound hook
 * (admin-api.topedgeai.com/api/leads/inbound/<token>). The token is a credential and
 * this repository is public, so the full hook URL lives only in the Netlify
 * environment variable LEAD_INBOUND_URL, never in code. Without it this returns 503
 * and the page falls back to a WhatsApp message carrying the same answers.
 *
 * Tags match the Meta quick form, so both lead sources sort the same way in Ops.
 */
const BANDS = {
  'No Shopify store': ['no-shopify'],
  'Under 100 orders': ['orders-under-100'],
  '100 to 500 orders': ['orders-100-500', 'qualified-100plus'],
  '500 to 2,000 orders': ['orders-500-2000', 'qualified-100plus'],
  '2,000+ orders': ['orders-2000plus', 'qualified-100plus'],
};
const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid'];
const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const clip = (v, n) => String(v ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);

export default async (req) => {
  if (req.method !== 'POST') return json(405, { error: 'POST only' });
  const origin = req.headers.get('origin') || '';
  if (origin && !/^https:\/\/(www\.)?topedgeai\.com$|^http:\/\/localhost(:\d+)?$|\.netlify\.app$/.test(origin)) return json(403, { error: 'Forbidden' });

  let b;
  try {
    b = await req.json();
  } catch {
    return json(400, { error: 'Bad JSON' });
  }
  const name = clip(b.name, 60).replace(/\s+/g, ' ');
  const phone = clip(b.phone, 20).replace(/[^\d+]/g, '');
  const orders = clip(b.orders, 30);
  if (name.length < 2 || !/^\+91[6-9]\d{9}$/.test(phone) || !BANDS[orders]) return json(422, { error: 'Check the name, number and order band' });

  const url = process.env.LEAD_INBOUND_URL;
  if (!url) return json(503, { error: 'Lead hook not configured' });

  const payload = {
    name,
    phone,
    source: 'website',
    campaign: clip(b.utm_campaign, 120),
    tags: [...(orders === 'No Shopify store' ? [] : ['shopify']), 'lp-suite', 'website-form', ...BANDS[orders]].join(','),
    'Shopify orders a month': orders,
    'Landing page': clip(b.page, 80) || '/lp/suite',
    'Button': clip(b.cta_id, 60),
  };
  for (const k of UTM) if (b[k]) payload[k] = clip(b[k], 120);

  try {
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json', origin: 'https://topedgeai.com' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) return json(502, { error: 'Ops did not accept the lead' });
    return json(200, { ok: true });
  } catch {
    return json(502, { error: 'Ops unreachable' });
  }
};

export const config = { path: '/api/lead' };
