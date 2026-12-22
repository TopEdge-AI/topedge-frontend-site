import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SHOWCASE_TABS } from '../../data/homeShowcase';
import DitherCanvas from '../effects/DitherCanvas';
import HomeShowcase from './HomeShowcase';

const SHOPIFY_APP_URL = 'https://apps.shopify.com/';

/** Headline and product player share one state: the open tab writes line one of the H1. */
export default function HomeHero() {
  const [active, setActive] = useState(0);
  const tab = SHOWCASE_TABS[active];

  return (
    <section className="hp-hero" data-tone={tab.tone}>
      <div className="hp-hero__wash" aria-hidden>
        <DitherCanvas tone={tab.tone} shape="rise" interactive />
      </div>
      <div className="hp-hero__copy">
        <h1 className="hp-hero__title">
          <span key={tab.id} className="hp-hero__accent">
            {tab.headline}
          </span>{' '}
          <span className="hp-hero__line">on WhatsApp for Shopify</span>
        </h1>
        <p className="hp-hero__sub">
          TopEdge AI recovers carts, confirms COD and answers customers with their Shopify order in
          view.
        </p>
        <div className="hp-hero__actions">
          <Link to="/signup" className="hp-btn hp-btn--lg">
            Start free trial
          </Link>
          <a
            className="hp-btn hp-btn--lg hp-btn--light"
            href={SHOPIFY_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="/platforms/shopify.svg" alt="Shopify" width={18} height={18} decoding="async" />
            Install on Shopify
          </a>
        </div>
      </div>
      <div className="hp-hero__stage">
        <HomeShowcase active={active} onChange={setActive} />
      </div>
    </section>
  );
}
