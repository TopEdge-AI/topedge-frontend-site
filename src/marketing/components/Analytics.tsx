import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { initTracking, pageView } from '../lib/tracking';

/**
 * Mounts the tracking layer (lib/tracking) and reports each SPA route change.
 *
 * Two tools on purpose, because they answer different questions: GA4 and the Google
 * Ads tag for aggregates and for feeding the ad auction, PostHog for the per-person
 * journey and for the admin panel's Website page. Each is inert unless its own id
 * is set. The Meta pixel is inert until VITE_META_PIXEL_ID is set.
 */
export default function Analytics() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    initTracking();
  }, []);

  useEffect(() => {
    // Let react-helmet-async apply the new <title> before it is reported.
    const t = window.setTimeout(() => pageView(pathname + search), 300);
    return () => window.clearTimeout(t);
  }, [pathname, search]);

  return null;
}
