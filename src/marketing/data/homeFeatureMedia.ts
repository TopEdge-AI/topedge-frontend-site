/**
 * Homepage feature films + CRM bento stills.
 */

export type DemoVideo = {
  src: string;
  poster: string;
  /** Smaller encode for phones; when set, mobile autoplays in-view (no Play tap). */
  mobileSrc?: string;
  /** Poster for the phone encode; its presence marks the phone encode as portrait 4:5. */
  mobilePoster?: string;
};

/**
 * Code-rendered feature films (Remotion, src/k/site in the film project): one per
 * home story, 1600x900 on desktop and a portrait 720x900 cut composed for phones.
 * The number in each file name is the film's edition: a new render gets a new name, so
 * no cache and no CDN copy can serve the old one.
 */
const film = (name: string, ed = 4): DemoVideo => ({
  src: `/marketing/feature-clips/home/${name}${ed}.mp4`,
  mobileSrc: `/marketing/feature-clips/home/${name}${ed}-mobile.mp4`,
  poster: `/marketing/feature-clips/home/${name}${ed}-poster.jpg`,
  mobilePoster: `/marketing/feature-clips/home/${name}${ed}-mobile-poster.jpg`,
});

export const HOME_FILMS = {
  cart: film('cart', 5), // rendered in 3D, video/cinema/
  campaigns: film('campaigns'),
  optin: film('optin'),
  pixel: film('pixel', 5),
  cod: film('cod'),
  flow: film('flow'),
  intent: film('intent'),
  identity: film('identity'),
  segments: film('segments'),
  profit: film('profit'),
} as const;

/** Hero films of the feature pages (public/marketing/feature-clips/<dir>/h4*). */
const pageFilm = (dir: string): DemoVideo => ({
  src: `/marketing/feature-clips/${dir}/h4.mp4`,
  mobileSrc: `/marketing/feature-clips/${dir}/h4-m.mp4`,
  poster: `/marketing/feature-clips/${dir}/h4-poster.jpg`,
  mobilePoster: `/marketing/feature-clips/${dir}/h4-m-poster.jpg`,
});

export const PAGE_FILMS = {
  brain: pageFilm('brain'),
  journeys: pageFilm('journeys'),
  meta: pageFilm('meta'),
  rules: pageFilm('rules'),
  warranty: pageFilm('warranty'),
} as const;

/** The two half-width home cards: a 4:3 cut on desktop, the portrait cut on phones. */
export const CARD_FILMS: Record<'flow' | 'intent', DemoVideo> = {
  flow: {
    src: '/marketing/feature-clips/home/flow5-card.mp4',
    poster: '/marketing/feature-clips/home/flow5-card-poster.jpg',
    mobileSrc: '/marketing/feature-clips/home/flow5-mobile.mp4',
    mobilePoster: '/marketing/feature-clips/home/flow5-mobile-poster.jpg',
  },
  intent: {
    src: '/marketing/feature-clips/home/intent5-card.mp4',
    poster: '/marketing/feature-clips/home/intent5-card-poster.jpg',
    mobileSrc: '/marketing/feature-clips/home/intent4-mobile.mp4',
    mobilePoster: '/marketing/feature-clips/home/intent4-mobile-poster.jpg',
  },
};

export const CRM_BENTO = {
  orders: {
    id: 'orders',
    titleLead: 'Orders &',
    titleAccent: 'care',
    body: 'Track shipments and warranty claims without leaving WhatsApp.',
    image: '/1.webp?v=20260921lcp',
  },
  profiles: {
    id: 'profiles',
    titleLead: 'Customer',
    titleAccent: 'profiles',
    body: 'Live carts, order value and recovery status in one table.',
    image: '/2.webp?v=20260921lcp',
  },
  stock: {
    id: 'stock',
    titleLead: 'Live',
    titleAccent: 'stock',
    body: 'SKU availability and low-stock alerts, synced from Shopify.',
    image: '/3.webp?v=20260921lcp',
  },
} as const;
