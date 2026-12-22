import { FEATURE_IMAGES, FEATURE_VIDEOS, type DemoVideo } from './homeFeatureMedia';

export type ShowcaseTone = 'violet' | 'emerald' | 'sky' | 'amber' | 'rose' | 'indigo';

export type ShowcaseTab = {
  id: string;
  label: string;
  /** First line of the H1 while this tab is open. Line two never changes. */
  headline: string;
  /** Basename in /marketing/hero, rendered at 720w and 1280w. */
  poster: string;
  video: DemoVideo;
  /** Stop before this second (recordings that end on a desktop frame). */
  endAt?: number;
  tone: ShowcaseTone;
};

/** The raw recording ends on the author's desktop from ~26.6s. */
const INTENT_END = 26.3;

export const SHOWCASE_TABS: ShowcaseTab[] = [
  {
    id: 'cart',
    label: 'Cart recovery',
    headline: 'Recover lost carts',
    poster: 'cart-recovery',
    video: FEATURE_VIDEOS.cart,
    tone: 'violet',
  },
  {
    id: 'cod',
    label: 'COD to prepaid',
    headline: 'Turn COD into prepaid',
    poster: 'cod-prepaid',
    video: FEATURE_VIDEOS.cod,
    tone: 'emerald',
  },
  {
    id: 'flows',
    label: 'Flow builder',
    headline: 'Automate every order',
    poster: 'flow-builder',
    video: FEATURE_VIDEOS.shopifyTools,
    tone: 'sky',
  },
  {
    id: 'optin',
    label: 'Opt-in tools',
    headline: 'Grow your list',
    poster: 'optin-popup',
    video: FEATURE_VIDEOS.optin,
    tone: 'amber',
  },
  {
    id: 'intent',
    label: 'Intent detection',
    headline: 'Catch buying intent',
    poster: 'intent',
    video: FEATURE_VIDEOS.intent,
    endAt: INTENT_END,
    tone: 'indigo',
  },
  {
    id: 'segments',
    label: 'Segments',
    headline: 'Reach the right buyers',
    poster: 'segment',
    video: FEATURE_VIDEOS.segmentation,
    tone: 'rose',
  },
];

export type HomeFeature = {
  id: string;
  title: string;
  body: string;
  href: string;
  linkLabel: string;
  tone: ShowcaseTone;
} & (
  | { kind: 'video'; poster: string; video: DemoVideo; endAt?: number }
  | { kind: 'image'; src: string }
  | { kind: 'pixel' }
);

export const HOME_FEATURES: HomeFeature[] = [
  {
    id: 'abandoned-cart',
    title: 'Abandoned cart workflow',
    body: 'Recover checkouts with timed WhatsApp nudges, sent when a shopper leaves items behind.',
    href: '/features/journeys#abandoned-cart',
    linkLabel: 'Explore cart recovery',
    tone: 'violet',
    kind: 'video',
    poster: 'cart-recovery',
    video: FEATURE_VIDEOS.cart,
  },
  {
    id: 'cod-prepaid',
    title: 'COD to prepaid',
    body: 'Move cash on delivery orders to prepaid before they ship, on a canvas you can see.',
    href: '/features/journeys',
    linkLabel: 'Explore journeys',
    tone: 'emerald',
    kind: 'video',
    poster: 'cod-prepaid',
    video: FEATURE_VIDEOS.cod,
  },
  {
    id: 'shopify-tools',
    title: 'Flow builder and Shopify tools',
    body: 'Flows that fetch orders, update addresses, cancel shipments and hand off to your team.',
    href: '/features/flow-builder',
    linkLabel: 'Explore flow builder',
    tone: 'sky',
    kind: 'video',
    poster: 'flow-builder',
    video: FEATURE_VIDEOS.shopifyTools,
  },
  {
    id: 'optin-popup',
    title: 'Website opt-in tools',
    body: 'Popups, spin wheel, mystery discount and a WhatsApp widget that build a consented list.',
    href: '/features/opt-in-tools',
    linkLabel: 'Explore opt-in tools',
    tone: 'amber',
    kind: 'video',
    poster: 'optin-popup',
    video: FEATURE_VIDEOS.optin,
  },
  {
    id: 'intent-detection',
    title: 'Real-time intent detection',
    body: 'Read purchase, size and COD signals in chat, then start the right journey.',
    href: '/features/intent-detection',
    linkLabel: 'Explore intent detection',
    tone: 'indigo',
    kind: 'video',
    poster: 'intent',
    video: FEATURE_VIDEOS.intent,
    endAt: INTENT_END,
  },
  {
    id: 'segmentation',
    title: 'Smart audience segments',
    body: 'Build cohorts from carts, COD risk and purchase history, then track attributed revenue.',
    href: '/features/audience-crm',
    linkLabel: 'Explore audience CRM',
    tone: 'rose',
    kind: 'video',
    poster: 'segment',
    video: FEATURE_VIDEOS.segmentation,
  },
  {
    id: 'audience-campaigns',
    title: 'Custom audience campaigns',
    body: 'Pick an audience, choose an approved Meta template, and measure what each send earns.',
    href: '/features/campaigns',
    linkLabel: 'Explore campaigns',
    tone: 'rose',
    kind: 'image',
    src: FEATURE_IMAGES.campaigns.src,
  },
  {
    id: 'unified-identity',
    title: 'Unified customer identity',
    body: 'Several numbers and emails become one lead, so every chat and order stays together.',
    href: '/features/audience-crm',
    linkLabel: 'Explore customer profiles',
    tone: 'violet',
    kind: 'image',
    src: FEATURE_IMAGES.unifiedIdentity.src,
  },
  {
    id: 'website-pixel',
    title: 'Website tracking pixel',
    body: 'Watch live product views, scroll depth and carts, matched to WhatsApp numbers you can message.',
    href: '/features/analytics',
    linkLabel: 'Explore the pixel',
    tone: 'violet',
    kind: 'pixel',
  },
];

export type YoutubeVideo = { id: string; title: string; duration: string; topic: string };

/** From youtube.com/@topedge_ai. Thumbnails are self-hosted in /marketing/youtube. */
export const YOUTUBE_VIDEOS: YoutubeVideo[] = [
  {
    id: 'ZWSxBw61ZeU',
    title: 'Introducing TopEdge AI: Boost Shopify Revenue with ease',
    duration: '1:11',
    topic: 'Overview',
  },
  {
    id: '_-ZWNSarzeY',
    title: 'Shopify WhatsApp Order Confirmation: Confirm Every COD Order Automatically',
    duration: '3:25',
    topic: 'COD',
  },
  {
    id: '2OnOwJ2NeoY',
    title: 'Shopify Abandoned Cart Recovery with WhatsApp Automation',
    duration: '1:16',
    topic: 'Cart recovery',
  },
  {
    id: 'WprBQhj-AeI',
    title: "How to Reduce COD Returns on Shopify in India (A Founder's ₹60,000 Story)",
    duration: '4:05',
    topic: 'COD',
  },
  {
    id: 'ByiTBbi_s2I',
    title: 'How to Send Bulk WhatsApp Messages Without Getting Banned (2026)',
    duration: '3:09',
    topic: 'Campaigns',
  },
];

/** Each figure restates an answer in the homepage FAQ. Keep the two in step. */
export const HOME_FACTS = [
  { value: '~15 min', label: 'To connect Shopify and WhatsApp' },
  { value: '14 days', label: 'Free trial' },
  { value: '0%', label: 'Markup on Meta message rates' },
];
