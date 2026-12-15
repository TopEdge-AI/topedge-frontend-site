import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  useParams,
  Navigate,
} from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import { HelmetProvider } from 'react-helmet-async';
import MarketingNavbar from './marketing/components/MarketingNavbar';
import MarketingFooter from './marketing/components/MarketingFooter';
import MarketingConvertPrompt from './marketing/components/MarketingConvertPrompt';
import ScrollToTop from './marketing/components/effects/ScrollToTop';
import MarketingPageLoader from './marketing/components/MarketingPageLoader';
import Analytics from './marketing/components/Analytics';
import ConsentBanner from './marketing/components/ConsentBanner';
import Home from './pages/Home';
import {
  getPrerenderSnapshot,
  isChunkLoadError,
  reloadOnceForChunkError,
  keepPrerenderHead,
} from './marketing/lib/prerenderSnapshot';

const About = React.lazy(() => import('./pages/About'));
const Contact = React.lazy(() => import('./pages/Contact'));
const Pricing = React.lazy(() => import('./marketing/pages/PricingPage'));
const MetaRatesPage = React.lazy(() => import('./marketing/pages/MetaRatesPage'));
const FeaturesPage = React.lazy(() => import('./marketing/pages/FeaturesPage'));
const FeatureDetailPage = React.lazy(() => import('./marketing/pages/FeatureDetailPage'));
const CodConfirmationPage = React.lazy(() => import('./marketing/pages/CodConfirmationPage'));
const IntegrationsPage = React.lazy(() => import('./marketing/pages/IntegrationsPage'));
const WatchPage = React.lazy(() => import('./marketing/pages/WatchPage'));
const CustomersPage = React.lazy(() => import('./marketing/pages/CustomersPage'));
const SignupRedirect = React.lazy(() => import('./marketing/pages/SignupRedirect'));
const LoginRedirect = React.lazy(() => import('./marketing/pages/LoginRedirect'));
const DocsPage = React.lazy(() => import('./marketing/pages/DocsPage'));
const Blog = React.lazy(() => import('./pages/Blog'));
// Start the post's own body chunk in parallel with the page chunk (finding H7).
const BlogPost = React.lazy(() => {
  const m = typeof window !== 'undefined' ? window.location.pathname.match(/^\/blog\/([^/]+)\/?$/) : null;
  if (m) void import('./data/blogContent').then((b) => b.preloadBlogBody(decodeURIComponent(m[1])));
  return import('./pages/BlogPost');
});
/*
 * The paginated and category archives render the same Blog component with
 * different props. Wrapped here rather than reading params inside Blog so the
 * component stays a pure function of its props and can be prerendered for a
 * specific page without a router in the way.
 */
function JourneyExampleRoute() {
  const { journey } = useParams<{ journey: string }>();
  return <JourneyExamplePage slug={journey ?? ''} />;
}

/** `/whatsapp-festival-templates/:festival` → one festival's four templates. */
function FestivalTemplateRoute() {
  const { festival } = useParams<{ festival: string }>();
  return <FestivalTemplatePage slug={festival ?? ''} />;
}

function BlogPageRoute() {
  const { page } = useParams<{ page: string }>();
  const n = Number(page);
  if (!Number.isInteger(n) || n < 2) return <Navigate to="/blog" replace />;
  return <Blog page={n} />;
}

function BlogCategoryRoute() {
  const { category } = useParams<{ category: string }>();
  return <Blog categorySlug={category} />;
}

