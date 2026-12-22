import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import MarketingSEO from '../components/MarketingSEO';
import MarketingPage from '../components/MarketingPage';
import MarketingCtaBand from '../components/MarketingCtaBand';
import BrandText from '../components/BrandText';
import BrandWord from '../components/BrandWord';
import DemoProductVideoFrame from '../components/home/demo/DemoProductVideoFrame';
import {
  getProductPage,
  type ProductPage,
  type ProductPageId,
  type ProductBento,
  type ProductShowcase,
} from '../data/productPages';
import {
  featureSoftwareJsonLd,
  organizationJsonLd,
  breadcrumbJsonLd,
  webPageJsonLd,
  videoObjectJsonLd,
} from '../data/pageSeo';
import { featurePagesModifiedIso } from '../data/contentDates';
import { HOME_FILMS } from '../data/homeFeatureMedia';
import DitherCanvas, { type DitherTone } from '../components/effects/DitherCanvas';
import FaqAccordion from '../components/topic/FaqAccordion';
import HomeTrust from '../components/home/HomeTrust';
import { PrimaryButton, GhostButton } from '../components/ui';
import { FeatureClip, clipFor } from '../components/visuals/clips';
import { featureFilmFor } from '../data/featureFilms';
import { PAGE_PHONE } from '../data/phoneScenarios';
import PhoneScenarios from '../components/phone/PhoneScenarios';
import { mediaUrl } from '../lib/media';
import '../styles/product-feature.css';

type Props = {
  pageId: ProductPageId;
};

/** The colour of each page's hero film. The backdrop around the film and the phone stage take it too. */
const PAGE_TONE: Record<ProductPageId, DitherTone> = {
  'flow-builder': 'emerald',
  'opt-in-tools': 'amber',
  campaigns: 'coral',
  'audience-crm': 'sky',
  journeys: 'indigo',
  'tracking-pixel': 'teal',
  'ai-brain': 'violet',
  'meta-manager': 'sky',
  'chat-rules': 'teal',
  warranty: 'emerald',
  'profit-loss': 'emerald',
  'intent-detection': 'rose',
  'cod-confirmation': 'sand',
};

/** A rendered film for the slot, or the page's still image where there is none. */
function SlotVisual({ pageId, slot, src, label, wide }: { pageId: string; slot: string; src: string; label: string; wide?: boolean }) {
  const clip = clipFor(pageId, slot);
  const still = src ? <img className="mkt-pf__still" src={src} alt={label} loading="lazy" decoding="async" /> : null;
  return (
    <div className={`mkt-pf__clip${wide ? ' is-wide' : ''}`}>
      {clip ? <FeatureClip clip={clip} label={label} wide={wide} fallback={still} /> : still}
    </div>
  );
}

function BentoTile({ tile, index, pageId }: { tile: ProductBento; index: number; pageId: string }) {
  return (
    <article className="mkt-pf__tile">
      <SlotVisual
        pageId={pageId}
        slot={`t${index + 1}`}
        src={tile.image}
        label={tile.imageAlt || `${tile.titleLead} ${tile.titleAccent}`.trim()}
      />
      <h3 className="mkt-pf__h3">
        {tile.titleLead} {tile.titleAccent}
      </h3>
      <p className="mkt-pf__copy">{tile.body}</p>
    </article>
  );
}

function ShowcaseRow({ item, index, pageId }: { item: ProductShowcase; index: number; pageId: string }) {
  const reverse = item.reverse ?? index % 2 === 1;
  const label = item.imageLabel || `${item.title}${item.titleAccent ? ` ${item.titleAccent}` : ''}`;

  return (
    <article id={item.anchor} className={`mkt-pf__section mkt-pf__showcase${reverse ? ' is-reverse' : ''}`}>
      <div className="mkt-pf__frame">
        <SlotVisual pageId={pageId} slot={`s${index + 1}`} src={item.image} label={label} wide />
        <div className="mkt-pf__showcase-copy">
          <h2 className="mkt-pf__h2">
            {item.title}
            {item.titleAccent ? (
              <>
                {' '}
                <span>{item.titleAccent}</span>
              </>
            ) : null}
          </h2>
          <p className="mkt-pf__copy">{item.body}</p>
        </div>
      </div>
    </article>
  );
}

