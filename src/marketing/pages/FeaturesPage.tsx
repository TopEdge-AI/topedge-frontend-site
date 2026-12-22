import type { ReactNode } from 'react';
import BrandWord from '../components/BrandWord';
import MarketingSEO from '../components/MarketingSEO';
import {
  PAGE_SEO,
  organizationJsonLd,
  breadcrumbJsonLd,
  webPageJsonLd,
} from '../data/pageSeo';
import MarketingPage from '../components/MarketingPage';
import MarketingCtaBand from '../components/MarketingCtaBand';
import ProductDemoVideo from '../components/home/ProductDemoVideo';
import { MARKETING_FEATURES, type MarketingFeature } from '../data/features';
import LoopFilm from '../components/home/LoopFilm';
import DitherCanvas from '../components/effects/DitherCanvas';
/*
 * No videoObjectJsonLd here, deliberately: this is the feature index, and its
 * film belongs to the feature page that claims it (see data/featureFilms.ts).
 */
import { HOME_FILMS, PAGE_FILMS, type DemoVideo } from '../data/homeFeatureMedia';
import { Link } from 'react-router-dom';
import HomeTrust from '../components/home/HomeTrust';
import { PrimaryButton, GhostButton } from '../components/ui';
import {
  ArrowRight,
  BadgeCheck,
  BrainCircuit,
  GitBranch,
  IndianRupee,
  Megaphone,
  MousePointerClick,
  RefreshCw,
  ScanSearch,
  ShieldCheck,
  Split,
  UserPlus,
  Users,
  Workflow,
} from 'lucide-react';
import '../styles/product-feature.css';
import '../styles/features-hub.css';

const ICON_PROPS = { size: 16, strokeWidth: 1.9, 'aria-hidden': true } as const;

const CARD_META: Record<string, { label: string; icon: ReactNode }> = {
  journeys: { label: 'Journeys', icon: <Workflow {...ICON_PROPS} /> },
  campaigns: { label: 'Campaigns', icon: <Megaphone {...ICON_PROPS} /> },
  'flow-builder': { label: 'Flow Builder', icon: <GitBranch {...ICON_PROPS} /> },
  'opt-in-tools': { label: 'Opt-in tools', icon: <UserPlus {...ICON_PROPS} /> },
  'chat-rules': { label: 'Chat rules', icon: <Split {...ICON_PROPS} /> },
  'ai-brain': { label: 'AI Brain', icon: <BrainCircuit {...ICON_PROPS} /> },
  'intent-detection': { label: 'Intent detection', icon: <ScanSearch {...ICON_PROPS} /> },
  warranty: { label: 'Warranty', icon: <ShieldCheck {...ICON_PROPS} /> },
  'meta-manager': { label: 'Meta Manager', icon: <BadgeCheck {...ICON_PROPS} /> },
  'audience-crm': { label: 'Audience CRM', icon: <Users {...ICON_PROPS} /> },
  analytics: { label: 'Tracking Pixel', icon: <MousePointerClick {...ICON_PROPS} /> },
  'profit-loss': { label: 'Profit and costs', icon: <IndianRupee {...ICON_PROPS} /> },
  'cod-confirmation': { label: 'COD confirmation', icon: <ShieldCheck {...ICON_PROPS} /> },
  'cod-to-prepaid': { label: 'COD to prepaid', icon: <IndianRupee {...ICON_PROPS} /> },
  'order-updates': { label: 'Order updates', icon: <RefreshCw {...ICON_PROPS} /> },
};

/*
 * Four plain jobs, in the order a store meets them. The product is one
 * WhatsApp app for Shopify, so the hub is organised by what it gets done,
 * not by the name of each dashboard tab.
 */
type HubCard = { key: string; href: string; label?: string; title: string; body: string };

/** Pages that are not in MARKETING_FEATURES but belong to a job. */
const EXTRA_CARDS: Record<string, HubCard> = {
  'cod-confirmation': {
    key: 'cod-confirmation',
    href: '/features/cod-confirmation',
    label: 'COD confirmation',
    title: 'Confirm every COD order before it ships',
    body: 'A ₹0.115 WhatsApp utility message asks the buyer to confirm, so you ship only confirmed orders. On every plan.',
  },
  'cod-to-prepaid': {
    key: 'cod-to-prepaid',
    href: '/whatsapp-journey-examples/cod-to-prepaid',
    label: 'COD to prepaid',
    title: 'Move COD orders to prepaid',
    body: 'After the order is confirmed, a second message offers UPI or card before dispatch. On Growth and Scale.',
  },
  'order-updates': {
    key: 'order-updates',
    href: '/whatsapp-journey-examples/order-status-updates',
    label: 'Order updates',
    title: 'Order updates that stop the questions',
    body: 'Confirmed, shipped with tracking, delivered and cancelled, each a utility template at ₹0.115.',
  },
};