const TermsPage = React.lazy(() => import('./marketing/pages/TermsPage'));
const CompareIndexPage = React.lazy(() => import('./marketing/pages/CompareIndexPage'));
const ComparePage = React.lazy(() => import('./marketing/pages/ComparePage'));
const CompareAlternativesPage = React.lazy(
  () => import('./marketing/pages/CompareAlternativesPage'),
);
const CompareThreeWayPage = React.lazy(() => import('./marketing/pages/CompareThreeWayPage'));
const CompareFourWayPage = React.lazy(() =>
  import('./marketing/pages/CompareThreeWayPage').then((m) => ({ default: m.CompareFourWayPage })),
);
const JourneyExamplesIndexPage = React.lazy(
  () => import('./marketing/pages/JourneyExamplesIndexPage'),
);
const JourneyExamplePage = React.lazy(() => import('./marketing/pages/JourneyExamplePage'));
const FestivalTemplatesPage = React.lazy(
  () => import('./marketing/pages/FestivalTemplatesPage'),
);
const FestivalTemplatePage = React.lazy(() => import('./marketing/pages/FestivalTemplatePage'));
const WhatsAppTemplatesPage = React.lazy(
  () => import('./marketing/pages/WhatsAppTemplatesPage'),
);
const ServicesPage = React.lazy(() => import('./marketing/pages/ServicesPage'));
const ToolsIndexPage = React.lazy(() => import('./marketing/pages/tools/ToolsIndexPage'));
const ToolFinderPage = React.lazy(() => import('./marketing/pages/tools/ToolFinderPage'));
const RtoCalculatorPage = React.lazy(() => import('./marketing/pages/tools/RtoCalculatorPage'));
const CartRecoveryCalculatorPage = React.lazy(
  () => import('./marketing/pages/tools/CartRecoveryCalculatorPage'),
);
const WhatsAppLinkGeneratorPage = React.lazy(
  () => import('./marketing/pages/tools/WhatsAppLinkGeneratorPage'),
);
const PartnersPage = React.lazy(() => import('./marketing/pages/PartnersPage'));
const PartnersTermsPage = React.lazy(() => import('./marketing/pages/PartnersTermsPage'));
const NotFoundPage = React.lazy(() => import('./marketing/pages/NotFoundPage'));
const PrivacyPolicy = React.lazy(() => import('./pages/PrivacyPolicy'));

const DevShowcasePage = import.meta.env.DEV
  ? React.lazy(() => import('./marketing/pages/DevShowcasePage'))
  : null;

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const isLegalRoute =
    location.pathname === '/privacy' ||
    location.pathname === '/privacy-policy' ||
    location.pathname === '/terms' ||
    location.pathname === '/terms-of-service';
  const isAuthHandoff = location.pathname === '/signup' || location.pathname === '/login';

  return (
    <div className="min-h-screen transition-colors duration-200 relative bg-white text-[#0c1222]">
      {/* No <Helmet> here. It would mount before the lazy page chunk and make
          react-helmet-async delete the prerendered canonical, robots and JSON-LD
          until that chunk arrives (found 15 Dec 2026). Site-wide constant tags go
          in index.html. Guarded by scripts/check-head-survives.mjs. */}

      {!isLegalRoute && !isAuthHandoff && (
        <motion.div key="marketing-nav">
          <MarketingNavbar />
        </motion.div>
      )}

      <div className="flex-grow" role="main">
        <Toaster />
        {children}
      </div>
    </div>
  );
};

