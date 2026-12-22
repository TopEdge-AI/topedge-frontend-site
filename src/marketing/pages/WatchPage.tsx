import BrandText from '../components/BrandText';
import { Link } from 'react-router-dom';
import MarketingSEO from '../components/MarketingSEO';
import MarketingPage from '../components/MarketingPage';
import MarketingCtaBand from '../components/MarketingCtaBand';
import {
  PAGE_SEO,
  breadcrumbJsonLd,
  organizationJsonLd,
  videoObjectJsonLd,
  webPageJsonLd,
} from '../data/pageSeo';
import { FEATURE_FILMS } from '../data/featureFilms';
import { mediaUrl } from '../lib/media';
import DitherCanvas from '../components/effects/DitherCanvas';
import '../styles/watch.css';

/**
 * The watch page for the launch film (8 Dec 2026).
 *
 * Search Console lists our feature clips as "Video isn't on a watch page":
 * Google indexes a video only where watching it is the main reason the page
 * exists, and a product page with a clip is not that. This page is: one film,
 * with controls, above everything else. Keep it that way, and keep this the
 * only page that emits a VideoObject for the film (check-video-markup.mjs).
 *
 * The scene copy describes the frames of topedge-launch-v6. If the film is
 * recut, update featureFilms.json ("launch") and the scenes together.
 */
const seo = PAGE_SEO.watch;
const film = FEATURE_FILMS.launch;

type SceneLink = { label: string; href: string };
const SCENES: { title: string; body: string; links: SceneLink[] }[] = [
  {
    title: 'She leaves, and the store does not know who she was',
    body: 'A shopper adds a ₹2,419 linen shirt to her cart at a demo store called Urban Thread. Her phone rings and she goes. All the store has left is “Visitor 482, name unknown”.',
    links: [],
  },
  {
    title: 'The film rewinds, and she leaves her number',
    body: 'This time the store offers her 10% off. She takes it and gives her WhatsApp number, so she is now a contact the store is allowed to message.',
    links: [
      { label: 'Opt-in tools', href: '/features/opt-in-tools' },
      { label: 'Docs: Audience CRM', href: '/docs/reference/audience-crm' },
    ],
  },
  {
    title: 'The cart comes back on WhatsApp',
    body: 'A message tells Priya her cart is saved, with a button back to the store. She asks “COD milega?” (is cash on delivery available?), gets an answer and places the order.',
    links: [
      { label: 'Journeys', href: '/features/journeys' },
      { label: 'AI Brain', href: '/features/ai-brain' },
      { label: 'Docs: AI Brain', href: '/docs/reference/ai-brain' },
    ],
  },
  {
    title: 'She confirms, and pays before dispatch',
    body: 'The confirmation offers ₹80 off for paying now, or she can keep cash on delivery. She pays, so order #1042 leaves the warehouse prepaid. A tracking message follows when it ships.',
    links: [
      { label: 'COD confirmation', href: '/features/cod-confirmation' },
      { label: 'Docs: order status updates', href: '/docs/guides/order-status-updates' },
      { label: 'Docs: Orders', href: '/docs/reference/orders' },
    ],
  },
  {
    title: 'She buys again',
    body: 'Five days after the shirt arrives, a message suggests ₹1,899 linen trousers and she orders them. Then the store picks everyone who has bought once, picks a message and sends it to the whole group.',
    links: [
      { label: 'Campaigns', href: '/features/campaigns' },
      { label: 'Docs: segment your customers', href: '/docs/guides/segment-your-customers' },
    ],
  },
  {
    title: 'The store sees what it keeps',
    body: 'The last screen takes product cost, shipping, fees, returns and ads away from sales, and shows the profit that is left. The figures are examples from the film, not a customer’s results.',
    links: [
      { label: 'Profit and costs', href: '/features/profit-loss' },
      { label: 'Docs: Analytics', href: '/docs/reference/analytics' },
    ],
  },
];

export default function WatchPage() {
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
          webPageJsonLd({ name: film.name, description: seo.description, path: seo.path }),
          videoObjectJsonLd({ ...film, src: mediaUrl(film.src) }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Demo video', path: seo.path },
          ]),
        ]}
      />
      <MarketingPage className="mkt-watch fx">
        <div className="fx-shell">
          <header className="mkt-watch__hero">
            <nav aria-label="Breadcrumb">
              <ol className="fx-crumbs">
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li aria-current="page">Demo video</li>
              </ol>
            </nav>
            <h1 className="mkt-watch__title">
              <BrandText>TopEdge AI demo: from a lost cart to a</BrandText> <span className="mkt-hl">repeat order</span>
            </h1>
            <p className="mkt-watch__meta">1 min 39 s, with sound. Published 7 December 2026.</p>
          </header>

          <div className="mkt-watch__stage fx-row">
            <DitherCanvas tone="violet" interactive />
            <video
              className="mkt-watch__player"
              src={mediaUrl(film.src)}
              poster={film.poster}
              width={1920}
              height={1080}
              controls
              playsInline
              preload="metadata"
              aria-label={film.name}
            />
          </div>

          <section className="fx-sec" aria-labelledby="watch-scenes">
            <div className="fx-head">
              <h2 id="watch-scenes" className="fx-head__title">
                What happens in the <span className="mkt-hl">film</span>
              </h2>
              <p className="fx-head__sub">
                One shopper, six moments, and the part of TopEdge AI behind each.
              </p>
            </div>
            <ol className="mkt-watch__scenes fx-cells fx-cells--bleed">
              {SCENES.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  {s.links.length ? (
                    <p className="mkt-watch__links">
                      {s.links.map((l) => (
                        <Link key={l.href} to={l.href}>
                          {l.label}
                        </Link>
                      ))}
                    </p>
                  ) : null}
                </li>
              ))}
            </ol>
          </section>

          <section className="fx-sec fx-sec--tint" aria-labelledby="watch-next">
            <div className="fx-head">
              <h2 id="watch-next" className="fx-head__title">
                Set this up on <span className="mkt-hl">your store</span>
              </h2>
              <p className="fx-head__sub">
                TopEdge AI is all-in-one D2C software for Shopify stores, built as one suite. You
                connect your store and your own WhatsApp number, get{' '}
                <Link to="/docs/platform/message-templates">message templates</Link> approved by
                Meta, then work through the{' '}
                <Link to="/docs/go-live-checklist">go-live checklist</Link>. Plans and what each one
                includes are on the <Link to="/pricing">pricing page</Link>.
              </p>
            </div>
          </section>
          <MarketingCtaBand title="Try it on your own Shopify store" />
        </div>
      </MarketingPage>
    </>
  );
}
