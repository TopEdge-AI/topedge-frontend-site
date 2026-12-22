// Every share card on topedgeai.com (11 Dec 2026). One entry = one image in public/share/<key>.jpg.
// `paths` are the routes that use it; a path ending in "/" covers every page under it.
// Blog posts are not here: each post shares its own cover (post.image) instead.
//
// Style = the founder-approved pitch decks (topedge-pitch-deck-pdf skill): see card.html.
// layout: 'split' (text left, product panel right, client logos) | 'wide' (centred head, product
// band from the bottom) | 'statement' (violet, no product). tone: a stage colour from card.html.
// visual.src names a crop in scripts/og/visuals/, cut from the decks' real UI renders.
// "{shp}", "{wa}", "{meta}" draw the real marks inside the sentence. One Apple emoji per title.

// Split-panel product shots.
const PHONES = (src) => ({ kind: 'fill', src });
const FRAME = (src, o = {}) => ({ kind: 'frame', src, ...o });
// Wide bands (image width 1200 unless given; `bottom` pins short crops to the bottom edge).
const BAND = (src, o = {}) => ({ src, ...o });

const FESTIVALS = [
  ['new-year', "New Year's Day", '🎉'], ['makar-sankranti-pongal', 'Makar Sankranti and Pongal', '🪁'],
  ['vasant-panchami', 'Vasant Panchami', '🌼'], ['maha-shivaratri', 'Maha Shivaratri', '🌙'], ['holi', 'Holi', '🎨'],
  ['ugadi-gudi-padwa', 'Ugadi and Gudi Padwa', '🌿'], ['eid-ul-fitr', 'Eid-ul-Fitr', '🌙'], ['rama-navami', 'Rama Navami', '🌼'],
  ['good-friday', 'Good Friday', '🕊️'], ['easter', 'Easter', '🐣'], ['akshaya-tritiya', 'Akshaya Tritiya', '✨'],
  ['eid-ul-adha', 'Eid-ul-Adha', '🌙'], ['onam', 'Onam', '🌼'], ['milad-un-nabi', 'Milad-un-Nabi', '🌙'],
  ['raksha-bandhan', 'Raksha Bandhan', '🎁'], ['krishna-janmashtami', 'Krishna Janmashtami', '🦚'],
  ['ganesh-chaturthi', 'Ganesh Chaturthi', '🌺'], ['navratri-durga-puja', 'Navratri and Durga Puja', '🌺'],
  ['dussehra', 'Dussehra', '🏹'], ['karwa-chauth', 'Karwa Chauth', '🌕'], ['dhanteras', 'Dhanteras', '✨'], ['diwali', 'Diwali', '🪔'],
  ['bhai-dooj', 'Bhai Dooj', '🎁'], ['chhath-puja', 'Chhath Puja', '🌅'], ['christmas', 'Christmas', '🎄'],
];
const FEST_TONES = ['peach', 'lavender', 'mint', 'blue'];

const COMPARE = [
  ['wati', 'WATI'], ['aisensy', 'AiSensy'], ['interakt', 'Interakt'], ['bitespeed', 'Bitespeed'],
  ['zoko', 'Zoko'], ['getgabs', 'Getgabs'], ['kanal', 'Kanal'], ['dondy', 'Dondy'],
  ['updatrr', 'Updatrr'], ['gupshup', 'Gupshup'], ['shopify-messaging', 'Shopify Messaging'],
];

const strip = (s) => s.replace(/\{(shp|wa|meta)\}/g, (_, k) => ({ shp: 'Shopify', wa: 'WhatsApp', meta: 'Meta' })[k]).replace(/\s+/g, ' ').trim();

