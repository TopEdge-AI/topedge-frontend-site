import type { ReactNode } from 'react';
import {
  Banknote,
  Bot,
  BarChart3,
  Mail,
  MessageCircle,
  Package,
  PackageX,
  Rocket,
  ShoppingBag,
  ShoppingCart,
  Truck,
  ClipboardCheck,
  Clock,
  Gauge,
  IndianRupee,
  LifeBuoy,
  Megaphone,
  Settings,
  ShieldCheck,
  Users,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { SiFacebook, SiInstagram, SiYoutube } from 'react-icons/si';

/**
 * A heading string with each brand's logo set before the first mention of its name.
 * A title that names no brand gets one small icon tile on its subject instead (COD,
 * RTO, cart). The words are never changed, so the H1 stays exactly what search engines
 * read, and every mark is hidden from screen readers because the word beside it says it.
 */
const compare = (id: string, ext = 'svg') => `/marketing/compare/compare-logo-${id}.${ext}`;
const LOGOS: Record<string, string> = {
  whatsapp: '/platforms/whatsapp-badge.svg',
  shopify: '/platforms/shopify-rich.svg',
  meta: '/brand/meta-mark.webp',
  'topedge ai': '/brand-mark-56.png',
  wati: compare('wati', 'png'),
  aisensy: compare('aisensy', 'png'),
  interakt: compare('interakt', 'png'),
  bitespeed: compare('bitespeed', 'png'),
  zoko: compare('zoko'),
  getgabs: compare('getgabs'),
  kanal: compare('kanal'),
  dondy: compare('dondy'),
  updatrr: compare('updatrr'),
  gupshup: compare('gupshup'),
};
const GLYPHS = {
  facebook: <SiFacebook color="#0866ff" />,
  instagram: <SiInstagram color="#e4405f" />,
  youtube: <SiYoutube color="#ff0033" />,
} as const;
const PROVIDERS = 'your own keys';
const BRANDS = new RegExp(`\\b(${[...Object.keys(LOGOS), ...Object.keys(GLYPHS), PROVIDERS].join('|')})\\b`, 'i');

/** Subject tiles, first match wins. */
const SUBJECTS: [RegExp, LucideIcon, string][] = [
  [/\bRTO\b/, PackageX, 'coral'],
  [/\bCOD\b/, Banknote, 'green'],
  [/\bcarts?\b/i, ShoppingCart, 'violet'],
  [/\bshipping\b/i, Truck, 'blue'],
  [/\borders?\b/i, Package, 'amber'],
  [/\bgokwik\b/i, ShoppingBag, 'blue'],
  [/\bcomparisons\b/i, BarChart3, 'blue'],
  [/\becommerce\b/i, ShoppingBag, 'violet'],
  [/\bproduct\b/i, ShoppingBag, 'coral'],
  [/\bemail\b/i, Mail, 'blue'],
  [/\bautomation\b/i, Workflow, 'violet'],
  [/\bAI\b/, Bot, 'violet'],
  [/\bmessage\b/i, MessageCircle, 'green'],
  [/\b(growth|quickstart)\b/i, Rocket, 'coral'],
  [/\bwarranty\b/i, ShieldCheck, 'green'],
  [/\bcampaigns?\b/i, Megaphone, 'coral'],
  [/\b(audience|segment|customers)\b/i, Users, 'blue'],
  [/\b(journeys?|flow)\b/i, Workflow, 'violet'],
  [/\b(chats?|opt-in)\b/i, MessageCircle, 'green'],
  [/\b(pricing|costs)\b/i, IndianRupee, 'green'],
  [/\bchecklist\b/i, ClipboardCheck, 'green'],
  [/\breports\b/i, BarChart3, 'blue'],
  [/\blimits\b/i, Gauge, 'amber'],
  [/\b24-hour\b/i, Clock, 'amber'],
  [/\bsettings\b/i, Settings, 'violet'],
  [/\btroubleshooting\b/i, LifeBuoy, 'coral'],
];

const hide = { 'aria-hidden': true } as const;

function Logo({ name }: { name: string }) {
  if (name === PROVIDERS) {
    return (
      <span className="mkt-brandstack" {...hide}>
        {['chatgpt', 'claude', 'gemini'].map((n) => (
          <img key={n} src={`/platforms/${n}.webp`} alt="" width={48} height={48} decoding="async" {...hide} />
        ))}
      </span>
    );
  }
  if (name in GLYPHS) {
    return (
      <span className="mkt-brandmark mkt-brandmark--glyph" {...hide}>
        {GLYPHS[name as keyof typeof GLYPHS]}
      </span>
    );
  }
  const kind = name === 'shopify' || name === 'meta' ? name : LOGOS[name].includes('compare') ? 'app' : 'badge';
  return <img className={`mkt-brandmark mkt-brandmark--${kind}`} src={LOGOS[name]} alt="" width={48} height={48} decoding="async" {...hide} />;
}

export default function BrandText({
  children,
  context,
}: {
  children: string;
  /** The whole title, when this string is one part of it, so a part never adds a second subject tile. */
  context?: string;
}) {
  const out: ReactNode[] = [];
  if (BRANDS.test(context ?? children)) {
    const seen = new Set<string>();
    children.split(new RegExp(BRANDS.source, 'i')).forEach((part, i) => {
      const name = part.toLowerCase();
      if (i % 2 && !seen.has(name)) {
        seen.add(name);
        out.push(
          <span key={i} className="mkt-brandword">
            <Logo name={name} />
            {part}
          </span>,
        );
      } else out.push(part);
    });
    return <>{out}</>;
  }
  const hit = SUBJECTS.find(([re]) => re.test(context ?? children));
  const m = hit && hit[0].exec(children);
  if (!hit || !m) return <>{children}</>;
  const Icon = hit[1];
  return (
    <>
      {children.slice(0, m.index)}
      <span className="mkt-brandword">
        <span className={`mkt-brandtile mkt-brandtile--${hit[2]}`} {...hide}>
          <Icon strokeWidth={2.2} />
        </span>
        {m[0]}
      </span>
      {children.slice(m.index + m[0].length)}
    </>
  );
}
