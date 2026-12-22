import { Helmet } from 'react-helmet-async';
import { Suspense, lazy, useEffect, useState } from 'react';
import '../marketing/styles/home-v2.css';
import MarketingSEO from '../marketing/components/MarketingSEO';
import {
  organizationJsonLd,
  PAGE_SEO,
  softwareApplicationJsonLd,
  websiteJsonLd,
} from '../marketing/data/pageSeo';
import MarketingPage from '../marketing/components/MarketingPage';
import HomeHero from '../marketing/components/home/HomeHero';

/** Below-fold sections — keep out of the critical homepage JS path for LCP. */
const HomeShowcase = lazy(() => import('../marketing/components/home/HomeShowcase'));
const HomeFeatureGrid = lazy(() => import('../marketing/components/home/HomeFeatureGrid'));
const HomePhone = lazy(() => import('../marketing/components/home/HomePhone'));
const HomeVideos = lazy(() => import('../marketing/components/home/HomeVideos'));
const HomeCrmSurface = lazy(() => import('../marketing/components/home/HomeCrmSurface'));
const HomeTestimonials = lazy(() => import('../marketing/components/home/HomeTestimonials'));
const HomeClose = lazy(() => import('../marketing/components/home/HomeClose'));

/**
 * Homepage: hero is critical for LCP.
 * Below-fold mounts only after the first client paint. Prerender sets
 * window.__TOPEDGE_PRERENDER__ so the effect does not flip ready on its own;
 * the prerender script dispatches PRERENDER_BELOW_FOLD_EVENT after snapshotting
 * <head>, so crawlers get the full page while the below-fold CSS it pulls in
 * is written as non-blocking (see scripts/prerender-marketing.mjs).
 */
const PRERENDER_BELOW_FOLD_EVENT = 'topedge:prerender-below-fold';

export default function Home() {
  const seo = PAGE_SEO.home;
  const [belowFoldReady, setBelowFoldReady] = useState(false);

  // Land at top once on mount.
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    try {
      window.history.scrollRestoration = 'manual';
    } catch {
      /* ignore */
    }
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    const isPrerender = Boolean(
      (window as Window & { __TOPEDGE_PRERENDER__?: boolean }).__TOPEDGE_PRERENDER__,
    );
    if (!isPrerender) {
      setBelowFoldReady(true);
      return undefined;
    }
    const reveal = () => setBelowFoldReady(true);
    window.addEventListener(PRERENDER_BELOW_FOLD_EVENT, reveal, { once: true });
    return () => window.removeEventListener(PRERENDER_BELOW_FOLD_EVENT, reveal);
  }, []);

  return (
    <>
      <MarketingSEO
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        path={seo.path}
        noSuffix
        // No faqSchema here. The Q&A block came off the homepage (the owner's
        // call, 21 Oct 2026) and FAQPage markup has to describe content the
        // reader can actually see on the page it is on, so the schema left
        // with it. The questions still have a home: /pricing answers the
        // billing ones and the feature pages answer the product ones, each
        // with its own visible FAQ and its own schema.
        jsonLd={[organizationJsonLd(), softwareApplicationJsonLd(), websiteJsonLd()]}
        // The hero is now a film (HomeHeroVideo), so its poster frame is the
        // LCP element, not the old product still. Preloading the still here
        // would fetch 13-100 KB that nothing on the page renders.
        preloadLcpImage={{
          href: '/marketing/demos/topedge-launch-poster-v6.webp',
          imagesrcset: '/marketing/demos/topedge-launch-poster-v6.webp 1280w',
          imagesizes: '(max-width: 960px) 92vw, min(1040px, 92vw)',
          type: 'image/webp',
        }}
      />

      <Helmet>
        <link rel="preload" as="font" type="font/woff2" href="/fonts/geist-latin.woff2" crossOrigin="anonymous" />
      </Helmet>

      {/* Owner, 22 Dec 2026: the home page leaves the shared `fx` frame for its own
          look (styles/home-v2.css). Every other page keeps the frame. */}
      <MarketingPage className="hp !bg-white">
        <HomeHero />
        {belowFoldReady ? (
          <Suspense fallback={null}>
            <HomeShowcase />
            <HomePhone />
            <HomeFeatureGrid />
            <HomeVideos />
            <HomeCrmSurface />
            <HomeTestimonials />
            <HomeClose />
          </Suspense>
        ) : null}
      </MarketingPage>
    </>
  );
}