function RouteOutlet() {
  const { pathname } = useLocation();
  const isLegalRoute =
    pathname === '/privacy' ||
    pathname === '/privacy-policy' ||
    pathname === '/terms' ||
    pathname === '/terms-of-service';
  const isAuthHandoff = pathname === '/signup' || pathname === '/login';

  return (
    <>
      <AnimatedRoutes />
      {!isLegalRoute && !isAuthHandoff && <MarketingFooter />}
      {!isLegalRoute && !isAuthHandoff ? (
        <MarketingConvertPrompt />
      ) : null}
    </>
  );
}

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown, info: unknown) {
    console.error('App error boundary caught an error', error, info);
    // After a client-side navigation there is no prerendered copy of the new URL,
    // so fetch it fresh: a missing chunk there almost always means a newer deploy.
    if (getPrerenderSnapshot()) keepPrerenderHead();
    else if (isChunkLoadError(error)) reloadOnceForChunkError();
  }

  render() {
    if (this.state.hasError) {
      // Put the prerendered page back rather than replacing it with an error.
      // See src/marketing/lib/prerenderSnapshot.ts for why.
      const snapshot = getPrerenderSnapshot();
      if (snapshot) {
        return <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: snapshot }} />;
      }
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F8F9FB] text-slate-900">
          <div className="text-center px-6">
            <p className="text-xs font-semibold tracking-wide text-[#69727f] uppercase mb-2">
              Something went wrong
            </p>
            <p className="text-lg font-bold mb-4">The page failed to load.</p>
            <button
              onClick={() => {
                this.setState({ hasError: false });
                window.location.reload();
              }}
              className="px-5 py-2.5 rounded-full bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors"
            >
              Refresh
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const App: React.FC = () => {
  return (
    <HelmetProvider>
        <AppErrorBoundary>
          <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
              <ScrollToTop />
              <Analytics />
              <ConsentBanner />
              <Layout>
                <React.Suspense fallback={<MarketingPageLoader />}>
                  <RouteOutlet />
                </React.Suspense>
              </Layout>
          </Router>
        </AppErrorBoundary>
    </HelmetProvider>
  );
};

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        <Routes location={location}>
          {/* Marketing */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/pricing/meta-rates" element={<MetaRatesPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/features/cod-confirmation" element={<CodConfirmationPage />} />
          <Route path="/features/:slug" element={<FeatureDetailPage />} />
          <Route path="/integrations" element={<IntegrationsPage />} />
          <Route path="/watch/topedge-ai-demo" element={<WatchPage />} />
          <Route path="/customers" element={<CustomersPage />} />
          <Route path="/compare" element={<CompareIndexPage />} />
          <Route path="/compare/topedge-vs-wati-vs-aisensy" element={<CompareThreeWayPage />} />
          {/* Explicit, so it never falls through to /compare/:competitor. */}
          <Route
            path="/compare/topedge-vs-wati-vs-interakt-vs-aisensy"
            element={<CompareFourWayPage />}
          />
          <Route path="/compare/alternatives" element={<CompareAlternativesPage />} />
          <Route path="/compare/:competitor" element={<ComparePage />} />
          <Route path="/blog" element={<Blog />} />
          {/*
            Paginated and category archives come before /blog/:slug, or the
            slug route would swallow /blog/page and /blog/category.
          */}
          <Route path="/blog/page/:page" element={<BlogPageRoute />} />
          <Route path="/blog/category/:category" element={<BlogCategoryRoute />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/whatsapp-templates" element={<WhatsAppTemplatesPage />} />
          <Route path="/whatsapp-festival-templates" element={<FestivalTemplatesPage />} />
          <Route
            path="/whatsapp-festival-templates/:festival"
            element={<FestivalTemplateRoute />}
          />
          <Route path="/whatsapp-journey-examples" element={<JourneyExamplesIndexPage />} />
          <Route path="/whatsapp-journey-examples/:journey" element={<JourneyExampleRoute />} />
          <Route path="/tools" element={<ToolsIndexPage />} />
          <Route path="/tools/best-whatsapp-tool-for-shopify" element={<ToolFinderPage />} />
          <Route path="/tools/rto-cost-calculator" element={<RtoCalculatorPage />} />
          <Route path="/tools/cart-recovery-calculator" element={<CartRecoveryCalculatorPage />} />
          <Route path="/tools/whatsapp-link-generator" element={<WhatsAppLinkGeneratorPage />} />
          <Route path="/partners" element={<PartnersPage />} />
          <Route path="/partners/terms" element={<PartnersTermsPage />} />
          <Route path="/signup" element={<SignupRedirect />} />
          <Route path="/login" element={<LoginRedirect />} />
          <Route path="/docs" element={<DocsPage />} />
          <Route path="/docs/*" element={<DocsPage />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/terms-of-service" element={<TermsPage />} />

          {/* Legacy plural blog URL */}
          <Route path="/blogs" element={<Navigate to="/blog" replace />} />
          <Route path="/blogs/*" element={<Navigate to="/blog" replace />} />

          {DevShowcasePage && <Route path="/dev/showcase" element={<DevShowcasePage />} />}


          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

export default App;
