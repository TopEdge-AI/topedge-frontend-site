import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Land each route at the top, or at its hash target.
 *
 * Scrolling is the browser's own everywhere: the Lenis smooth scroll that used
 * to wrap the site was removed on 7 Dec 2026 because it made the wheel lag.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.replace('#', ''));
      if (!el) return;
      requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
      return;
    }

    const forceTop = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };
    // Immediate + after paint (mobile footer nav often lands mid-page otherwise)
    forceTop();
    requestAnimationFrame(forceTop);
    const t1 = window.setTimeout(forceTop, 50);
    const t2 = window.setTimeout(forceTop, 200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [pathname, hash]);

  return null;
}
