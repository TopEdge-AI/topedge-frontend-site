/**
 * Every picture in the docs, grouped by dashboard page. capture.cjs explains
 * how they are taken. Fields: `url`, `act` (clicks before the picture), `clip`
 * (what to keep; the page beside the menu by default), `height` and `width`
 * (cut it shorter), `trim`, `marks` (controls to point at, in the order of the
 * words in content/docs.json), `store` (which sample store), `view` (window size).
 */
const seen = (l) => l.locator('visible=true');
const press = (at, name, exact) =>
  ['tab', 'radio', 'switch'].reduce((l, r) => l.or(at.getByRole(r, { name, exact })), at.getByRole('button', { name, exact }));
const page = (p) => p.locator('.app-dashboard-main');
const D = (p) => p.locator('[role=dialog]').last();
const role = (r, name, exact = false) => (p) => seen(page(p).getByRole(r, { name, exact }));
/** Anything a merchant presses: a button, a tab, a choice. */
const btn = (name, exact = false) => (p) => seen(press(page(p), name, exact));
const text = (t, exact = true) => (p) => seen(page(p).getByText(t, { exact }));
/** A button found by the words on it, when it has a longer name for screen readers. */
const holds = (t) => (p) => seen(page(p).locator('button').filter({ hasText: t }));
/** The card or cell a piece of text sits in, `up` levels above it. */
const boxOf = (t, up = 1) => (p) => text(t)(p).first().locator(`xpath=${Array(up).fill('..').join('/')}`);
const inD = (s) => (p) => D(p).locator(s);
const dbtn = (name, exact = false) => (p) => seen(press(D(p), name, exact));
const dtext = (t, exact = true) => (p) => seen(D(p).getByText(t, { exact }));
const dboxOf = (t, up = 1) => (p) => dtext(t)(p).first().locator(`xpath=${Array(up).fill('..').join('/')}`);
const click = (...list) => async (p) => {
  for (const s of list) {
    if (typeof s === 'number') await p.waitForTimeout(s);
    else if (typeof s === 'string' && s.startsWith('JS:')) await p.locator(s.slice(3)).last().evaluate((el) => el.click(), null, { timeout: 2500 }).catch(() => {});
    else {
      await (typeof s === 'function' ? s(p) : p.locator(s)).first().click();
      await p.waitForTimeout(1200);
    }
  }
};
const node = (n) => `.react-flow__node >> nth=${n}`;
const CART = '/journey-builder/journey_cart-recovery-3step_1797954956340';
const ORDER = '/journey-builder/journey_order-placed-confirm_1797954956343';
const FLOW = '/flow-builder/flow/flow_1797961517108_4f49052f';
const row = (name) => (p) => p.getByRole('row').filter({ hasText: name });
const inRow = (name, s) => (p) => p.getByRole('row').filter({ hasText: name }).locator(s);

