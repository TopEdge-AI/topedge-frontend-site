import { PrimaryButton } from '../ui';
import HeroRippleBackground from '../effects/HeroRippleBackground';
import HomeTrust from './HomeTrust';
import ProofBadges from '../ProofBadges';
import HomeHeroVideo from './HomeHeroVideo';
import BrandWord from '../BrandWord';

import { COMPANY_SHOPIFY_APP_URL } from '../../legal/companyIdentity';

const SHOPIFY_APP_URL = COMPANY_SHOPIFY_APP_URL;

/**
 * Homepage hero, headline + CTAs + trusted-by, product shot flush to section bottom.
 */
export default function HomeHero() {
  return (
    <section className="home-hero" data-section="home-hero">
      <div className="home-hero__inner">
        <div className="home-hero__board">
          <div className="home-hero__mesh-fill" aria-hidden>
            <img
              className="home-hero__mesh-img"
              src="/hero-aurora-preview.jpg"
              alt=""
              width={1024}
              height={576}
              decoding="async"
              // M15 (30 Nov 2026): this image is the measured LCP element on
              // mobile home, so it must not be fetched at low priority.
              fetchPriority="high"
              aria-hidden
            />
          </div>
          <HeroRippleBackground />
          <div className="home-hero__edge-glow" aria-hidden />

          <div className="home-hero__layout">
            <div className="home-hero__copy">
              {/*
                Three short beats, no brand lockup: the logo sits in the navbar
                two inches above. Two outcomes first, then the category noun
                people search ("WhatsApp app for Shopify") under the
                highlighter. The home page owns that cluster; it must not lead
                on "Shopify WhatsApp automation", which the blog pillar owns.
              */}
              <h1 className="home-hero__title home-hero__title--job">
                <span className="home-hero__title-text home-hero__title-text--job">
                  Recover carts. Confirm COD orders.{' '}
                </span>
                <span className="home-hero__title-highlight">
                  <BrandWord platform="whatsapp">The WhatsApp app </BrandWord>
                  <BrandWord platform="shopify">for Shopify India.</BrandWord>
                </span>
              </h1>
              <p className="home-hero__sub">
                TopEdge AI is all-in-one D2C software for Shopify stores, built as one suite.
                Flat INR plans start at ₹1,999/mo with a 14-day free trial.
              </p>
              <div className="home-hero__actions">
                <PrimaryButton to="/signup" trackId="home.hero.start_trial">
                  Start free trial
                </PrimaryButton>
                <a
                  className="home-hero__shopify-btn"
                  data-cta-id="home.hero.shopify_app"
                  href={SHOPIFY_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Install on <BrandWord platform="shopify" small>Shopify</BrandWord>
                </a>
              </div>

              <div className="home-hero__trust">
                {/* Above the logos, not below: the scores are the claim a
                    stranger can check, and the logo strip is the evidence for
                    it. Reading order follows that. */}
                <ProofBadges compact className="home-hero__ratings" />
                <HomeTrust onStage />
              </div>
            </div>

            <div className="home-hero__shot home-hero__shot--film">
              <HomeHeroVideo />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
