import type { ReactNode } from 'react';
import BrandWord, { type BrandPlatform } from './BrandWord';

/**
 * A heading string with each platform's logo set before the first mention of its name.
 * The words are never changed, so the H1 stays exactly what search engines read.
 */
export default function BrandText({ children }: { children: string }) {
  const seen = new Set<string>();
  const out: ReactNode[] = [];
  for (const part of children.split(/(\bWhatsApp\b|\bShopify\b|\bMeta\b|\byour own keys\b)/)) {
    if (/^(WhatsApp|Shopify|Meta)$/.test(part) && !seen.has(part)) {
      seen.add(part);
      out.push(
        <span key={part} className="mkt-brandword">
          <BrandWord platform={part.toLowerCase() as BrandPlatform}>{part}</BrandWord>
        </span>,
      );
    } else if (part === 'your own keys') {
      out.push(
        <span key={part} className="mkt-brandword">
          <span className="mkt-brandstack" aria-hidden>
            {['chatgpt', 'claude', 'gemini'].map((n) => (
              <img key={n} src={`/platforms/${n}.webp`} alt="" width={48} height={48} decoding="async" aria-hidden />
            ))}
          </span>
          {part}
        </span>,
      );
    } else if (part) out.push(part);
  }
  return <>{out}</>;
}
