import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  getConsentState,
  onConsentSettingsOpen,
  setConsent,
  type ConsentState,
} from '../lib/tracking/consent';
import { track } from '../lib/tracking';
import '../styles/consent.css';

/**
 * The cookie choice, our own, no third-party consent platform.
 *
 * Shown on its own only in the consent regions (EEA, UK, Switzerland; India can be
 * added in classify.ts CONSENT_REGIONS before 12 May 2027) while no choice exists.
 * The footer's "Cookie settings" link reopens it in every region.
 *
 * Rendered after mount only, fixed to the bottom so it reserves no layout space,
 * and never during prerender: crawlers and the prerendered HTML do not change.
 */
export default function ConsentBanner() {
  const [state, setState] = useState<ConsentState>('not_required');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (window.__TOPEDGE_PRERENDER__) return undefined;
    const s = getConsentState();
    setState(s);
    if (s === 'pending') setOpen(true);
    return onConsentSettingsOpen(() => {
      setState(getConsentState());
      setOpen(true);
    });
  }, []);

  if (!open) return null;

  const choose = (choice: 'granted' | 'denied') => {
    setConsent(choice);
    // Sent after the choice, so an Accept is counted with cookies and a Reject without.
    track('consent_choice', { choice });
    setState(choice);
    setOpen(false);
  };

  const current = state === 'granted' ? 'You accepted.' : state === 'denied' ? 'You rejected.' : '';

  return (
    <div className="mkt-consent" role="dialog" aria-modal="false" aria-labelledby="mkt-consent-text">
      <p id="mkt-consent-text" className="mkt-consent__text">
        We use cookies for analytics, session recordings and ad measurement.{' '}
        {current ? <span className="mkt-consent__current">{current} </span> : null}
        <Link to="/privacy#cookies" className="mkt-consent__link">
          Privacy policy
        </Link>
      </p>
      <div className="mkt-consent__actions">
        <button type="button" className="mkt-consent__btn" onClick={() => choose('denied')}>
          Reject
        </button>
        <button type="button" className="mkt-consent__btn" onClick={() => choose('granted')}>
          Accept
        </button>
      </div>
    </div>
  );
}
