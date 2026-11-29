import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { DASH_SIGNUP } from '../lib/billingCatalog';
import { attributionQuery } from '../lib/attribution';
import { partnerRefQuery } from '../lib/partnerRef';
import { touchQuery } from '../lib/tracking/touch';
import '../styles/auth-redirect.css';

const ALLOWED_PLANS = new Set(['launch', 'growth', 'scale']);
const ALLOWED_CYCLES = new Set(['monthly', 'quarterly', 'yearly', 'annual']);

export default function SignupRedirect() {
  const location = useLocation();

  useEffect(() => {
    const incoming = new URLSearchParams(location.search);
    const out = new URLSearchParams();
    const plan = String(incoming.get('plan') || '').toLowerCase();
    const cycle = String(incoming.get('cycle') || '').toLowerCase();
    if (ALLOWED_PLANS.has(plan)) out.set('plan', plan);
    if (ALLOWED_CYCLES.has(cycle)) out.set('cycle', cycle === 'annual' ? 'yearly' : cycle);
    out.set('from', 'www');
    // Ad attribution captured on this or an earlier page (see lib/attribution.ts).
    for (const [k, v] of Object.entries(attributionQuery())) out.set(k, v);
    // Partner referral (?via=&vl=, or te_ref from an earlier partner click; lib/partnerRef.ts).
    for (const [k, v] of Object.entries(partnerRefQuery(location.search))) out.set(k, v);
    // First touch (te_ft), so signups can be counted by the channel that first brought
    // the visitor even when no cookie could be written (consent regions before Accept).
    for (const [k, v] of Object.entries(touchQuery())) out.set(k, v);
    const lp = String(incoming.get('lp') || '').replace(/[<>"'`]/g, '').slice(0, 200);
    if (lp && !out.has('lp')) out.set('lp', lp);
    window.location.replace(`${DASH_SIGNUP}?${out.toString()}`);
  }, [location.search]);

  return (
    <main className="mkt-auth-redirect" aria-busy="true" aria-live="polite">
      <Helmet>
        <title>Opening signup | TopEdge AI</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <img
        src="/topedge-loader.gif"
        alt="Opening TopEdge AI signup"
        width={96}
        height={96}
        className="mkt-auth-redirect__logo"
        decoding="async"
      />
      <p className="mkt-auth-redirect__text">Opening your account…</p>
    </main>
  );
}