function ProductFeatureView({ page }: { page: ProductPage }) {
  const location = useLocation();
  const fullTitle = `${page.title} ${page.titleAccent}`.replace(/\s+/g, ' ').trim();
  const hasShowcases = Boolean(page.showcases?.length);
  const hasFaqs = Boolean(page.faqs?.length);
  const hasRelated = Boolean(page.related?.length);
  const proof = page.proofTable;
  const tone = PAGE_TONE[page.id];
  const phone = PAGE_PHONE[page.id]?.map((scenario) => ({ ...scenario, tone }));
  // A page's own content date, when its entry in productPages.ts carries
  // `updated: 'YYYY-MM-DD'` (generate-sitemap.mjs reads the same field). Read
  // without touching the ProductPage type: any edit to productPages.ts moves the
  // shared date of every feature page (20 Dec 2026, shared-date trap). Whoever
  // first sets `updated` adds it to the type in that same edit.
  const ownDate = (page as { updated?: unknown }).updated;
  const modifiedIso = typeof ownDate === 'string' ? ownDate : featurePagesModifiedIso();
  // Every feature hero now plays its launch film; the screen recording a page
  // used to carry is no longer on the page, so it gets no VideoObject either.
  const heroClip = clipFor(page.id, 'h');
  // The launch film that replaced that screen recording, described for search
  // (featureFilms.ts). Until 4 Dec 2026 a page with a clip emitted no video
  // markup at all, so twelve product films were invisible to Google.
  const heroFilm = heroClip ? featureFilmFor(page.id) : undefined;

  useEffect(() => {
    const hash = location.hash.replace(/^#/, '');
    if (!hash) return;
    const t = window.setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => window.clearTimeout(t);
  }, [location.hash, page.id]);

  return (
    <>
      <MarketingSEO
        title={page.seoTitle}
        description={page.seoDescription}
        keywords={page.keywords}
        path={page.path}
        noSuffix
        faqSchema={page.faqs}
        jsonLd={[
          organizationJsonLd(),
          webPageJsonLd({
            name: fullTitle,
            description: page.seoDescription,
            path: page.path,
            dateModified: modifiedIso,
          }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Product', path: '/features' },
            { name: page.eyebrow, path: page.path },
          ]),
          // This page is one capability of one application. Pointing every
          // feature page at the same @id keeps a single product entity instead
          // of thirteen near-duplicates.
          featureSoftwareJsonLd({
            name: page.eyebrow,
            description: page.seoDescription,
            path: page.path,
          }),
          ...(heroFilm
            ? [
                videoObjectJsonLd({
                  name: heroFilm.name,
                  description: heroFilm.description,
                  uploadDate: heroFilm.uploadDate,
                  // Same URL the <video> on this page loads, CDN included.
                  src: mediaUrl(heroFilm.src),
                  poster: heroFilm.poster,
                  duration: heroFilm.duration,
                }),
              ]
            : []),
        ]}
      />
      <MarketingPage className="mkt-pf fx">
        <div className="mkt-pf__hero" data-tone={tone}>
          <div className="mkt-pf__wash" aria-hidden>
            <DitherCanvas tone={tone} shape="rise" interactive />
          </div>
          <header className="mkt-pf__hero-copy">
            <h1 className="mkt-pf__title">
              <BrandText context={`${page.title} ${page.titleAccent}`}>{page.title}</BrandText>{' '}
              <span className="mkt-pf__accent">
                <BrandText context={`${page.title} ${page.titleAccent}`}>{page.titleAccent}</BrandText>
              </span>
            </h1>
            <p className="mkt-pf__sub">
              {page.subtitle.split('\n').map((line, i) => (
                <span key={`${line}-${i}`}>
                  {i > 0 ? <br /> : null}
                  {line}
                </span>
              ))}
            </p>
            <div className="mkt-pf__actions">
              <PrimaryButton to="/signup">Start free trial</PrimaryButton>
              <GhostButton to="/pricing">See pricing</GhostButton>
            </div>
          </header>
          <section className="mkt-pf__film" aria-label="Product preview" data-section="feature-preview">
            {heroClip ? (
              <FeatureClip
                clip={heroClip}
                label={page.hero.kind === 'video' ? page.hero.label : page.hero.alt}
                wide
                fallback={
                  page.hero.kind === 'video' ? (
                    <img className="mkt-pf__still" src={page.hero.poster} alt={page.hero.label} decoding="async" />
                  ) : (
                    <img className="mkt-pf__still" src={page.hero.src} alt={page.hero.alt} decoding="async" />
                  )
                }
              />
            ) : page.hero.kind === 'video' ? (
              // COD confirmation: the only page whose film is the home film, phone cut included.
              <DemoProductVideoFrame {...HOME_FILMS.cod} title={page.hero.label} priority portraitMobile />
            ) : (
              <img className="mkt-pf__still" src={page.hero.src} alt={page.hero.alt} decoding="async" />
            )}
          </section>
        </div>
        <div className="mkt-pf__trusted">
          <HomeTrust />
        </div>

        {page.bentos.length > 0 ? (
          <section className="mkt-pf__section mkt-pf__section--soft" aria-labelledby="mkt-pf-bento" data-section="feature-bento">
            <div className="mkt-pf__frame">
              <div className="mkt-pf__head">
                <h2 id="mkt-pf-bento" className="mkt-pf__h2">
                  {page.bentoTitle} <span>{page.bentoAccent}</span>
                </h2>
                {page.bentoSub ? <p className="mkt-pf__head-sub">{page.bentoSub}</p> : null}
              </div>
              <div className="mkt-pf__cells mkt-pf__cells--3">
                {page.bentos.map((tile, i) => (
                  <BentoTile key={`${tile.titleLead}-${tile.titleAccent}`} tile={tile} index={i} pageId={page.id} />
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {phone ? (
          <section className="mkt-pf__section" aria-labelledby="mkt-pf-phone" data-section="feature-phone">
            <div className="mkt-pf__frame">
              <div className="mkt-pf__head mkt-pf__head--center">
                <h2 id="mkt-pf-phone" className="mkt-pf__h2 mkt-pf__h2--lg">
                  What your shopper sees on{' '}
                  <span className="mkt-pf__brand">
                    <BrandWord platform="whatsapp">WhatsApp</BrandWord>
                  </span>
                </h2>
              </div>
              <PhoneScenarios key={page.id} name={page.id} scenarios={phone} />
            </div>
          </section>
        ) : null}

        {hasShowcases ? (
          <section
            aria-label={`${page.showcasesTitle} ${page.showcasesAccent}`.trim()}
            data-section="feature-showcases"
          >
            {page.showcases!.map((item, i) => (
              <ShowcaseRow key={`${item.title}-${i}`} item={item} index={i} pageId={page.id} />
            ))}
          </section>
        ) : null}

        {proof ? (
          <section className="mkt-pf__section mkt-pf__section--soft" aria-labelledby="mkt-pf-proof" data-section="feature-proof">
            <div className="mkt-pf__frame">
              <div className="mkt-pf__head">
                <h2 id="mkt-pf-proof" className="mkt-pf__h2">
                  {proof.title} {proof.titleAccent ? <span>{proof.titleAccent}</span> : null}
                </h2>
                {proof.intro ? <p className="mkt-pf__head-sub">{proof.intro}</p> : null}
              </div>
              <table className="mkt-pf__table">
                <thead>
                  <tr>
                    {proof.columns.map((c) => (
                      <th key={c} scope="col">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {proof.rows.map((row, ri) => (
                    <tr key={row[0]} className={proof.emphasise?.includes(ri) ? 'is-strong' : undefined}>
                      {row.map((cell, ci) =>
                        ci === 0 ? (
                          <th key={ci} scope="row">
                            {cell}
                          </th>
                        ) : (
                          <td key={ci}>{cell}</td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mkt-pf__notes">
                {proof.takeaways?.length ? (
                  <ul>
                    {proof.takeaways.map((t) => (
                      <li key={t.slice(0, 40)}>{t}</li>
                    ))}
                  </ul>
                ) : null}
                <p>{proof.note}</p>
              </div>
            </div>
          </section>
        ) : null}

        <section className="mkt-pf__section mkt-pf__section--ink" aria-labelledby="mkt-pf-steps" data-section="feature-steps">
          <div className="mkt-pf__frame">
            <div className="mkt-pf__head">
              <h2 id="mkt-pf-steps" className="mkt-pf__h2">
                {page.stepsTitle} <span>{page.stepsAccent}</span>
              </h2>
            </div>
            <ol className={`mkt-pf__cells mkt-pf__cells--${Math.min(page.steps.length, 4)}`}>
              {page.steps.map((step, i) => (
                <li key={step.title} className="mkt-pf__step">
                  <span className="mkt-pf__step-num" aria-hidden>
                    {i + 1}
                  </span>
                  <h3 className="mkt-pf__h3">{step.title}</h3>
                  <p className="mkt-pf__copy">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {hasFaqs ? (
          <section className="mkt-pf__section" aria-labelledby="mkt-pf-faq" data-section="feature-faq">
            <div className="mkt-pf__frame mkt-pf__split">
              <h2 id="mkt-pf-faq" className="mkt-pf__h2">
                Common <span>questions</span>
              </h2>
              <FaqAccordion items={page.faqs!} />
            </div>
          </section>
        ) : null}

        {hasRelated ? (
          <section className="mkt-pf__section mkt-pf__section--soft" aria-labelledby="mkt-pf-related" data-section="feature-related">
            <div className="mkt-pf__frame mkt-pf__split">
              <h2 id="mkt-pf-related" className="mkt-pf__h2">
                {page.relatedTitle} <span>{page.relatedAccent}</span>
              </h2>
              <div className="mkt-pf__cells mkt-pf__cells--2">
                {page.related.map((r) => (
                  <Link key={r.href} to={r.href} className="mkt-pf__related">
                    {r.label}
                    <ArrowRight aria-hidden />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <div className="mkt-pf__section">
          <div className="mkt-pf__frame">
            <MarketingCtaBand
              title={page.ctaTitle}
              subtitle={page.ctaSub}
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

/** Shared enterprise product page, Journey, flow, campaigns, CRM, and more. */
export default function ProductFeaturePage({ pageId }: Props) {
  const page = getProductPage(pageId);
  return <ProductFeatureView page={page} />;
}
