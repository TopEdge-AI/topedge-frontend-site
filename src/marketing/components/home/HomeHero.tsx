import { Link } from 'react-router-dom';
import { COMPANY_SHOPIFY_APP_URL } from '../../legal/companyIdentity';
import DitherCanvas from '../effects/DitherCanvas';
import ProofBadges from '../ProofBadges';
import BrandName from './BrandName';
import HomeHeroVideo from './HomeHeroVideo';
import HomeTrust from './HomeTrust';

/**
 * Headline, then the launch film on its own. The per-feature films live in
 * HomeShowcase below. The H1 wording is the page's search target: keep it.
 */
export default function HomeHero() {
  return (
    <section className="hp-hero" data-section="home-hero">
      <div className="hp-hero__top">
        <div className="hp-hero__wash" aria-hidden>
          <DitherCanvas tone="violet" shape="rise" interactive />
        </div>
        <div className="hp-hero__copy">
          <h1 className="hp-hero__title">
            <span>Recover carts. Confirm COD orders. </span>
            <span>
              The <BrandName platform="whatsapp">WhatsApp</BrandName> app for{' '}
              <BrandName platform="shopify">Shopify</BrandName> India.
            </span>
          </h1>
          <p className="hp-hero__sub">
            TopEdge AI is all-in-one D2C software for Shopify stores, built as one suite. Flat INR
            plans start at ₹1,999/mo with a 14-day free trial.
          </p>
          <div className="hp-hero__actions">
            <Link to="/signup" className="hp-btn hp-btn--lg" data-cta-id="home.hero.start_trial">
              Start free trial
            </Link>
            <a
              className="hp-btn hp-btn--lg hp-btn--light"
              data-cta-id="home.hero.shopify_app"
              href={COMPANY_SHOPIFY_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="/platforms/shopify-rich.svg" alt="" width={20} height={20} decoding="async" aria-hidden />
              Install on Shopify
            </a>
          </div>
          <ProofBadges compact className="hp-hero__ratings" />
        </div>
        <div className="hp-hero__film">
          <HomeHeroVideo />
        </div>
      </div>
      <div className="hp-hero__trust">
        <HomeTrust />
      </div>
    </section>
  );
}