/** The film on each card. The two journey examples have none and stay as text. */
const CARD_FILMS: Record<string, DemoVideo> = {
  journeys: PAGE_FILMS.journeys,
  campaigns: HOME_FILMS.campaigns,
  'opt-in-tools': HOME_FILMS.optin,
  'audience-crm': HOME_FILMS.identity,
  'meta-manager': PAGE_FILMS.meta,
  'cod-confirmation': HOME_FILMS.cod,
  'ai-brain': PAGE_FILMS.brain,
  'flow-builder': HOME_FILMS.flow,
  'intent-detection': HOME_FILMS.intent,
  'chat-rules': PAGE_FILMS.rules,
  warranty: PAGE_FILMS.warranty,
  'profit-loss': HOME_FILMS.profit,
  analytics: HOME_FILMS.pixel,
};

/** Cards here are wide on phones too, so they keep the 16:9 cut. */
const wideOnPhones = (film: DemoVideo): DemoVideo => ({ ...film, mobileSrc: film.src, mobilePoster: film.poster });

const GROUPS = [
  {
    id: 'sell',
    lead: 'Recover',
    accent: 'revenue',
    sub: 'Win back abandoned carts and sell to a consented WhatsApp list.',
    slugs: ['journeys', 'campaigns', 'opt-in-tools', 'audience-crm', 'meta-manager'],
  },
  {
    id: 'cod',
    lead: 'Protect',
    accent: 'COD orders',
    sub: 'Confirm before dispatch, move buyers to prepaid, keep them updated.',
    slugs: ['cod-confirmation', 'cod-to-prepaid', 'order-updates'],
  },
  {
    id: 'support',
    lead: 'Support',
    accent: 'customers',
    sub: 'AI replies, flows and routing that already know the order.',
    slugs: ['ai-brain', 'flow-builder', 'intent-detection', 'chat-rules', 'warranty'],
  },
  {
    id: 'measure',
    lead: 'Know your',
    accent: 'profit',
    sub: 'Net profit after COD, RTO and ads, plus who is browsing right now.',
    slugs: ['profit-loss', 'analytics'],
  },
] as const;

const PRINCIPLES = [
  {
    title: 'Shopify is source of truth',
    body: 'Connect once. Catalog, carts and orders sync from your store.',
  },
  {
    title: 'You approve Meta templates',
    body: 'Nothing sends until Meta approves the template. Meta rates pass through at 0% markup.',
  },
  {
    title: 'Operators stay in control',
    body: 'An agent taking over a chat pauses the AI. Journeys and flows need no developer.',
  },
];

function cardFor(slug: string, bySlug: Map<string, MarketingFeature>): HubCard | null {
  const extra = EXTRA_CARDS[slug];
  if (extra) return extra;
  const feature = bySlug.get(slug);
  if (!feature) return null;
  return { key: slug, href: `/features/${slug}`, title: feature.title, body: feature.body };
}

/** One module, one cell. The whole cell is the link. */
function FeatureCard({ card }: { card: HubCard }) {
  const meta = CARD_META[card.key];
  const film = CARD_FILMS[card.key];
  return (
    <Link to={card.href} className={`mkt-fx-card${film ? '' : ' mkt-fx-card--text'}`}>
      {film ? <LoopFilm film={wideOnPhones(film)} title={card.title} /> : null}
      <div className="mkt-fx-card__body">
        <span className="mkt-fx-card__label">
          {meta?.icon}
          {card.label ?? meta?.label ?? card.key}
        </span>
        <h3 className="mkt-pf__h3">{card.title}</h3>
        <p className="mkt-pf__copy">{card.body}</p>
      </div>
      <ArrowRight className="mkt-fx-card__arrow" aria-hidden />
    </Link>
  );
}

