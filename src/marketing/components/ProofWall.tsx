import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import raw from '../data/socialProof.json';
import trustBrands from '../data/trustBrands.json';
import { CUSTOMER_STORIES, TRUSTPILOT_QUOTES } from '../data/socialProof';
import { ProductHuntMark } from './ProductHuntProof';
import '../styles/proof-wall.css';

/*
 * Review wall: columns of uneven cards that drift slowly and fade out at the top and bottom.
 * Every card is real: a review published on Trustpilot or Product Hunt, word for word, a
 * quote a customer gave us (socialProof.json), or the logo of a brand that uses TopEdge AI.
 * No faces: we do not have our reviewers' photos, and a drawn one says nothing about them.
 */

type Card =
  | { kind: 'quote'; text: string; name: string; role?: string; source?: 'trustpilot' | 'productHunt'; logo?: string; logoW?: number }
  | { kind: 'logo'; name: string; src: string; w: number; h: number };

const STAR = 'M12 1.6l3.1 7.2 7.8.6-5.9 5.1 1.8 7.6L12 18l-6.8 4.1 1.8-7.6L1.1 9.4l7.8-.6z';

/** Every brand logo on the site, then the merchants who are only on this wall. */
const LOGOS = [
  ...trustBrands.map((b) => ({ name: b.name, src: b.src, w: b.w, h: 112 })),
  { name: 'ajeeb', src: '/trust/ajeeb-black.png', w: 177, h: 96 },
  { name: 'Ecom', src: '/trust/ecom-black.png', w: 100, h: 96 },
  { name: 'Oleez Online', src: '/trust/oleez-black.png', w: 291, h: 96 },
];

const HEIGHT = (c: Card) => (c.kind === 'logo' ? 120 : 130 + c.text.length * 0.78);

function quotes(): Card[] {
  return [
    ...CUSTOMER_STORIES.map((s) => ({
      kind: 'quote' as const,
      text: s.quote,
      name: s.person,
      role: s.role,
      logo: trustBrands.find((b) => b.name === s.name)?.src,
      logoW: trustBrands.find((b) => b.name === s.name)?.w,
    })),
    ...TRUSTPILOT_QUOTES.map((q) => ({ kind: 'quote' as const, text: q.text, name: q.author, source: 'trustpilot' as const })),
    ...raw.reviews.map((r) => ({
      kind: 'quote' as const,
      text: r.text,
      name: r.author === 'Consumer' ? 'Trustpilot reviewer' : r.author,
      source: r.source as 'trustpilot' | 'productHunt',
    })),
  ];
}

/**
 * Quotes go to the shortest column, longest first, then the logos are shared out evenly and
 * slipped between them, so every column mixes both and no two columns match.
 */
function deal(columns: number) {
  const out = Array.from({ length: columns }, () => ({ h: 0, cards: [] as Card[] }));
  for (const c of quotes().sort((a, b) => HEIGHT(b) - HEIGHT(a))) {
    const to = out.reduce((a, b) => (b.h < a.h ? b : a));
    // Short ones in front of long ones by turns.
    if (to.cards.length % 2) to.cards.push(c);
    else to.cards.unshift(c);
    to.h += HEIGHT(c);
  }
  const each = out.map((_, i) => LOGOS.filter((_l, k) => k % columns === i));
  return out.map((col, i) => {
    const logos: Card[] = each[i].map((l) => ({ kind: 'logo', ...l }));
    const gap = col.cards.length / logos.length;
    const mixed: Card[] = [];
    let used = 0;
    col.cards.forEach((c, n) => {
      mixed.push(c);
      while (used < logos.length && used * gap < n + 0.99) mixed.push(logos[used++]);
    });
    return { h: mixed.reduce((a, c) => a + HEIGHT(c), 0), cards: mixed };
  });
}

function Face({ card }: { card: Card }) {
  if (card.kind === 'logo') {
    return (
      <div className="pw-card pw-card--logo">
        <img src={card.src} alt={card.name} width={card.w} height={card.h} loading="lazy" decoding="async" />
      </div>
    );
  }
  return (
    <figure className="pw-card">
      <blockquote>{card.text}</blockquote>
      <figcaption>
        <span className="pw-who">
          <b>{card.name}</b>
          {card.role ? <span>{card.role}</span> : null}
          {card.source ? <span>{card.source === 'trustpilot' ? 'on Trustpilot' : 'on Product Hunt'}</span> : null}
        </span>
        {card.logo ? <img className="pw-from" src={card.logo} alt="" aria-hidden="true" width={card.logoW} height={112} loading="lazy" decoding="async" /> : null}
        {card.source === 'productHunt' ? <ProductHuntMark size={26} /> : null}
        {card.source === 'trustpilot' ? (
          <svg viewBox="0 0 24 24" width={26} height={26} aria-hidden>
            <path d={STAR} fill="#00b67a" />
          </svg>
        ) : null}
      </figcaption>
    </figure>
  );
}

export default function ProofWall({
  title,
  highlight,
  sub,
  children,
}: {
  title: string;
  highlight?: string;
  sub?: string;
  /** Optional strip between the sub line and the wall (the review scores). */
  children?: ReactNode;
}) {
  const [count, setCount] = useState(3);
  const columns = useMemo(() => deal(count), [count]);
  // The second copy only gives the loop something to scroll into. It is added in the
  // browser, never in the saved HTML, so no review is on the page twice for a crawler.
  const [loop, setLoop] = useState(false);
  useEffect(() => {
    const saving = (window as Window & { __TOPEDGE_PRERENDER__?: boolean }).__TOPEDGE_PRERENDER__;
    setLoop(!saving && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const wide = window.matchMedia('(min-width: 1024px)');
    const mid = window.matchMedia('(min-width: 701px)');
    const fit = () => setCount(wide.matches ? 3 : mid.matches ? 2 : 1);
    fit();
    wide.addEventListener('change', fit);
    mid.addEventListener('change', fit);
    return () => {
      wide.removeEventListener('change', fit);
      mid.removeEventListener('change', fit);
    };
  }, []);

  return (
    <section className="mkt-pwall-section" aria-labelledby="mkt-pwall-heading">
      <h2 id="mkt-pwall-heading" className="mkt-pwall-section__title">
        {title}
        {highlight ? (
          <>
            <br />
            <span className="mkt-pwall-section__hl">{highlight}</span>
          </>
        ) : null}
      </h2>
      {sub ? <p className="mkt-pwall-section__sub">{sub}</p> : null}
      {children ? <div className="mkt-pwall-section__extra">{children}</div> : null}
      <div className={loop ? 'pw is-live' : 'pw'} style={{ '--pw-cols': count } as CSSProperties}>
        {columns.map((col, i) => (
          <div key={i} className="pw-col">
            <div className="pw-track" style={{ '--pw-time': `${Math.round(col.h / 24)}s` } as CSSProperties}>
              {(loop ? [0, 1] : [0]).map((copy) => (
                <div key={copy} className="pw-set" aria-hidden={copy ? true : undefined}>
                  {col.cards.map((card, k) => (
                    <Face key={k} card={card} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
