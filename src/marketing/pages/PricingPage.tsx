import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import '../styles/framed-page.css';
import '../styles/pricing.css';
import MarketingSEO from '../components/MarketingSEO';
import {
  PAGE_SEO,
  organizationJsonLd,
  softwareApplicationJsonLd,
  breadcrumbJsonLd,
  webPageJsonLd,
} from '../data/pageSeo';
import { pricingModifiedIso } from '../data/contentDates';
import MarketingPage from '../components/MarketingPage';
import DitherCanvas from '../components/effects/DitherCanvas';
import MetaBill from '../components/pricing/MetaBill';
import PlanGrid from '../components/pricing/PlanGrid';
import FeatureMatrix from '../components/pricing/FeatureMatrix';
import IncludedFeatures from '../components/pricing/IncludedFeatures';
import PricingFaq, { PRICING_FAQS } from '../components/pricing/PricingFaq';
import PricingSectionHead from '../components/pricing/PricingSectionHead';
import PricingSalesCta from '../components/pricing/PricingSalesCta';
import ProofWall from '../components/ProofWall';
import ProofBadges from '../components/ProofBadges';
import HomeTrust from '../components/home/HomeTrust';
import {
  BillingCatalog,
  BillingCycle,
  FALLBACK_CATALOG,
  GST_FOOTNOTE,
  fetchBillingCatalog,
} from '../lib/billingCatalog';

export default function PricingPage() {
  const [catalog, setCatalog] = useState<BillingCatalog>(FALLBACK_CATALOG);
  const [cycle, setCycle] = useState<BillingCycle>('yearly');
  // Only ever true after a real client-side fetch came back without live data.
  // Starts false so the note can never reach prerendered / server HTML, where
  // `catalog` is still the un-fetched FALLBACK_CATALOG seed.
  const [catalogFetchFailed, setCatalogFetchFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    const isPrerender = Boolean(
      (window as Window & { __TOPEDGE_PRERENDER__?: boolean }).__TOPEDGE_PRERENDER__,
    );
    fetchBillingCatalog()
      .then((live) => {
        if (!alive) return;
        setCatalog(live);
        setCycle(live.defaultCycle || 'yearly');
      // fetchBillingCatalog swallows errors and hands back FALLBACK_CATALOG, so a
      // resolved catalog still marked 'fallback' *is* the failure signal. Never
      // surface it during prerender: that HTML is what crawlers read.
        setCatalogFetchFailed(!isPrerender && live.source === 'fallback');
      })
      // fetchBillingCatalog already swallows its own errors, so this only guards
      // against an unexpected throw in the setState path above.
      .catch(() => {
        if (!alive) return;
        setCatalogFetchFailed(!isPrerender);
      });
    return () => {
      alive = false;
    };
  }, []);

  const seo = PAGE_SEO.pricing;
  const faqSchema = PRICING_FAQS.map((f) => ({ question: f.q, answer: f.a }));
  const modifiedIso = pricingModifiedIso();

  return (
    <>
      <MarketingSEO
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        path={seo.path}
        noSuffix
        faqSchema={faqSchema}
        jsonLd={[
          organizationJsonLd(),
          softwareApplicationJsonLd(),
          webPageJsonLd({
            name: 'Pricing',
            description: seo.description,
            path: seo.path,
            dateModified: modifiedIso,
          }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Pricing', path: '/pricing' },
          ]),
        ]}
      />
      <MarketingPage className="mkt-pricing fx fr">
        {/* Headline, then the whole price block on one living backdrop. */}
        <div className="fr-top">
          <div className="fr-top__wash" aria-hidden>
            <DitherCanvas tone="violet" shape="rise" interactive />
          </div>
          <header className="mkt-pricing__hero">
            <PricingSectionHead
              as="h1"
              title="TopEdge AI pricing, by the orders you ship,"
              highlight="with 0% Meta markup."
              sub={
                <>
                  Three plans built around how many orders you actually process:{' '}
                  <span className="mkt-psec__keep">100 to 1,500 a month.</span>
                </>
              }
            />
            <ProofBadges compact />
          </header>

          <section className="mkt-pricing__plans" aria-label="Plans" data-section="pricing-plans">
            <PlanGrid
              plans={catalog.plans}
              cycle={cycle}
              onCycle={setCycle}
              footnote={
                <>
                  <p>{GST_FOOTNOTE}</p>
                  <p>
                    Not sure yet?{' '}
                    <Link to="/whatsapp-app-for-shopify">See what the app does before you pick a plan</Link>, with the
                    four ways a Shopify store can run WhatsApp side by side.
                  </p>
                  {catalogFetchFailed ? (
                    <p>Live pricing is unavailable right now · showing our last published prices</p>
                  ) : null}
                </>
              }
            />
          </section>
        </div>

        <div className="fx-shell">
          <div className="fr-trust fx-row">
            <HomeTrust />
          </div>

          <IncludedFeatures />

          <div className="fx-sec">
            <ProofWall
              title="What merchants say."
              highlight="Reviews from Shopify brands, as written."
              sub="Hover any face or logo to read the published Trustpilot or Product Hunt review behind it."
            />
          </div>

          <FeatureMatrix plans={catalog.plans} cycle={cycle} />

          {/* The full rate card lives on /pricing/meta-rates. Three figures, a
              bill you can drag, and a link stay here. */}
          <section className="mkt-pricing__meta fx-sec fx-sec--flush" aria-labelledby="meta-fees" data-section="pricing-meta-fees">
            <div className="mkt-pricing__meta-copy">
              <PricingSectionHead
                id="meta-fees"
                align="left"
                title="Meta bills you directly."
                highlight="We add ₹0."
                sub="Your WhatsApp messages are charged by Meta to your own Business Account at its published India rates. We never sit in the middle of that line."
              />
              <ul className="mkt-pricing__meta-figures">
                <li>
                  <b>₹0.8631</b>
                  <span>Marketing, per delivered message</span>
                </li>
                <li>
                  <b>₹0.1150</b>
                  <span>Utility, authentication and service</span>
                </li>
                <li className="is-accent">
                  <b>₹0</b>
                  <span>Our markup on either</span>
                </li>
              </ul>
              <Link className="fr-link" to="/pricing/meta-rates">
                See the full rate card, markup comparison and cost calculator <ArrowRight aria-hidden />
              </Link>
            </div>
            <div className="fr-stage">
              <DitherCanvas tone="emerald" />
              <MetaBill />
            </div>
          </section>

          <section className="mkt-pricing__faq fx-sec" data-section="pricing-faq">
            <PricingSectionHead
              title="Common"
              highlight="questions"
              sub="Billing, trial, and checkout, answered in one place."
            />
            <PricingFaq />
            <p className="mkt-pricing__partner-link">
              <Link className="fr-link" to="/partners">
                Run an agency? See the partner program <ArrowRight aria-hidden />
              </Link>
            </p>
          </section>

          <PricingSalesCta />
        </div>
      </MarketingPage>
    </>
  );
}
