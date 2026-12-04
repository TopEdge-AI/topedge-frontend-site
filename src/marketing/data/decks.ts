/**
 * The decks the partner program hands out.
 *
 * Each deck is served twice: as the PDF a partner downloads and forwards, and
 * as one WebP per slide for the in-page viewer, because a PDF opens badly on a
 * phone and a 4 MB download is a poor way to answer "what is this?".
 *
 * Regenerate the slide images with:
 *   node scripts/make-deck-slides.mjs --pdf <path> --slug <slug>
 *
 * scripts/check-decks.mjs fails the build when a slide listed here is missing
 * from public/, when the slide count is wrong, or when the stated PDF size has
 * drifted from the file on disk.
 */

export type Deck = {
  slug: string;
  /** Short name used in the card title and the viewer header. */
  title: string;
  /** The line under the title. One sentence. */
  summary: string;
  /** Who the deck is written for, shown as the card eyebrow. */
  audience: string;
  /** Three things a reader learns from it. Facts, not adjectives. */
  covers: string[];
  pdfPath: string;
  /** Filename a download lands as. */
  downloadName: string;
  /** Megabytes, one decimal. check-decks.mjs holds this to the real file. */
  pdfSizeMb: number;
  updated: string;
  /** Directory of 01.webp ... NN.webp, 1600px wide, 16:9. */
  slideDir: string;
  /** One line per slide, in order. Doubles as the viewer's alt text. */
  slides: string[];
};

export const DECKS: Deck[] = [
  {
    slug: 'partner-program',
    title: 'Partner program deck',
    summary:
      'The whole referral offer in sixteen slides: the rates, the tiers, what each plan pays you and how a payout reaches your bank.',
    audience: 'For agencies, freelancers, creators and consultants',
    covers: [
      'What Launch, Growth and Scale pay you at 20%, 30% and 40%',
      'What three, five, ten and twenty clients add up to each month',
      'The tracking, tax and promotion rules, in plain words',
    ],
    pdfPath: '/decks/topedge-ai-partner-program-deck.pdf',
    downloadName: 'TopEdge-AI-Partner-Program-Deck.pdf',
    pdfSizeMb: 4.7,
    updated: '2026-12-03',
    slideDir: '/decks/partner-program',
    slides: [
      'Recommend TopEdge AI and earn 20% to 40% every month, with the partner dashboard showing earnings, payouts and a sign-up link.',
      'Shopify brands using TopEdge AI, two founder quotes, and the Product Hunt, Trustpilot, Meta Business Partner and Shopify App Store badges.',
      'Who the program is for: agencies, freelancers, creators and consultants who already advise Shopify brands.',
      'The offer in four numbers: 20% to 40% of every payment, every month, nothing to join, and a 90 day link window.',
      'The tiers: 20% on one to four paying clients, 30% on five to nine, and 40% on ten or more.',
      'What it adds up to each month: about ₹2,033 at three clients, ₹5,083 at five, ₹13,556 at ten and ₹27,112 at twenty.',
      'Your share per plan per month: Launch ₹339 to ₹678, Growth ₹678 to ₹1,356 and Scale ₹1,102 to ₹2,203, depending on your tier.',
      'From first link to first payout: the partner dashboard, the WhatsApp pitch to a client, and the money landing in a bank account.',
      'The payout clock: the client pays, TopEdge AI checks it for seven days, the commission is approved, and it is paid on the 1st.',
      'The earnings view in the partner dashboard: earned this month, on hold, approved, scheduled and paid lifetime.',
      'The referrals table: every business that signed up through a link, with its status, plan and what it has earned you.',
      'What your clients get: more contacts, more orders, fewer returns and happier buyers, with the modules behind each.',
      'The pitch to a client: carts, COD confirmation and order updates on WhatsApp, with 14 days free and no card.',
      'The rules in plain words: tracking, who counts as a client, billing, promotion, tax and how a rate change applies.',
      'Quick answers: free to join, a PAN is needed to be paid, your rate never drops once reached, and there is no minimum payout.',
      'How to join: the QR code, WhatsApp, partners.topedgeai.com and team@topedgeai.com, with the two founders.',
    ],
  },
  {
    slug: 'agency-proposal',
    title: 'Agency proposal deck',
    summary:
      'The managed track for agencies that build and launch stores: your client pays one yearly price, we run the suite after handover, and you keep the relationship.',
    audience: 'For agencies that build and launch Shopify stores',
    covers: [
      'What an agency earns on a one, two or three year plan',
      'What TopEdge AI handles after the handover, and what stays yours',
      'The one all-in client price, with 0% markup on Meta message fees',
    ],
    pdfPath: '/decks/topedge-ai-agency-proposal-deck.pdf',
    downloadName: 'TopEdge-AI-Agency-Proposal-Deck.pdf',
    pdfSizeMb: 3.3,
    updated: '2026-12-03',
    slideDir: '/decks/agency-proposal',
    slides: [
      'The agency proposal: what TopEdge AI pays on every Shopify store you launch, with WhatsApp cart, COD and order update threads.',
      'Shopify brands using TopEdge AI, two founder quotes, and the Product Hunt, Trustpilot, Meta Business Partner and Shopify App Store badges.',
      'Paid on the first sale and on every renewal, with the top payout for a single store and no cap on how many you bring.',
      'Your part, three small things: introduce us, add the suite to your proposal, and stay the main contact for the brand.',
      'Our part, everything after the handover: install and connect it, run campaigns and support every month, then pay you and report.',
      'What your client gets: 300 orders and 5,000 campaign or email sends a month, with a dedicated growth manager.',
      'One all-in price for the client each year, with 0% markup on Meta message fees, setup and training included.',
      'What you earn per store on a one, two or three year plan, with what the client pays and your share on each.',
      'We run it, you keep the client: what TopEdge AI handles, and the relationship, retainer and credit that stay yours.',
      'Live in three steps: you introduce, we integrate, and you are paid on the first sale and every renewal.',
      'How to start: WhatsApp, topedgeai.com and team@topedgeai.com, with the two founders.',
    ],
  },
];

export function deckBySlug(slug: string): Deck | undefined {
  return DECKS.find((d) => d.slug === slug);
}

/** `/decks/partner-program/04.webp` for slide 4 (1-based). */
export function slideSrc(deck: Deck, index: number): string {
  return `${deck.slideDir}/${String(index + 1).padStart(2, '0')}.webp`;
}

/** The 320px copy the viewer's thumbnail rail uses. */
export function thumbSrc(deck: Deck, index: number): string {
  return `${deck.slideDir}/thumbs/${String(index + 1).padStart(2, '0')}.webp`;
}

export function deckUpdatedLabel(deck: Deck): string {
  return new Date(`${deck.updated}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