export default function FeaturesPage() {
  const seo = PAGE_SEO.features;
  const bySlug = new Map(MARKETING_FEATURES.map((f) => [f.slug, f]));
  return (
    <>
      <MarketingSEO
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        path={seo.path}
        noSuffix
        jsonLd={[
          organizationJsonLd(),
          webPageJsonLd({ name: 'Features', description: seo.description, path: seo.path }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Features', path: '/features' },
          ]),
          // Hero demo is the page's lead visual, so it is main content.
        ]}
      />
      <MarketingPage className="mkt-pf mkt-fx fx">
        <header className="mkt-pf__hero mkt-fx__hero">
          <div className="mkt-pf__wash" aria-hidden>
            <DitherCanvas tone="violet" shape="rise" interactive />
          </div>
          <div className="mkt-pf__hero-copy">
            <nav aria-label="Breadcrumb">
              <ol className="fx-crumbs">
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li aria-current="page">Features</li>
              </ol>
            </nav>
            <h1 className="mkt-pf__title">
              TopEdge AI features for <span className="mkt-pf__brand"><BrandWord platform="shopify">Shopify</BrandWord></span> brands on{' '}
              <span className="mkt-pf__brand"><BrandWord platform="whatsapp">WhatsApp</BrandWord></span>,{' '}
              <span>by job</span>
            </h1>
            <p className="mkt-pf__sub">
              TopEdge AI is all-in-one D2C software for Shopify stores, built as one suite. Every module below works on the same customer data, and every
              plan starts with a 14-day free trial, from ₹1,999/mo.
            </p>
            <div className="mkt-pf__actions">
              <PrimaryButton to="/signup">Start free</PrimaryButton>
              <GhostButton to="/pricing">See pricing</GhostButton>
            </div>
          </div>
          <nav className="mkt-fx__jobs" aria-label="Jobs">
            {GROUPS.map((g) => (
              <a key={g.id} href={`#mkt-fx-${g.id}`}>
                <span className="mkt-fx__job-icons" aria-hidden>
                  {g.slugs.slice(0, 3).map((slug) => (
                    <span key={slug}>{CARD_META[slug]?.icon}</span>
                  ))}
                </span>
                {g.lead} {g.accent}
              </a>
            ))}
          </nav>
        </header>
        <div className="mkt-pf__trusted">
          <HomeTrust />
        </div>

        {GROUPS.map((g, i) => (
          <section
            key={g.id}
            id={`mkt-fx-${g.id}`}
            className={`mkt-pf__section${i % 2 === 0 ? ' mkt-pf__section--soft' : ''}`}
            aria-labelledby={`mkt-fx-${g.id}-title`}
            data-section={`features-${g.id}`}
          >
            <div className="mkt-pf__frame">
              <div className="mkt-pf__head">
                <h2 id={`mkt-fx-${g.id}-title`} className="mkt-pf__h2">
                  {g.lead} <span>{g.accent}</span>
                </h2>
                <p className="mkt-pf__head-sub">{g.sub}</p>
              </div>
              <div className={`mkt-pf__cells mkt-pf__cells--2 mkt-fx__grid${g.slugs.length % 2 ? ' has-lead' : ''}`}>
                {g.slugs.map((slug) => {
                  const card = cardFor(slug, bySlug);
                  return card ? <FeatureCard key={slug} card={card} /> : null;
                })}
              </div>
            </div>
          </section>
        ))}

        <section className="mkt-pf__section mkt-pf__section--ink" aria-labelledby="mkt-fx-demo" data-section="features-demo">
          <div className="mkt-pf__frame">
            <div className="mkt-pf__head">
              <h2 id="mkt-fx-demo" className="mkt-pf__h2">
                See TopEdge AI in <span>motion</span>
              </h2>
              <p className="mkt-pf__head-sub">
                A 16-second film of one abandoned cart coming back on WhatsApp.
              </p>
            </div>
            <div className="mkt-fx__demo">
              <ProductDemoVideo
                src={HOME_FILMS.cart.src}
                poster={HOME_FILMS.cart.poster}
                label="Abandoned cart recovery on WhatsApp in TopEdge AI"
              />
            </div>
          </div>
        </section>

        <section className="mkt-pf__section" aria-labelledby="mkt-fx-principles" data-section="features-principles">
          <div className="mkt-pf__frame">
            <div className="mkt-pf__head">
              <h2 id="mkt-fx-principles" className="mkt-pf__h2">
                Built for how <span>operators</span> work
              </h2>
            </div>
            <div className="mkt-pf__cells mkt-pf__cells--3">
              {PRINCIPLES.map((p) => (
                <div key={p.title} className="mkt-fx__principle">
                  <h3 className="mkt-pf__h3">{p.title}</h3>
                  <p className="mkt-pf__copy">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mkt-pf__section mkt-pf__section--soft" aria-labelledby="mkt-fx-suite" data-section="features-suite">
          <div className="mkt-pf__frame mkt-pf__head mkt-fx__suite">
            <h2 id="mkt-fx-suite" className="mkt-pf__h2">
              Comparing this against <span>the free options</span>
            </h2>
            <p className="mkt-pf__head-sub">
              Meta publishes a free WhatsApp app and Shopify Messaging is already in your admin. Both send. Neither
              confirms a COD order before dispatch.{' '}
              <Link to="/whatsapp-app-for-shopify">See the full WhatsApp suite for Shopify</Link>, where all four
              options sit in one table with the prices we read off each vendor's own page.
            </p>
          </div>
        </section>

        <div className="mkt-pf__section">
          <div className="mkt-pf__frame">
            <MarketingCtaBand
              title="See it live on your store"
              subtitle="Start free. About 30 minutes of setup. Meta verification and template review are the wait."
              primaryLabel="Start free"
              secondaryLabel="See pricing"
              secondaryTo="/pricing"
            />
          </div>
        </div>
      </MarketingPage>
    </>
  );
}
