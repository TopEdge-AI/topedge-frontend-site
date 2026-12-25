import type { ReactNode } from 'react';

/**
 * A heading string with each brand's logo set before the first mention of its name.
 * A title that names no brand gets one small icon tile on its subject instead (COD,
 * RTO, cart). The words are never changed, so the H1 stays exactly what search engines
 * read, and every mark is hidden from screen readers because the word beside it says it.
 *
 * Every mark is an <img>, never an inline <svg>. Ahrefs stops reading an H1 at the first
 * inline <svg>, so "[icon]Quickstart" was reported as an empty H1 on 28 pages and "Gallabox
 * [icon]Pricing" as "Gallabox" (crawl of 24 Dec 2026). check-dist.mjs fails the build if an
 * inline <svg> gets back into an H1.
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
/** Title icons, drawn from Lucide (white stroke, on a coloured tile) and Simple Icons. */
const icon = (id: string) => `/platforms/title/${id}.svg`;
const GLYPHS = ['facebook', 'instagram', 'youtube'];
const PROVIDERS = 'your own keys';
const BRANDS = new RegExp(`\\b(${[...Object.keys(LOGOS), ...GLYPHS, PROVIDERS].join('|')})\\b`, 'i');

/** Subject tiles, first match wins. */
const SUBJECTS: [RegExp, string, string][] = [
  [/\bRTO\b/, 'package-x', 'coral'],
  [/\bCOD\b/, 'banknote', 'green'],
  [/\bcarts?\b/i, 'shopping-cart', 'violet'],
  [/\bshipping\b/i, 'truck', 'blue'],
  [/\borders?\b/i, 'package', 'amber'],
  [/\bgokwik\b/i, 'shopping-bag', 'blue'],
  [/\bcomparisons\b/i, 'bar-chart', 'blue'],
  [/\becommerce\b/i, 'shopping-bag', 'violet'],
  [/\bproduct\b/i, 'shopping-bag', 'coral'],
  [/\bemail\b/i, 'mail', 'blue'],
  [/\bautomation\b/i, 'workflow', 'violet'],
  [/\bAI\b/, 'bot', 'violet'],
  [/\bmessage\b/i, 'message', 'green'],
  [/\b(growth|quickstart)\b/i, 'rocket', 'coral'],
  [/\bwarranty\b/i, 'shield-check', 'green'],
  [/\bcampaigns?\b/i, 'megaphone', 'coral'],
  [/\b(audience|segment|customers)\b/i, 'users', 'blue'],
  [/\b(journeys?|flow)\b/i, 'workflow', 'violet'],
  [/\b(chats?|opt-in)\b/i, 'message', 'green'],
  [/\b(pricing|costs)\b/i, 'rupee', 'green'],
  [/\bchecklist\b/i, 'checklist', 'green'],
  [/\breports\b/i, 'bar-chart', 'blue'],
  [/\blimits\b/i, 'gauge', 'amber'],
  [/\b24-hour\b/i, 'clock', 'amber'],
  [/\bsettings\b/i, 'settings', 'violet'],
  [/\btroubleshooting\b/i, 'life-buoy', 'coral'],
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
  if (GLYPHS.includes(name)) {
    return <img className="mkt-brandmark" src={icon(name)} alt="" width={24} height={24} decoding="async" {...hide} />;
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
  return (
    <>
      {children.slice(0, m.index)}
      <span className="mkt-brandword">
        <span className={`mkt-brandtile mkt-brandtile--${hit[2]}`} {...hide}>
          <img src={icon(hit[1])} alt="" width={24} height={24} decoding="async" {...hide} />
        </span>
        {m[0]}
      </span>
      {children.slice(m.index + m[0].length)}
    </>
  );
}