export const CARDS = [
  // ── Core pages ────────────────────────────────────────────────────────────────
  { key: 'home', paths: ['/'], layout: 'wide', l1: 'All-in-one D2C software', l2: 'for {shp} stores', emoji: '🚀',
    visual: BAND('cover'), alt: 'TopEdge AI, all-in-one D2C software for Shopify stores: WhatsApp cart, COD and order messages on three phones' },
  { key: 'about', paths: ['/about'], tone: 'mint', tag: 'About', l1: 'Built in Ahmedabad,', l2: 'for {shp} brands', emoji: '🤝',
    sub: 'Two founders, one suite, and a WhatsApp number that reaches us.', visual: { kind: 'founders' },
    alt: 'About TopEdge AI: built in Ahmedabad by co-founders Moksh Patel and Smit Tilva, for Shopify brands' },
  { key: 'partners', paths: ['/partners', '/partners/'], tone: 'lavender', tag: 'Partners', l1: 'Recommend TopEdge AI,', l2: 'earn every month', emoji: '💰',
    sub: 'Recurring commission on every paid plan you refer.', visual: FRAME('payouts', { y: 140, w: 900 }),
    alt: 'TopEdge AI partner programme: the partner dashboard showing monthly earnings and payouts' },
  { key: 'contact', paths: ['/contact'], tone: 'lavender', tag: 'Contact', l1: 'Message us where you', l2: 'already message everyone', emoji: '👋',
    sub: 'Scan, say hi on {wa}, and the founders set it up with you.', visual: { ...PHONES('close'), pos: '50% 30%' },
    alt: 'Contact TopEdge AI on WhatsApp: a QR code to start the chat, with the founders' },
  { key: 'pricing', paths: ['/pricing'], layout: 'wide', tag: 'Pricing', l1: 'Pay by orders,', l2: 'try it free for 14 days', emoji: '💳',
    visual: BAND('pricing'), alt: 'TopEdge AI pricing: Launch, Growth and Scale plans by monthly orders, GST included, 14-day free trial' },
  { key: 'meta-rates', paths: ['/pricing/meta-rates'], layout: 'wide', tag: 'Meta rates', l1: '{meta} message rates in India,', l2: 'passed on at 0% markup', emoji: '💸',
    visual: BAND('paise', { bottom: 0 }), alt: 'Meta WhatsApp message rates in India, passed on by TopEdge AI at 0% markup' },
  { key: 'features', paths: ['/features'], layout: 'wide', tag: 'Features', l1: 'Every D2C tool,', l2: 'in one suite', emoji: '✅',
    visual: BAND('four'), alt: 'TopEdge AI features in four stages: capture, recover, protect and serve' },

  // ── Feature pages ─────────────────────────────────────────────────────────────
  { key: 'feature-journeys', paths: ['/features/journeys'], layout: 'wide', tag: 'Journeys', l1: 'They left the cart,', l2: 'journeys bring them back', emoji: '🛒',
    visual: BAND('cart'), alt: 'TopEdge AI journeys: three WhatsApp cart reminders on three phones' },
  { key: 'feature-flow-builder', paths: ['/features/flow-builder'], tone: 'lavender', tag: 'Flow builder', l1: '{wa} chat flows,', l2: 'drafted by AI', emoji: '⚙️',
    sub: 'Draw what starts it, what to send and what happens next.', visual: FRAME('flow', { y: 130, w: 1000 }),
    alt: 'TopEdge AI flow builder canvas with a COD to prepaid journey' },
  { key: 'feature-ai-brain', paths: ['/features/ai-brain'], tone: 'night', tag: 'AI Brain', l1: 'Answer customers', l2: 'even at 11 pm', emoji: '🌙',
    sub: '{wa} AI that runs on your own API keys.', visual: { ...PHONES('chatbot'), tagColor: '#7FD6C2' },
    alt: 'TopEdge AI Brain answering WhatsApp customers at night on your own API keys' },
  { key: 'feature-campaigns', paths: ['/features/campaigns'], tone: 'blue', tag: 'Campaigns', l1: 'Send one offer', l2: 'to the right people', emoji: '📣',
    sub: 'See the exact {meta} cost before anything goes out.', visual: FRAME('campaign', { y: 130, w: 900 }),
    alt: 'TopEdge AI campaign review: audience, timing and the exact Meta cost before sending' },
  { key: 'feature-analytics', paths: ['/features/analytics'], tone: 'lavender', tag: 'Tracking pixel', l1: 'See who is on your', l2: 'store right now', emoji: '👀',
    sub: 'Every visit, step by step, joined to the customer.', visual: FRAME('pixel', { y: 130, w: 900 }),
    alt: 'TopEdge AI tracking pixel: live visitors, what they look at and whether you can message them' },
  { key: 'feature-meta-manager', paths: ['/features/meta-manager'], layout: 'wide', tag: 'Meta Manager', l1: 'You approve every template', l2: 'before anything sends', emoji: '✅',
    visual: BAND('steps'), alt: 'TopEdge AI Meta Manager: connect, approve your templates, then recover carts and COD' },
  { key: 'feature-audience-crm', paths: ['/features/audience-crm'], tone: 'blue', tag: 'Audience CRM', l1: 'Know every customer', l2: 'in one place', emoji: '🎯',
    sub: 'Orders, chats and visits on one profile, with a lead score.', visual: FRAME('crm', { y: 130, w: 900 }),
    alt: 'TopEdge AI audience CRM: customers with groups, orders, spend and lead scores' },
  { key: 'feature-chat-rules', paths: ['/features/chat-rules'], tone: 'mint', tag: 'Chat rules', l1: 'Route the right chats', l2: 'to the right people', emoji: '💬',
    sub: 'One inbox, with the {shp} order beside every chat.', visual: FRAME('inbox', { y: 130, w: 1000 }),
    alt: 'TopEdge AI shared inbox with chat routing and the Shopify order beside the chat' },
  { key: 'feature-warranty', paths: ['/features/warranty'], tone: 'mint', tag: 'Warranty', l1: 'Warranty without', l2: 'cards or spreadsheets', emoji: '🛡️',
    sub: 'Customers register with a {wa} OTP, linked to the order.', visual: FRAME('warranty', { y: 130, w: 900 }),
    alt: 'TopEdge AI warranty records linked to Shopify orders, with expiry status' },
  { key: 'feature-opt-in-tools', paths: ['/features/opt-in-tools'], layout: 'wide', tag: 'Opt-in tools', l1: 'Spin to win turns visitors', l2: 'into {wa} contacts', emoji: '🎡',
    visual: BAND('spin'), alt: 'TopEdge AI opt-in tools: the real spin-to-win popup, the WhatsApp number step and the won coupon' },
  { key: 'feature-profit-loss', paths: ['/features/profit-loss'], layout: 'wide', tone: 'wwhite', tag: 'Profit and costs', l1: 'Sales are not profit,', l2: 'see what you keep', emoji: '📊',
    visual: BAND('profit', { bottom: 10 }), alt: 'TopEdge AI profit view: sales minus product, ads, shipping, returns, COD and WhatsApp costs' },
  { key: 'feature-intent-detection', paths: ['/features/intent-detection'], tone: 'mint', tag: 'Intent detection', l1: 'Route chats by', l2: 'what they mean', emoji: '🔍',
    sub: '"Pincode galat hai" becomes a fixed address, not a ticket.', visual: PHONES('address'),
    alt: 'TopEdge AI intent detection reading a WhatsApp message and updating the Shopify address' },
  { key: 'feature-cod-confirmation', paths: ['/features/cod-confirmation'], tone: 'peach', tag: 'COD', l1: 'Ship only the COD', l2: 'orders that are real', emoji: '📦',
    sub: 'Confirm on {wa}, then offer prepaid by UPI.', visual: PHONES('codconfirm'),
    alt: 'TopEdge AI COD confirmation on WhatsApp and the confirmed order in Shopify' },

  // ── Company and trust ────────────────────────────────────────────────────────
  { key: 'services', paths: ['/services'], layout: 'wide', tag: 'Services', l1: 'WhatsApp automation services', l2: 'for Shopify stores in India', emoji: '🤝',
    visual: BAND('steps'), alt: 'TopEdge AI setup services: connect, approve and recover, done with you' },
  { key: 'integrations', paths: ['/integrations'], tone: 'mint', tag: 'Integrations', l1: 'Connect {shp} and', l2: '{wa} in one place', emoji: '🔗',
    sub: 'Orders, chats and customers on the Meta Cloud API.', visual: FRAME('inbox', { y: 130, x: -330, w: 1100 }),
    alt: 'TopEdge AI integrations: a WhatsApp chat with the live Shopify order beside it' },
  { key: 'customers', paths: ['/customers'], layout: 'wide', tone: 'wmint', tag: 'Customers', l1: 'Trusted by growing', l2: '{shp} brands', emoji: '⭐',
    logos: true, visual: BAND('quotes', { w: 1140, bottom: -60 }), alt: 'Shopify brands on TopEdge AI, with customer reviews from Trustpilot' },
  { key: 'watch', paths: ['/watch/'], tone: 'night', tag: 'Demo film', l1: 'Watch TopEdge AI,', l2: 'cart to repeat order', emoji: '🎬',
    sub: 'The whole suite in one short film.', visual: { kind: 'video', src: '/marketing/demos/topedge-launch-poster-v6.webp', panel: '#0C2A36', tagColor: '#7FD6C2' },
    alt: 'TopEdge AI demo film: from a Shopify cart to a repeat order on WhatsApp' },

  // ── Compare ──────────────────────────────────────────────────────────────────
  { key: 'compare', paths: ['/compare', '/compare/topedge-vs-wati-vs-aisensy', '/compare/topedge-vs-wati-vs-interakt-vs-aisensy', '/compare/alternatives'],
    layout: 'wide', tone: 'wwhite', tag: 'Compare', l1: 'WhatsApp tools for {shp},', l2: 'compared side by side', emoji: '🏆',
    visual: BAND('why'), alt: 'WhatsApp tools for Shopify compared: many separate tools against one TopEdge AI suite' },
  ...COMPARE.map(([slug, name]) => ({ key: `compare-${slug}`, paths: [`/compare/${slug}`], layout: 'wide', tone: 'wwhite', tag: 'Compare',
    l1: `TopEdge AI vs ${name}`, l2: 'for {shp} stores', emoji: '🏆', visual: BAND('why'),
    alt: `TopEdge AI vs ${name} for Shopify stores, compared on tools, data, pricing and setup` })),

  // ── Free tools ───────────────────────────────────────────────────────────────
  { key: 'tools', paths: ['/tools'], layout: 'wide', tone: 'wwhite', tag: 'Free tools', l1: 'Free tools for', l2: '{shp} stores', emoji: '🧮',
    visual: BAND('stats'), alt: 'Free TopEdge AI tools for Shopify stores: tool finder, RTO and cart recovery calculators, link generator' },
  { key: 'tool-finder', paths: ['/tools/best-whatsapp-tool-for-shopify'], layout: 'wide', tone: 'wwhite', tag: 'Free tool', l1: 'Find the best {wa}', l2: 'tool for your store', emoji: '🔍',
    visual: BAND('why'), alt: 'Find the best WhatsApp tool for your Shopify store, a free TopEdge AI quiz' },
  { key: 'tool-rto', paths: ['/tools/rto-cost-calculator'], layout: 'wide', tone: 'wwhite', tag: 'Free tool', l1: 'What RTO really', l2: 'costs your store', emoji: '🚚',
    visual: BAND('stats'), alt: 'Free RTO cost calculator for Shopify stores by TopEdge AI' },
  { key: 'tool-cart', paths: ['/tools/cart-recovery-calculator'], layout: 'wide', tag: 'Free tool', l1: 'What cart recovery', l2: 'could bring back', emoji: '🛒',
    visual: BAND('cart'), alt: 'Free cart recovery revenue calculator for Shopify stores by TopEdge AI' },
  { key: 'tool-link', paths: ['/tools/whatsapp-link-generator'], tone: 'lavender', tag: 'Free tool', l1: '{wa} link generator', l2: 'with a free QR code', emoji: '🔗',
    sub: 'Make a chat link with your message already typed.', visual: { ...PHONES('close'), pos: '50% 22%' },
    alt: 'Free WhatsApp link generator with a QR code by TopEdge AI' },

  // ── Templates and journeys ───────────────────────────────────────────────────
  { key: 'templates', paths: ['/whatsapp-templates'], layout: 'wide', tag: 'Templates', l1: '{wa} templates', l2: 'for {shp} stores', emoji: '📝',
    visual: BAND('timeline'), alt: 'WhatsApp message templates for Shopify stores: order confirmed, shipped and delivered' },
  { key: 'festivals', paths: ['/whatsapp-festival-templates'], layout: 'wide', tone: 'wpeach', tag: 'Festival templates', l1: 'Festival {wa} templates', l2: 'for every Indian season', emoji: '🪔',
    visual: { kind: 'festivals', slugs: ['diwali', 'holi', 'raksha-bandhan'], top: 236, keepBg: true }, alt: 'Festival WhatsApp templates for Indian D2C brands, from Diwali to Holi and Raksha Bandhan' },
  ...FESTIVALS.map(([slug, name, emoji], i) => ({ key: `festival-${slug}`, paths: [`/whatsapp-festival-templates/${slug}`], tone: FEST_TONES[i % 4], tag: 'Festival templates',
    l1: name, l2: '{wa} templates', emoji, sub: 'Four ready-written messages, a campaign not a blast.',
    visual: { kind: 'festival', slug, text: `${name} offers are live. Tap to see what we picked for you.` },
    alt: `${name} WhatsApp templates for Shopify brands by TopEdge AI` })),
  { key: 'journeys-hub', paths: ['/whatsapp-journey-examples'], layout: 'wide', tag: 'Journey examples', l1: '{wa} journey examples', l2: 'for {shp} stores', emoji: '🗺️',
    visual: BAND('cart'), alt: 'WhatsApp journey examples for Shopify: cart recovery, COD and order updates' },
  { key: 'journey-abandoned-cart-recovery', paths: ['/whatsapp-journey-examples/abandoned-cart-recovery'], layout: 'wide', tag: 'Journey example', l1: 'Abandoned cart {wa}', l2: 'message, in three steps', emoji: '🛒',
    visual: BAND('cart'), alt: 'Abandoned cart WhatsApp message journey: reminder, help and last call' },
  { key: 'journey-cod-confirmation', paths: ['/whatsapp-journey-examples/cod-confirmation'], tone: 'peach', tag: 'Journey example', l1: 'COD confirmation', l2: '{wa} journey', emoji: '📦',
    sub: 'Ask before you pack. The answer lands in {shp}.', visual: PHONES('codconfirm'), alt: 'COD confirmation WhatsApp journey example for Shopify' },
  { key: 'journey-cod-to-prepaid', paths: ['/whatsapp-journey-examples/cod-to-prepaid'], layout: 'wide', tag: 'Journey example', l1: 'Turn COD into', l2: 'money in the bank', emoji: '🏦',
    visual: BAND('prepaid', { w: 1000 }), alt: 'COD to prepaid WhatsApp journey: confirm, small saving, pay by UPI' },
  { key: 'journey-order-status-updates', paths: ['/whatsapp-journey-examples/order-status-updates'], layout: 'wide', tag: 'Journey example', l1: '"Where is my order?"', l2: 'already answered', emoji: '🚚',
    visual: BAND('timeline'), alt: 'Order status updates on WhatsApp: confirmed, shipped and delivered messages' },

  // ── Content and legal ────────────────────────────────────────────────────────
  { key: 'blog', paths: ['/blog'], tone: 'lavender', tag: 'Blog', l1: 'Shopify WhatsApp, COD', l2: 'and RTO playbooks', emoji: '📈',
    sub: 'What we learn running {wa} for D2C brands.', visual: { ...PHONES('dots'), pos: '30% 40%' }, alt: 'TopEdge AI blog: Shopify WhatsApp, COD and RTO playbooks' },
  { key: 'docs', paths: ['/docs', '/docs/'], tone: 'lavender', tag: 'Help docs', l1: 'Set up TopEdge AI,', l2: 'step by step', emoji: '🚀',
    sub: 'Connect {shp} and {wa}, then build your first journey.', visual: FRAME('flow', { y: 130, w: 1000 }),
    alt: 'TopEdge AI help docs: set up WhatsApp for your Shopify store step by step' },
  { key: 'legal', paths: ['/privacy', '/terms'], layout: 'statement', tone: 'violet', tag: 'Legal', l1: 'Privacy and terms,', l2: 'in plain words', emoji: '🛡️',
    sub: 'What we collect, why, and what you can ask us to delete.', alt: 'TopEdge AI privacy policy and terms of service' },

  // ── Static landing pages (scripts/generate-landing-pages.mjs) ────────────────
  { key: 'lp-whatsapp-app', paths: ['/whatsapp-app-for-shopify'], layout: 'wide', l1: 'Turn {shp} visitors', l2: 'into buyers on {wa}', emoji: '🚀',
    visual: BAND('cover'), alt: 'TopEdge AI, the WhatsApp app for Shopify: cart, COD and order messages on three phones' },
  { key: 'lp-cart-recovery', paths: ['/whatsapp-abandoned-cart-recovery-app'], layout: 'wide', l1: 'They left the cart,', l2: 'bring them back', emoji: '🛒',
    visual: BAND('cart'), alt: 'TopEdge AI WhatsApp abandoned cart recovery: three reminders to the same checkout' },
  { key: 'lp-order-notifications', paths: ['/shopify-whatsapp-order-notifications'], layout: 'wide', l1: '{shp} order updates,', l2: 'sent on {wa}', emoji: '🔔',
    visual: BAND('timeline'), alt: 'Shopify WhatsApp order notifications: confirmed, shipped and delivered' },
  { key: 'lp-rto', paths: ['/rto-reduction-shopify'], tone: 'peach', l1: 'Cut RTO on', l2: 'COD orders', emoji: '📦',
    sub: 'Confirm every COD order on {wa} before you pack it.', visual: PHONES('codconfirm'),
    alt: 'RTO reduction for Shopify: confirm COD orders on WhatsApp with TopEdge AI' },
  { key: 'lp-integration', paths: ['/shopify-whatsapp-integration'], tone: 'mint', l1: '{shp} {wa}', l2: 'integration', emoji: '🔗',
    sub: 'Every chat with its order beside it, on the Meta Cloud API.', visual: FRAME('inbox', { y: 130, x: -330, w: 1100 }),
    alt: 'Shopify WhatsApp integration: a WhatsApp chat with the live Shopify order beside it' },
  { key: 'lp-suite', paths: ['/lp/suite'], layout: 'wide', l1: 'They almost {shp} bought,', l2: 'we bring them {wa} back', emoji: '🛒',
    visual: BAND('cover'), alt: 'TopEdge AI: they almost bought, we bring them back. Cart recovery, COD and repeat sales on WhatsApp' },
].map((c) => ({ ...c, alt: c.alt || strip(`${c.l1} ${c.l2}`) }));
