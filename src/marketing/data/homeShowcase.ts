import { Gift, Megaphone, Package, Radar, ShoppingCart, Workflow, type LucideIcon } from 'lucide-react';
import type { DitherTone } from '../components/effects/DitherCanvas';
import { HOME_FILMS, PAGE_FILMS, type DemoVideo } from './homeFeatureMedia';

export type HomeFeature = {
  id: string;
  title: string;
  body: string;
  href: string;
  cta: string;
  film: DemoVideo;
  /** Matches the film's own background, so the frame reads as part of it. */
  tone: DitherTone;
};

/** The six jobs in the tabbed player. The rest of the suite is in HOME_FEATURES. */
export const SHOWCASE_TABS: (HomeFeature & { tab: string; icon: LucideIcon })[] = [
  {
    id: 'abandoned-cart',
    tab: 'Cart recovery',
    icon: ShoppingCart,
    title: 'Abandoned Cart Recovery',
    body: 'Three timed WhatsApp reminders bring shoppers back to the same checkout.',
    href: '/features/journeys',
    cta: 'See cart recovery',
    film: HOME_FILMS.cart,
    tone: 'coral',
  },
  {
    id: 'cod-prepaid',
    tab: 'COD to prepaid',
    icon: Package,
    title: 'COD Confirmation and Prepaid',
    body: 'Confirm every COD order before it ships, because a returned parcel costs ₹180 to ₹240.',
    href: '/features/cod-confirmation',
    cta: 'See COD confirmation',
    film: HOME_FILMS.cod,
    tone: 'sand',
  },
  {
    id: 'optin-popup',
    tab: 'Opt-in tools',
    icon: Gift,
    title: 'Website Opt-in Tools',
    body: 'Popup, spin wheel and chat widget turn visitors into a consented WhatsApp list.',
    href: '/features/opt-in-tools',
    cta: 'See opt-in tools',
    film: HOME_FILMS.optin,
    tone: 'amber',
  },
  {
    id: 'audience-campaigns',
    tab: 'Campaigns',
    icon: Megaphone,
    title: 'Broadcast Campaigns',
    body: 'Send a Meta-approved template to a segment and track the revenue it earns.',
    href: '/features/campaigns',
    cta: 'See campaigns',
    film: HOME_FILMS.campaigns,
    tone: 'coral',
  },
  {
    id: 'website-pixel',
    tab: 'Tracking pixel',
    icon: Radar,
    title: 'Website Tracking Pixel',
    body: 'See who is browsing now, matched to a WhatsApp number you can message.',
    href: '/features/analytics',
    cta: 'See the pixel',
    film: HOME_FILMS.pixel,
    tone: 'teal',
  },
  {
    id: 'shopify-tools',
    tab: 'Flow builder',
    icon: Workflow,
    title: 'Flow Builder + Shopify Tools',
    body: 'Fetch an order, fix an address or cancel a shipment without leaving the chat.',
    href: '/features/flow-builder',
    cta: 'See Flow Builder',
    film: HOME_FILMS.flow,
    tone: 'emerald',
  },
];

/** The last one spans both columns. */
export const HOME_FEATURES: HomeFeature[] = [
  {
    id: 'intent-detection',
    title: 'Real-time Intent Detection',
    body: 'Spot shipping, returns and COD questions in the chat and route each to the right flow.',
    href: '/features/intent-detection',
    cta: 'See intent routing',
    film: HOME_FILMS.intent,
    tone: 'rose',
  },
  {
    id: 'unified-identity',
    title: 'Unified Customer Identity',
    body: 'Every chat carries the shopper’s full order history, across every number and email they use.',
    href: '/features/audience-crm',
    cta: 'See profiles',
    film: HOME_FILMS.identity,
    tone: 'sky',
  },
  {
    id: 'segmentation',
    title: 'Smart Audience Segmentation',
    body: 'Group customers by carts, COD risk and orders, then see what each group earned.',
    href: '/features/audience-crm',
    cta: 'See audiences',
    film: HOME_FILMS.segments,
    tone: 'violet',
  },
  {
    id: 'ai-brain',
    title: 'WhatsApp AI on your own API keys',
    body: 'Connect OpenAI, Claude or Gemini and answer from your catalog and policies.',
    href: '/features/ai-brain',
    cta: 'See AI Brain',
    film: PAGE_FILMS.brain,
    tone: 'violet',
  },
  {
    id: 'chat-rules',
    title: 'Chat Assignment Rules',
    body: 'Assign chats by keyword, COD intent or VIP status, so each one reaches the right person.',
    href: '/features/chat-rules',
    cta: 'See chat rules',
    film: PAGE_FILMS.rules,
    tone: 'teal',
  },
  {
    id: 'warranty',
    title: 'Warranty registration and claims',
    body: 'Buyers register with a WhatsApp OTP, and every claim is assigned against the Shopify order.',
    href: '/features/warranty',
    cta: 'See warranty',
    film: PAGE_FILMS.warranty,
    tone: 'emerald',
  },
  {
    id: 'net-profit',
    title: 'Net Profit After RTO',
    body: 'See what you kept after COGS, COD fees, RTO, gateway charges and ad spend.',
    href: '/features/profit-loss',
    cta: 'See profit and costs',
    film: HOME_FILMS.profit,
    tone: 'emerald',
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
