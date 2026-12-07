import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck, FileSearch, Receipt } from 'lucide-react';
import MarketingSEO from '../components/MarketingSEO';
import { PAGE_SEO, organizationJsonLd, breadcrumbJsonLd, webPageJsonLd } from '../data/pageSeo';
import MarketingPage from '../components/MarketingPage';
import MarketingCtaBand from '../components/MarketingCtaBand';
import { allCompareCompetitors } from '../data/compareCompetitors';
import ProofBadges from '../components/ProofBadges';
import ReviewPlatforms from '../components/ReviewPlatforms';
import { COMPARE_REFRESH } from '../data/compareRefresh';
import { formatUpdatedLabel } from '../data/contentDates';
import '../styles/compare.css';

const FEATURED = [
  {
    href: '/compare/topedge-vs-wati-vs-interakt-vs-aisensy',
    title: 'WATI vs Interakt vs AiSensy vs TopEdge AI',
    body: 'The four names on most Indian shortlists on one board: markup, AI cost, which plan unlocks COD to prepaid, flow caps.',
    logos: [
      { src: '/logo.png', alt: 'TopEdge AI' },
      { src: '/marketing/compare/compare-logo-wati.png', alt: 'WATI' },
      { src: '/marketing/compare/compare-logo-interakt.png', alt: 'Interakt' },
      { src: '/marketing/compare/compare-logo-aisensy.png', alt: 'AiSensy' },
    ],
    badge: '4-way board',
    tone: 'violet',
  },
  {
    href: '/compare/topedge-vs-wati-vs-aisensy',
    title: 'TopEdge AI vs WATI vs AiSensy',
    body: 'Markup, AI cost, identity, COD to prepaid and chatflow caps on one board.',
    logos: [
      { src: '/logo.png', alt: 'TopEdge AI' },
      { src: '/marketing/compare/compare-logo-wati.png', alt: 'WATI' },
      { src: '/marketing/compare/compare-logo-aisensy.png', alt: 'AiSensy' },
    ],
    badge: '3-way board',
    tone: 'sky',
  },
  {
    href: '/compare/alternatives',
    title: 'WhatsApp automation alternatives',
    body: 'Fair one-line index: WATI, AiSensy, Interakt, Bitespeed, Zoko, Getgabs, Kanal, Dondy, Updatrr, Gupshup.',
    logos: [
      { src: '/logo.png', alt: 'TopEdge AI' },
      { src: '/marketing/compare/compare-logo-zoko.svg', alt: 'Zoko' },
      { src: '/marketing/compare/compare-logo-gupshup.svg', alt: 'Gupshup' },
    ],
    badge: 'Index',
    tone: 'sky',
  },
] as const;

const ORDER = [
  'wati',
  'aisensy',
  'interakt',
  'bitespeed',
  'zoko',
  'getgabs',
  'kanal',
  'dondy',
  'updatrr',
  'gupshup',
  'shopify-messaging',
];

/**
 * The span of read dates across the two-way boards, e.g. "24 to 27 Nov 2026".
 * Each board carries its own `updated` date (compareRefresh.ts), so the hub
 * states the real range instead of one shared month.
 */
function readRange(dates: string[]): string | null {
  const sorted = dates.filter(Boolean).sort();
  if (!sorted.length) return null;
  const first = formatUpdatedLabel(sorted[0]);
  const last = formatUpdatedLabel(sorted[sorted.length - 1]);
  if (first === last) return first;
  const [d1, m1, y1] = first.split(' ');
  const [, m2, y2] = last.split(' ');
  return m1 === m2 && y1 === y2 ? `${d1} to ${last}` : `${first} to ${last}`;
}

