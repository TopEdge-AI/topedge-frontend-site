import BrandText from '../components/BrandText';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import MarketingSEO from '../components/MarketingSEO';
import {
  PAGE_SEO,
  organizationJsonLd,
  breadcrumbJsonLd,
  webPageJsonLd,
} from '../data/pageSeo';
import MarketingPage from '../components/MarketingPage';
import MarketingCtaBand from '../components/MarketingCtaBand';
import HomeTrust from '../components/home/HomeTrust';
import ProofWall from '../components/ProofWall';
import ProofBadges from '../components/ProofBadges';
import { PrimaryButton, GhostButton } from '../components/ui';
import DitherCanvas from '../components/effects/DitherCanvas';
import ReviewStrip from '../components/ReviewStrip';
import LoopFilm from '../components/home/LoopFilm';
import { HOME_FILMS } from '../data/homeFeatureMedia';
import { CUSTOMER_STORIES, TRUSTPILOT, PRODUCT_HUNT } from '../data/socialProof';
import '../styles/framed-page.css';
import '../styles/customers.css';

/**
 * The credentials strip under the hero.
 *
 * Every item is something a reader can go and verify in one click, which is
 * the only kind of trust mark worth printing. No "10,000+ businesses", no
 * invented uptime figure: two review platforms with their own scores, and the
 * three programmes whose badges we are actually entitled to show.
 */
const CREDENTIALS = [
  {
    img: '/badges/meta-business-partner.webp',
    alt: 'Meta Business Partner',
    label: 'Meta Business Partner',
    detail: 'WhatsApp Cloud API, direct from Meta',
  },
  {
    img: '/badges/shopify-app-store.webp',
    alt: 'Available on the Shopify App Store',
    label: 'On the Shopify App Store',
    detail: 'One-click OAuth, reviewed by Shopify',
  },
  {
    img: '/badges/whatsapp-cloud-api.webp',
    alt: 'WhatsApp Business Platform',
    label: 'WhatsApp Business Platform',
    detail: 'Official templates, no unofficial bridges',
  },
] as const;

/**
 * What every rollout is, stated as the work rather than as a result.
 *
 * Each step links to the page that documents it, so the section doubles as
 * internal linking into the feature hub instead of being a decorative
 * three-up that goes nowhere.
 */
const ROLLOUT = [
  {
    step: 'Connect',
    title: 'Shopify and WhatsApp Cloud API, in one session',
    detail:
      'OAuth into Shopify, add your Meta WhatsApp credentials, and carts, orders and COD status start syncing. No developer, no middleware.',
    to: '/shopify-whatsapp-integration',
    linkLabel: 'How the integration works',
  },
  {
    step: 'Approve',
    title: 'Meta templates, cleared before anything sends',
    detail:
      'Templates go to Meta for review and nothing reaches a buyer until they come back APPROVED. Many templates clear in minutes and most within a day. Meta guarantees no time.',
    to: '/features/journeys',
    linkLabel: 'See the journey builder',
  },
  {
    step: 'Recover',
    title: 'Carts, COD confirms and replies in one inbox',
    detail:
      'Abandoned cart journeys run on their own, COD orders get confirmed before dispatch, and every reply lands in a shared inbox with the order beside it.',
    to: '/features/cod-confirmation',
    linkLabel: 'See COD confirmation',
  },
] as const;

/** The product film beside each story: the part of TopEdge AI that customer talks about. */
const STORY_FILM = {
  delitech: { film: HOME_FILMS.cod, title: 'COD confirmation in TopEdge AI', tone: 'sand' },
  'apex-light': { film: HOME_FILMS.identity, title: 'Order history beside the chat in TopEdge AI', tone: 'sky' },
} as const;

function CaseStudy({ story }: { story: (typeof CUSTOMER_STORIES)[number] }) {
  const visual = STORY_FILM[story.slug as keyof typeof STORY_FILM];
  return (
    <article className="mkt-story fx-row" aria-labelledby={`case-${story.slug}`}>
      <div className="mkt-story__copy">
        <header className="mkt-story__brand">
          <img
            src={story.logoColor ?? story.logo}
            alt={story.name}
            width={56}
            height={56}
            loading="lazy"
            decoding="async"
          />
          <span>
            <b>{story.name}</b>
            <span>{story.category}</span>
          </span>
        </header>

        <h3 className="mkt-story__headline" id={`case-${story.slug}`}>
          {story.headline}
        </h3>

        <blockquote className="mkt-story__quote">
          <p>{story.quote}</p>
        </blockquote>
        <p className="mkt-story__by">
          <b>{story.person}</b>
          <span>{story.role}</span>
        </p>

        <ul className="mkt-story__facts">
          {story.facts.map((f) => (
            <li key={f}>
              <Check aria-hidden /> {f}
            </li>
          ))}
        </ul>

        {story.href ? (
          <a className="fr-link" href={story.href} target="_blank" rel="noopener noreferrer">
            Visit {story.name}
            <ArrowUpRight aria-hidden />
          </a>
        ) : null}
      </div>
      {visual ? (
        <div className="fr-stage">
          <DitherCanvas tone={visual.tone} />
          <div className="fr-card mkt-story__film">
            <LoopFilm film={visual.film} title={visual.title} />
          </div>
        </div>
      ) : null}
    </article>
  );
}

