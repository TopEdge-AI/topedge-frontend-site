import type { ReactNode } from 'react';

const MARKS = {
  whatsapp: '/platforms/whatsapp-badge.svg',
  shopify: '/platforms/shopify-rich.svg',
} as const;

/** Full-colour logo and the name it belongs to, kept on one line inside a heading. */
export default function BrandName({ platform, children }: { platform: keyof typeof MARKS; children: ReactNode }) {
  return (
    <span className="hp-brand">
      <img className={`hp-brand__mark hp-brand__mark--${platform}`} src={MARKS[platform]} alt="" width={48} height={48} decoding="async" aria-hidden />
      {children}
    </span>
  );
}