module.exports = {
  // Home
  'home-overview': { url: '/', wait: 5000, height: 640, marks: [btn('Showing'), role('tablist'), text('Order health'), text('Website traffic')] },

  'home-connect': { store: 'partial', url: '/', height: 330, marks: [btn('Connect WhatsApp'), btn('See all steps')] },
  'account-menu': { url: '/', css: '.app-sidebar-shell, .app-sidebar { border: 0 !important; box-shadow: none !important; background: #fff !important }', act: click('.app-sidebar__footer-card button >> nth=-1'), clip: ['.app-sidebar__footer-card', (p) => p.getByText('Workspace settings').locator('xpath=../..')], pad: 6, trim: { right: -210 }, marks: [(p) => p.getByText('Connections', { exact: true }), (p) => p.getByText('Plan & billing', { exact: true }), (p) => p.getByText('Help & support', { exact: true })] },

  // Settings
  'settings-whatsapp': { url: '/settings?tab=whatsapp', height: 300, marks: [text('Connected'), boxOf('Number quality', 3), btn('Send test'), btn('Manage connection')] },
  'settings-shopify': { url: '/settings?tab=shopify', height: 470, marks: [text('Connected'), btn('Update now'), btn('Manage store')] },
  'settings-gmail': { url: '/settings?tab=gmail', height: 500, marks: [btn('Manage Gmail'), boxOf('Reaching the inbox', 2)] },
  'settings-workspace': { url: '/settings?tab=workspace', height: 520, marks: [boxOf('Brand identity', 2), boxOf('Alert contacts', 2), boxOf('Sending limits', 2), boxOf('Delete workspace', 2)] },
  'settings-team': { url: '/settings?tab=team', act: click(btn('Members')), height: 420, marks: [btn('Members'), btn(/invite|add/i)] },
  'settings-billing': { url: '/settings?tab=billing', height: 600, marks: [boxOf('Growth', 3), boxOf('Orders this month', 3), boxOf('Campaign and email sends', 3), boxOf('Name on your invoices', 3)] },
  'whatsapp-connect': { store: 'partial', url: '/settings?tab=whatsapp&connect=whatsapp', clip: D, marks: [dtext('On the WhatsApp Business app'), dbtn('Connect with Meta')] },

  // Journeys
  'journeys-list': { url: '/journeys', height: 640, marks: [btn('Ready-made journeys'), btn('Create journey'), row('Cart recovery'), inRow('Order shipped', 'button >> nth=-1')] },
  'journeys-ready': { url: '/journeys', act: click(btn('Ready-made journeys')), clip: D, marks: [dboxOf('Cart recovery', 2), dbtn('Use this journey')] },
  'journeys-ready-order': { url: '/journeys', act: click(btn('Ready-made journeys'), dtext('Order confirmation')), clip: D, marks: [dboxOf('Order confirmation', 2), dbtn('Use this journey')] },
  'journeys-ready-cod': { url: '/journeys', act: click(btn('Ready-made journeys'), dtext('Confirm COD orders')), clip: D, marks: [dboxOf('Confirm COD orders', 2), dbtn('Use this journey')] },
  'journey-canvas': { url: CART, view: [1440, 760], clip: 'body', marks: [node(0), node(1),  btn('Auto align'), btn('Send WhatsApp'), btn(/^(Republish|Publish)$/)] },
  'journey-trigger': { url: ORDER, act: click(node(0)), clip: D, marks: [dtext('Order placed'), dtext('Add condition', false), dtext('Customer replies'), dbtn('Save', true)] },
  'journey-order-step': { url: ORDER, act: click(node(1), inD('input[placeholder*="WhatsApp template"], button:has-text("Search or select")'), (p) => p.getByText('nira_order_confirmed').last(), 1500), clip: D, marks: [dbtn('Order confirmed'), dbtn('Save step')] },
  'journey-cart-step': { url: CART, act: click(node(1), 1500), clip: D, marks: [dtext('Shopify checkout'), dtext('Add a cart discount', false), dbtn('Change', true), dbtn('Save step')] },
  'journey-report': { url: '/journeys', act: click(inRow('Cart recovery', 'button:has-text("Analytics")'), 1500), height: 640 },

  // Flow Builder
  'flows-list': { url: '/flow-builder', height: 330, marks: [text('Build store bot'), text('Create flow'), text('Welcome menu')] },
  'flow-new': { url: '/flow-builder', act: click(text('Create flow')), clip: D, marks: [inD('input'), dbtn('Create canvas')] },
  'flow-canvas': { url: FLOW, view: [1440, 800], clip: 'body', marks: [node(0), node(1), node(4), (p) => p.getByText('Capture input', { exact: true }).last(), btn('Test Flow'), btn(/Update live|Publish/)] },

  'flow-ai': { url: '/flow-builder', act: click(text('Build store bot'), 2500), clip: 'body', marks: [(p) => p.getByText('What is your brand called?'), (p) => p.getByText('Live preview'), (p) => p.getByRole('button', { name: 'Continue' })] },

  // Templates
  'templates-list': { url: '/meta-manager/library', height: 720, marks: [btn('Create Meta template'), btn('Blueprints'), text('Approved'), text('In review'), text('Rejected')] },
  'templates-blueprints': { url: '/meta-manager/library', act: click(btn('Blueprints'), 1500), view: [1440, 900], height: 620, marks: [btn('Blueprints'), btn('Set up templates')] },
  'template-new': {
    url: '/meta-manager/library',
    act: async (p) => {
      await click(btn('Create Meta template'))(p);
      await p.getByPlaceholder('Order confirmed').fill('Restock news');
      await p.locator('textarea').first().fill('Hi {{1}}, the linen throw you looked at is back. We kept a few aside for you.');
    },
    view: [1440, 1000],
    clip: 'body',
    marks: [(p) => p.getByPlaceholder('Order confirmed'), '.mtm-kinds', '.mtm-editor', (p) => p.getByRole('button', { name: 'Submit for review' })],
  },

  // Campaigns
  'campaigns-list': { url: '/marketing-hub/campaigns', height: 470, marks: [btn('Create campaign'), row('Diwali restock')] },
  'campaign-audience': {
    url: '/marketing-hub/campaigns',
    act: async (p) => {
      await click(btn('Create campaign'))(p);
      await p.getByPlaceholder('e.g. Summer launch').fill('January restock');
    },
    clip: 'body',
    marks: [(p) => p.getByPlaceholder('e.g. Summer launch'), (p) => p.getByText('WhatsApp opted in').last().locator('xpath=../..'), (p) => p.getByText('Leave out', { exact: true }), (p) => p.getByRole('button', { name: 'Choose template' })],
  },
  'campaign-people': {
    url: '/marketing-hub/campaigns',
    act: async (p) => {
      await click(btn('Create campaign'))(p);
      await p.getByPlaceholder('e.g. Summer launch').fill('January restock');
      await click((q) => q.getByText('WhatsApp opted in').last(), 1500)(p);
    },
    clip: 'body',
    marks: [(p) => p.getByText(/^All \d+ selected/), (p) => p.getByText('people will receive it', { exact: false }), (p) => p.getByRole('button', { name: 'Choose template' })],
  },
  'campaign-report': { url: '/marketing-hub/campaigns', act: click(text('Diwali restock'), 1200), clip: 'body', height: 720 },

  // Chats
  'chats-thread': { url: '/conversations', act: click(text('Rohan Iyer')), height: 900, marks: [btn('Filter'), (p) => p.locator('.app-dashboard-main button:visible').filter({ hasText: /^Reply myself$/ }).last(), (p) => p.getByPlaceholder(/Bot is replying/)] },
  'chats-reply': { url: '/conversations', act: click(text('Rohan Iyer'), 'JS:.lc-compose-takeover', 2000), height: 900, marks: [holds('Mark as done'), holds('Give back to bot'), (p) => p.getByPlaceholder(/Type a message/)] },

  'chats-panel': { url: '/conversations?conversation=6b2a9e2bad02f65e50fffa96', act: click('.lc-chat-header__avatar-wrap', 1500), clip: '.lc-details', marks: ['.lc-acts', '.lc-facts__tiles', '.lc-tags', '.lc-secs'] },

  // Customers
  'customer-profile': { url: '/conversations?conversation=6b2a9e2bad02f65e50fffa96', act: click('.lc-chat-header__avatar-wrap', 1200, '.lc-acts button', 2500), clip: '.c360-drawer-shell', marks: [(p) => p.getByRole('button', { name: 'Open chat' }), '.c360-summary__metrics', '.c360-caps'] },
  'customers-consent': { url: '/audience-hub/customers', act: click(btn('Marketing Consent'), 2500), view: [1440, 1000], height: 940, marks: ['.mc-reach', '.mc-health', '.mc-words >> nth=0', '.mc-chat__you >> nth=0'] },
  'customers-list': { url: '/audience-hub/customers', height: 520, marks: [btn('Import'), btn('Marketing Consent'), btn('Filter'), btn('Columns')] },
  'customers-import': { url: '/audience-hub/customers', act: click(btn('Import')), clip: D, marks: [dboxOf('New list', 2), dboxOf('Existing list', 2)] },
  'groups-list': { url: '/audience-hub/segments', height: 520, marks: [btn('New customer group'), btn('Send campaign')] },
  'group-new': { url: '/audience-hub/segments', act: click(btn('New customer group')), height: 600, marks: [text('Updates automatically'), boxOf('Properties about someone', 4), btn('Add rule', true), boxOf('Who matches', 1), btn('Save customer group')] },
  'scoring': { url: '/audience-hub/lead-scores', height: 560, marks: [btn('Update scores')] },
  'intents-list': { url: '/intelligence-hub/intents', height: 420, marks: [btn('New intent'), btn('Test intent')] },
  'intent-new': { url: '/intelligence-hub/intents', act: click(btn('New intent')), clip: D, marks: [inD('input >> nth=0'), dbtn('Write some for me'), dbtn('And then'), dbtn('Create intent')] },

  // Opt-in tools
  'optin-list': { url: '/opt-in-tools', height: 560, marks: [btn('Create opt-in tool'), row('Welcome 10% off'), btn('A/B test')] },
  'optin-new': { url: '/opt-in-tools', act: click(btn('Create opt-in tool')), clip: D },
  'optin-gallery': { url: '/opt-in-tools', act: click(btn('Create opt-in tool'), dtext('Popup'), 1500), clip: 'body', height: 620, marks: [text('Welcome 10% off'), btn('Start from scratch')] },
  'optin-editor': { url: '/opt-in-tools', act: click(inRow('Welcome 10% off', 'button:has-text("Edit")'), 1500), view: [1440, 900], clip: 'body', marks: [btn('Content'), btn('Triggers'), text('Website preview'), btn(/^(Update|Publish)$/)] },
  'optin-triggers': { url: '/opt-in-tools', act: click(inRow('Welcome 10% off', 'button:has-text("Edit")'), 1200, btn('Triggers')), view: [1440, 900], clip: 'body' },
  'optin-report': { url: '/opt-in-tools', act: click(inRow('Welcome 10% off', 'button[aria-label*="erformance"]'), 1500), clip: 'body', height: 640 },

  // QR codes
  'qr-list': { url: '/meta-manager/qr', height: 640, marks: [btn('New QR code')] },
  'qr-new': { url: '/meta-manager/qr', act: click(btn('New QR code')), clip: D, marks: [inD('input >> nth=0'), dbtn('WhatsApp message'), dbtn('Create QR code')] },

  // Store
  'orders-list': { url: '/orders', height: 560, css: '.x{}', marks: [btn('Sync'), (p) => p.getByPlaceholder(/Search order/), row('#1206')] },
  'order-detail': { url: '/orders', act: click(text('#1200')), clip: D },
  'carts-overview': { url: '/store-growth-hub/abandoned-carts', view: [1440, 1100], height: 900, marks: [boxOf('At risk', 3), boxOf('When carts are left', 2), boxOf('Products left behind', 2), btn('Manage journey')] },
  'carts-checkout': { url: '/store-growth-hub/abandoned-carts', act: click(btn(/Shopify/)), height: 330, marks: [(p) => p.getByText('Shopify checkout', { exact: true }), (p) => p.getByText('GoKwik', { exact: true })] },
  'cart-detail': { url: '/store-growth-hub/abandoned-carts', view: [1280, 1200], act: click('tbody tr'), clip: D },
  'tracking-activity': { url: '/store-growth-hub/tracking', view: [1440, 1000], height: 820, marks: [(p) => p.getByText('last event', { exact: false }).locator('xpath=..'), text('How far shoppers get'), text('Top pages'), text('Recent shoppers')] },
  'tracking-live': { url: '/store-growth-hub/tracking', act: click((p) => p.getByRole('tab', { name: 'Live' }).or(p.locator('.app-dashboard-main button').filter({ hasText: /^Live$/ })), 3500), height: 760 },
  'tracking-locations': { url: '/store-growth-hub/tracking', view: [1440, 1100], act: click(btn('Locations'), 1500), height: 960 },
  'products-list': { url: '/commerce-hub/products', height: 520, marks: [btn('Sync from Shopify'), text('Low stock')] },
  'stock-list': { url: '/store-growth-hub/stock', height: 420 },
  'stock-order': { url: '/store-growth-hub/stock', act: click(btn(/Order \d+ running low/), 800), clip: D, marks: [dtext('Send to', false), dtext('What to order', false), dbtn('Open in WhatsApp')] },
  'warranty-list': { url: '/warranty-hub', height: 520, marks: [role('switch'), btn('Add warranty')] },
  'warranty-unassigned': { url: '/warranty-hub', act: click(btn(/^Unassigned/)), height: 420, marks: [btn(/^Unassigned/), btn('Assign', true)] },
  'warranty-new': { url: '/warranty-hub', act: click(btn('Add warranty')), clip: D, marks: [inD('input >> nth=0'), dtext('Linen throw, sand'), dtext('12 months'), (p) => D(p).getByRole('button', { name: 'Add warranty' }).last()] },
  'discounts-list': { url: '/commerce-hub/discounts', height: 400, marks: [btn('Create code'), btn('Newest code')] },
  'discount-new': { url: '/commerce-hub/discounts', act: click(btn('Create code')), clip: D, marks: [dbtn('% off'), dbtn('All products'), dbtn('24 hours'), dbtn('Create code')] },

  // Reports
  'analytics-store': { url: '/insights-hub/analytics', view: [1440, 1100], height: 900, wait: 5000, marks: [btn('Showing'), text('Worth doing next'), text('Sales by day'), text('Where shoppers drop off')] },
  'analytics-messages': { url: '/insights-hub/analytics', view: [1440, 1100], act: click(btn('Messaging & Engagement'), 2000), height: 860 },
  'insights': { url: '/store-growth-hub/insights', view: [1440, 1100], wait: 6000, height: 900 },
  'profit': { url: '/commerce-hub/economics', view: [1440, 1000], height: 700, marks: [btn('Edit setup'), text('Ad spend limit'), text('Worth knowing')] },
  'profit-setup': { url: '/commerce-hub/economics', act: click(btn('Edit setup')), clip: inD('> *:visible >> nth=-1') },

  // Email
  'email-overview': { url: '/marketing-hub/email', height: 620, marks: [btn('Send email'), btn(/hell/)] },
  'email-send': { url: '/marketing-hub/email', act: click(btn('Send email')), clip: 'body' },
  'email-templates': { url: '/marketing-hub/email?view=templates', view: [1440, 1000], height: 760, marks: [btn('Create template')] },

  // AI
  'ai-knowledge': { url: '/intelligence-hub/ai', act: click(btn('Knowledge base')), view: [1440, 1000], height: 860, marks: [btn('Read again'), text('Store policies'), btn('Add document'), text('Try it')] },
  'ai-personality': { url: '/intelligence-hub/ai', act: click(btn('Bot personality')), view: [1440, 1000], height: 860, marks: [text('Your bot could not answer these'), text('How it talks')] },
  'ai-model': { url: '/intelligence-hub/ai', act: click(btn('Model & usage')), view: [1440, 1000], height: 760, marks: [role('switch'), btn('Change key'), text('This month')] },
};
