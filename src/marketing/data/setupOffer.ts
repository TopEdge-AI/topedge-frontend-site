/**
 * Free end-to-end setup (owner, 22 Dec 2026): our team does the first setup. It is
 * normally a one-time 10,000 rupee charge and is free on every plan.
 */
export const SETUP_OFFER = {
  price: '₹10,000',
  steps: [
    { icon: '/platforms/shopify-rich.svg', title: 'Shopify connected', body: 'Orders, carts and products start syncing.' },
    { icon: '/platforms/whatsapp-badge.svg', title: 'WhatsApp connected', body: 'Your own number, in your own Meta account.' },
    { icon: '/brand/meta-mark.webp', title: 'Templates submitted', body: 'Written with you and sent to Meta for approval.' },
    { icon: '/brand-mark-56.png', title: 'First journeys live', body: 'Cart recovery and COD confirmation, tested and on.' },
  ],
  faq: {
    q: 'Is setup included?',
    a: 'Yes. Our team does the end-to-end setup for you, free on every plan. It is normally a one-time ₹10,000 charge. We connect Shopify and your own WhatsApp number, submit your first templates to Meta, and switch on cart recovery and COD confirmation with you.',
  },
} as const;
