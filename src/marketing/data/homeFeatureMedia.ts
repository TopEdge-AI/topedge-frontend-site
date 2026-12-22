/**
 * Homepage feature films + CRM bento stills.
 */

import pending from './filmsPending.json';

/** Films whose new render is not finished yet: their slot keeps the previous film. */
export const filmPending = (name: string) => (pending as string[]).includes(name);
export const homeEdition = (name: string) => (filmPending(name) ? (name === 'pixel' ? 5 : 4) : 6);

export type DemoVideo = {
  src: string;
  poster: string;
  /** Smaller encode for phones; when set, mobile autoplays in-view (no Play tap). */
  mobileSrc?: string;
  /** Poster for the phone encode; its presence marks the phone encode as portrait 4:5. */
  mobilePoster?: string;
};

/**
 * Feature films, rendered in 3D from video/cinema: 1600x900, a portrait 720x900 cut for
 * phones and a 4:3 cut for the half-width cards. The number in each file name is the film's
 * edition: a new render gets a new name, so no cache and no CDN copy can serve the old one.
 */
const film = (name: string, ed = homeEdition(name)): DemoVideo => ({
  src: `/marketing/feature-clips/home/${name}${ed}.mp4`,
  mobileSrc: `/marketing/feature-clips/home/${name}${ed}-mobile.mp4`,
  poster: `/marketing/feature-clips/home/${name}${ed}-poster.jpg`,
  mobilePoster: `/marketing/feature-clips/home/${name}${ed}-mobile-poster.jpg`,
});

export const HOME_FILMS = {
  cart: film('cart'),
  campaigns: film('campaigns'),
  optin: film('optin'),
  pixel: film('pixel'),
  cod: film('cod'),
  flow: film('flow'),
  intent: film('intent'),
  identity: film('identity'),
  segments: film('segments'),
  profit: film('profit'),
} as const;

/** Hero films of the feature pages that have no home film. */
const pageFilm = (dir: string): DemoVideo => {
  const ed = filmPending(`${dir}/h`) ? 4 : 6;
  return {
    src: `/marketing/feature-clips/${dir}/h${ed}.mp4`,
    mobileSrc: `/marketing/feature-clips/${dir}/h${ed}-m.mp4`,
    poster: `/marketing/feature-clips/${dir}/h${ed}-poster.jpg`,
    mobilePoster: `/marketing/feature-clips/${dir}/h${ed}-m-poster.jpg`,
  };
};

export const PAGE_FILMS = {
  brain: pageFilm('brain'),
  journeys: pageFilm('journeys'),
  meta: pageFilm('meta'),
  rules: pageFilm('rules'),
  warranty: pageFilm('warranty'),
} as const;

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
