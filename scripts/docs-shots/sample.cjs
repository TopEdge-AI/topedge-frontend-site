/** The sample store: signing in, and what Shopify would answer for it. */
const path = require('node:path');

exports.signIn = async (ctx, who, password) => {
  const res = await ctx.request.post('/api/auth/login', {
    headers: { origin: 'http://localhost:5173' },
    data: { email: `${who}@ui.test`, password },
  });
  const { clientId } = await res.json();
  if (!clientId) throw new Error(`Could not sign in as ${who}: set DOCS_PASSWORD`);
  await ctx.addInitScript((id) => {
    localStorage.setItem('te_session_hint', JSON.stringify({ clientId: id, exp: Math.floor(Date.now() / 1e3) + 9e5, stamp: 'x' }));
    localStorage.setItem('topedge_dashboard_cookie_consent', '1');
  }, clientId);
};

const VARIANTS = { 'Cotton bath towel': ['Ivory', 'Sage', 'Clay'], 'Block print cushion': ['Indigo', 'Rust'] };
const PRODUCTS = [
  ['Linen throw, sand', 2490, 34], ['Stoneware mug set', 1290, 6], ['Teak serving tray', 1890, 0], ['Brass tealight holder', 790, 2],
  ['Jute floor basket', 1590, 48], ['Cotton bath towel', 890, 11], ['Block print cushion', 690, 64], ['Ceramic planter', 1190, 27],
].map(([title, price, stock], i) => ({
  id: 8800000000001 + i,
  title,
  handle: title.toLowerCase().replace(/[^a-z]+/g, '-'),
  status: 'active',
  vendor: 'Nira Living',
  product_type: 'Home',
  tags: '',
  image: { src: `https://pics.test/${i % 6}.webp` },
  images: [{ src: `https://pics.test/${i % 6}.webp` }],
  variants: (VARIANTS[title] || ['Default Title']).map((name, k, all) => ({
    id: 4400000000001 + i * 10 + k,
    title: name,
    price: String(price),
    compare_at_price: null,
    sku: `NL-${100 + i}${all.length > 1 ? `-${k + 1}` : ''}`,
    inventory_quantity: Math.round(stock / all.length),
    inventory_item_id: 5500000000001 + i * 10 + k,
    inventory_management: 'shopify',
  })),
  inventory: stock,
  isWhatsAppReady: i < 5,
}));

const day = (n) => new Date(Date.now() + n * 864e5).toISOString();
const code = (name, type, value, used, limit, ends, source, title) => ({
  code: name, title, type, value, usageCount: used, usageLimit: limit, status: 'active', startsAt: day(-20), createdAt: day(-20),
  expiresAt: ends ? day(ends) : null, endsAt: ends ? day(ends) : null, source, priceRuleId: String(1e9 + used), oncePerCustomer: true,
  minimumOrderAmount: 0, appliesTo: 'all',
});
const CODES = [
  code('WELCOME10', 'percentage', 10, 48, null, null, 'opt_in', 'Welcome 10% off'),
  code('CART100', 'fixed_amount', 100, 21, null, 30, 'hub', 'Cart recovery'),
  code('FREESHIP', 'free_shipping', 0, 64, 200, 14, 'shopify', 'Free shipping'),
  code('DIWALI15', 'percentage', 15, 132, 500, 5, 'shopify', 'Diwali 15% off'),
];

exports.shopify = async (ctx, pics) => {
  const shopDomain = 'nira-living.myshopify.com';
  const answer = (url, json) => ctx.route(url, (r) => (r.request().method() === 'GET' ? r.fulfill({ json }) : r.abort()));
  await answer(/shopify-hub\/[^/]+\/products(\?|$)/, { success: true, products: PRODUCTS, shopDomain });
  await answer(/shopify-hub\/[^/]+\/locations/, { success: true, locations: [{ id: 1, name: 'Surat warehouse', active: true }] });
  await answer(/shopify-hub\/[^/]+\/discounts(\?|$)/, { success: true, discounts: CODES, shopifySynced: true, shopDomain, aiUseGeneratedDiscounts: true });
  await answer(/opt-in-tools\/embed-status/, {
    success: true, shopifyConnected: true, embedActive: true, storefrontReady: true, verified: true, themeName: 'Dawn', autoEnableReady: true,
    settingsParseOk: true, extensionUuidConfigured: true, activateEmbedUrl: 'https://admin.shopify.com', shopDomain,
  });
  await answer(/whatsapp\/embedded-signup\/config/, { enabled: true, available: true, configured: true, appId: '1234567890123', configId: '1234567890', graphVersion: 'v21.0' });
  if (pics) {
    const photo = (r) => r.fulfill({ headers: { 'access-control-allow-origin': '*' }, path: path.join(pics, `${(+(r.request().url().match(/(\d+)\.webp/) || [0, 0])[1]) % 4}.webp`) });
    await ctx.route('https://pics.test/**', photo);
    await ctx.route('https://images.unsplash.com/**', photo);
  }
  await ctx.route('https://api.dicebear.com/**', (r) => r.abort());
};