export default function CustomersPage() {
  return (
    <>
      <MarketingSEO
        title={PAGE_SEO.customers.title}
        description={PAGE_SEO.customers.description}
        keywords={PAGE_SEO.customers.keywords}
        path={PAGE_SEO.customers.path}
        noSuffix
        jsonLd={[
          organizationJsonLd(),
          webPageJsonLd({
            name: 'Customer stories',
            description: PAGE_SEO.customers.description,
            path: PAGE_SEO.customers.path,
          }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Customers', path: '/customers' },
          ]),
        ]}
      />
      <MarketingPage className="mkt-customers fx fr">
        <header className="fr-top">
          <div className="fr-top__wash" aria-hidden>
            <DitherCanvas tone="violet" shape="rise" interactive />
          </div>
          <div className="mkt-customers__hero">
            <nav aria-label="Breadcrumb">
              <ol className="fx-crumbs">
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li aria-current="page">Customers</li>
              </ol>
            </nav>

            <h1 className="mkt-customers__title">
              <BrandText>How Indian Shopify brands recover carts and confirm COD on</BrandText>{' '}
              <span className="mkt-hl">
                <BrandText>WhatsApp</BrandText>
              </span>
            </h1>

            <div className="mkt-customers__actions">
              <PrimaryButton to="/signup">Start free</PrimaryButton>
              <GhostButton to="/pricing">See pricing</GhostButton>
            </div>

            <ProofBadges compact />

            <p className="mkt-customers__rating">
              Rated {TRUSTPILOT.score} out of 5 from {TRUSTPILOT.reviews} Trustpilot reviews, and{' '}
              {PRODUCT_HUNT.rating} out of 5 from {PRODUCT_HUNT.reviews} on Product Hunt.
            </p>
          </div>
          <ReviewStrip />
        </header>

        <div className="fx-shell">
          <div className="fr-trust fx-row">
            <HomeTrust />
          </div>

          <section className="mkt-customers__creds fx-row" aria-label="Platform credentials">
            <ul className="mkt-creds fx-cells">
              {CREDENTIALS.map((c) => (
                <li className="mkt-creds__item" key={c.label}>
                  <img
                    className="mkt-creds__badge"
                    src={c.img}
                    alt={c.alt}
                    height={34}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="mkt-creds__text">
                    <b>{c.label}</b>
                    <span>{c.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mkt-customers__cases" aria-labelledby="customers-cases-head">
            <header className="mkt-customers__cases-head fx-head fx-row">
              <h2 className="fx-head__title" id="customers-cases-head">
                Shopify stores already <span className="mkt-hl">running this</span>
              </h2>
              <p className="fx-head__sub">
                Two D2C catalogs, the same stack: abandoned cart recovery, COD confirmation before
                dispatch, and one shared inbox carrying Shopify order context.
              </p>
            </header>

            {CUSTOMER_STORIES.map((story) => (
              <CaseStudy key={story.slug} story={story} />
            ))}
          </section>

          <section className="mkt-customers__rollout fx-sec" aria-labelledby="customers-rollout-head">
            <header className="fx-head">
              <h2 className="fx-head__title" id="customers-rollout-head">
                What a rollout <span className="mkt-hl">actually looks like</span>
              </h2>
              <p className="fx-head__sub">
                The same three steps for every brand on this page, whether the catalog is lighting or
                smart home hardware.
              </p>
            </header>

            <ol className="fx-cells fx-cells--bleed">
              {ROLLOUT.map((r, i) => (
                <li className="mkt-rollout__step fx-step" key={r.step}>
                  <p className="fx-step__num">
                    <span aria-hidden>{String(i + 1).padStart(2, '0')}</span> {r.step}
                  </p>
                  <h3 className="fx-step__title">{r.title}</h3>
                  <p className="fx-step__copy">{r.detail}</p>
                  <Link className="fr-link" to={r.to}>
                    {r.linkLabel} <ArrowRight aria-hidden />
                  </Link>
                </li>
              ))}
            </ol>
          </section>

          <div className="fx-sec">
            <ProofWall
              title="More orders from WhatsApp."
              highlight="Fewer carts left behind."
              sub="Hover any face or logo to read the published review or the brand behind it."
            />
          </div>

          <MarketingCtaBand
            title="Run the same cart recovery on your store"
            subtitle="Connect Shopify and WhatsApp, approve your templates, publish the first journey. Start free."
            primaryLabel="Start free"
            secondaryLabel="See pricing"
            secondaryTo="/pricing"
          />
        </div>
      </MarketingPage>
    </>
  );
}