export default function CompareIndexPage() {
  const bySlug = Object.fromEntries(allCompareCompetitors().map((c) => [c.slug, c]));
  const competitors = ORDER.map((slug) => bySlug[slug]).filter(Boolean);
  const researchAsOf = readRange(competitors.map((c) => COMPARE_REFRESH[c.slug]?.updated ?? ''));

  const method = [
    {
      icon: CalendarCheck,
      title: 'Dated research',
      body: researchAsOf
        ? `Every board shows the day its rival was read. Boards below were read ${researchAsOf}.`
        : 'Every board shows when it was checked.',
    },
    {
      icon: FileSearch,
      title: 'Sources noted',
      body: "Pricing comes from each vendor's public pages and Shopify App Store listings. Confirm live before you buy.",
    },
    {
      icon: Receipt,
      title: 'Meta markup called out',
      body: "Each board shows how a tool prices Meta's WhatsApp template rate, separately from its plan.",
    },
  ];

  return (
    <>
      <MarketingSEO
        title={PAGE_SEO.compare.title}
        description={PAGE_SEO.compare.description}
        keywords={PAGE_SEO.compare.keywords}
        path={PAGE_SEO.compare.path}
        image="https://topedgeai.com/og/compare.jpg"
        imageAlt="TopEdge AI comparison boards against WATI, AiSensy, Interakt, Bitespeed and Zoko, each with its reading date"
        imageWidth={1200}
        imageHeight={630}
        noSuffix
        jsonLd={[
          organizationJsonLd(),
          webPageJsonLd({
            name: 'Compare TopEdge AI',
            description: PAGE_SEO.compare.description,
            path: PAGE_SEO.compare.path,
          }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Compare', path: '/compare' },
          ]),
        ]}
      />
      <MarketingPage className="mkt-cmp mkt-cmpx fx">
        <div className="fx-shell">
        <header className="mkt-cmp__arena mkt-cmpx__hero">
          <nav aria-label="Breadcrumb">
            <ol className="fx-crumbs">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li aria-current="page">Compare</li>
            </ol>
          </nav>
          <p className="mkt-cmpx__eyebrow">Comparison</p>
          <h1 className="mkt-cmp__h1">
            <span className="mkt-cmp__h1-brand">
              <img
                src="/brand-mark.png"
                alt=""
                aria-hidden
                width={28}
                height={28}
                className="mkt-cmp__h1-mark"
                decoding="async"
              />
              <span className="mkt-cmp__h1-name">
                TopEdge <span>AI</span>
              </span>
            </span>
            {/* Spaces sit inside the span, not between flex items: CSS trims
                leading/trailing whitespace in a flex item so nothing moves,
                while the extracted text reads "TopEdge AI vs WhatsApp tools"
                instead of "TopEdge AIvsWhatsApp tools" for crawlers and
                answer engines. A bare {' '} between items would become an
                anonymous flex item and pick up the row gap. */}
            <span className="mkt-cmp__h1-vs"> vs </span>
            <span className="mkt-cmp__h1-rest">WhatsApp tools for Shopify India</span>
          </h1>
          <p className="mkt-cmpx__sub">
            WhatsApp tools for Shopify compared for Indian D2C brands: TopEdge AI against 11
            platforms on Meta markup, AI cost, COD to prepaid and Shopify depth.
          </p>
          <ul className="mkt-cmpx__chips" aria-label="How these boards are built">
            {researchAsOf ? <li>Read {researchAsOf}</li> : null}
            <li>Public sources</li>
            <li>Meta markup per tool</li>
          </ul>
          <div className="mkt-cmp__proof">
            <ProofBadges compact />
          </div>
        </header>

        <section
          className="mkt-cmp__block mkt-cmpx__block fx-sec fx-sec--flush"
          aria-labelledby="mkt-cmpx-featured"
        >
          <h2 id="mkt-cmpx-featured" className="sr-only">
            Featured comparisons
          </h2>
          <div className="mkt-cmpx__featured fx-cells">
            {FEATURED.map((f) => (
              <Link key={f.href} to={f.href} className={`mkt-cmpx-feat mkt-cmpx-feat--${f.tone}`}>
                <div className="mkt-cmpx-feat__top">
                  <span className="mkt-cmpx-feat__logos">
                    {f.logos.map((logo) => (
                      <img key={logo.src} src={logo.src} alt={logo.alt} width={48} height={48} />
                    ))}
                  </span>
                  <span className="mkt-cmpx-feat__badge">{f.badge}</span>
                </div>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
                <span className="mkt-cmpx-feat__cta">
                  Open board
                  <ArrowRight size={15} aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mkt-cmp__block mkt-cmpx__block fx-sec" aria-labelledby="mkt-cmpx-pairs">
          <div className="mkt-cmpx__head fx-head">
            <h2 id="mkt-cmpx-pairs" className="fx-head__title">
              Head-to-head <span className="mkt-cmp__hl">boards</span>
            </h2>
            <p className="fx-head__sub">
              Pick the tool you are evaluating. Each board compares it with TopEdge AI row by row.
              To choose, start with the job: COD confirmation and RTO need Shopify order triggers,
              while large broadcasts need the lowest Meta markup. Then price the plan your order
              volume needs, not the entry plan.
            </p>
          </div>
          <div className="mkt-cmpx__grid fx-cells fx-cells--5 fx-cells--bleed fx-cells--keep2">
            {competitors.map((c) => (
              <Link key={c.slug} to={`/compare/${c.slug}`} className="mkt-cmpx-card">
                <span className="mkt-cmpx-card__logo">
                  <img src={c.logo} alt={c.logoAlt} width={40} height={40} />
                </span>
                <span className="mkt-cmpx-card__arrow" aria-hidden />
                <h3>
                  <span className="mkt-cmpx-card__pre">TopEdge AI vs</span> {c.name}
                </h3>
                <p>{c.brandTag || 'WhatsApp platform'}</p>
                {COMPARE_REFRESH[c.slug]?.updated ? (
                  <p>
                    Read{' '}
                    <time dateTime={COMPARE_REFRESH[c.slug].updated}>
                      {formatUpdatedLabel(COMPARE_REFRESH[c.slug].updated)}
                    </time>
                  </p>
                ) : null}
              </Link>
            ))}
          </div>
        </section>

        <section className="mkt-cmp__block mkt-cmpx__block fx-sec" aria-labelledby="mkt-cmpx-method">
          <div className="mkt-cmpx__head fx-head">
            <h2 id="mkt-cmpx-method" className="fx-head__title">
              How we <span className="mkt-cmp__hl">compare</span>
            </h2>
          </div>
          <div className="mkt-cmpx__method fx-cells fx-cells--bleed">
            {method.map((m) => (
              <div key={m.title} className="mkt-cmpx-method fx-cell">
                <span className="mkt-cmpx-method__icon">
                  <m.icon size={18} strokeWidth={2} aria-hidden />
                </span>
                <h3>{m.title}</h3>
                <p>{m.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mkt-cmp__block mkt-cmp__block--reviews fx-sec" aria-label="Reviews">
          <ReviewPlatforms />
        </section>

        <MarketingCtaBand
          title="Try TopEdge AI on your store"
          subtitle="Start free, connect Shopify and WhatsApp, approve templates, publish recovery."
          primaryLabel="Start free"
          secondaryLabel="See pricing"
          secondaryTo="/pricing"
        />
        </div>
      </MarketingPage>
    </>
  );
}
