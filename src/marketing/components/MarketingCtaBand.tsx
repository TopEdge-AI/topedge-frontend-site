import type { ReactNode } from 'react';
import { PrimaryButton, GhostButton } from './ui';
import { highlightTitle } from '../lib/highlight';
import DitherCanvas from './effects/DitherCanvas';

/**
 * The closing call to action, the same card on every page: the homepage's ink
 * card with the live dither, copy on the left, and on the right either the
 * linked Shopify, TopEdge AI and WhatsApp tiles or whatever `children` holds.
 *
 * A plain-string `title` gets its closing phrase highlighted on its own line
 * (`highlight` picks the phrase; the last two words by default). Pass `actions`
 * to replace the default Start free / secondary pair and `meta` for the small
 * line under the buttons; /partners uses both.
 */
export default function MarketingCtaBand({
  eyebrow,
  title,
  subtitle,
  primaryLabel = 'Start free',
  primaryTo = '/signup',
  primaryHref,
  secondaryLabel,
  secondaryTo,
  secondaryHref,
  highlight,
  actions,
  meta,
  label = 'Start free',
  variant = 'page',
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  primaryLabel?: string;
  primaryTo?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
  secondaryHref?: string;
  /** Phrase in a plain-string `title` to set in grey; defaults to the last two words. */
  highlight?: string;
  /** Replaces the default buttons. */
  actions?: ReactNode;
  /** A small line under the buttons. */
  meta?: ReactNode;
  /** Accessible name of the section. */
  label?: string;
  /** `inline` sits inside a content column (a blog post, a pricing page) instead of spanning the page. */
  variant?: 'page' | 'inline';
  /** Replaces the app tiles on the right, such as a published review. */
  children?: ReactNode;
}) {
  return (
    <section className={variant === 'inline' ? 'mkt-cta mkt-cta--inline' : 'mkt-cta'} aria-label={label} data-section="cta-band">
      <div className="mkt-cta__card">
        <div className="mkt-cta__backdrop" aria-hidden>
          <DitherCanvas tone="ink" shape="side" interactive />
        </div>
        <div className="mkt-cta__inner">
          {eyebrow ? <p className="mkt-cta__eyebrow">{eyebrow}</p> : null}
          <h2 className="mkt-cta__title">
            {typeof title === 'string' ? highlightTitle(title, highlight, { stacked: true }) : title}
          </h2>
          {subtitle ? <p className="mkt-cta__sub">{subtitle}</p> : null}
          <div className="mkt-cta__actions">
            {actions ?? (
              <>
                {primaryHref ? (
                  <PrimaryButton href={primaryHref} className="mkt-cta__primary" trackId="cta_band.primary">
                    {primaryLabel}
                  </PrimaryButton>
                ) : (
                  <PrimaryButton to={primaryTo} className="mkt-cta__primary" trackId="cta_band.primary">
                    {primaryLabel}
                  </PrimaryButton>
                )}
                {secondaryLabel && (secondaryHref || secondaryTo) ? (
                  secondaryHref ? (
                    <GhostButton href={secondaryHref} className="mkt-cta__secondary" trackId="cta_band.secondary">
                      {secondaryLabel}
                    </GhostButton>
                  ) : (
                    <GhostButton to={secondaryTo!} className="mkt-cta__secondary" trackId="cta_band.secondary">
                      {secondaryLabel}
                    </GhostButton>
                  )
                ) : null}
              </>
            )}
          </div>
          {meta ? <p className="mkt-cta__meta">{meta}</p> : null}
        </div>
        <div className="mkt-cta__aside">
          {children ?? (
            <div className="mkt-cta__tiles" aria-hidden>
              <span className="mkt-cta__tile">
                <img src="/platforms/shopify.svg" alt="" aria-hidden="true" width={44} height={44} loading="lazy" decoding="async" />
              </span>
              <span className="mkt-cta__tile mkt-cta__tile--brand">
                <img src="/logo.png" alt="" aria-hidden="true" width={76} height={76} loading="lazy" decoding="async" />
              </span>
              <span className="mkt-cta__tile">
                <img src="/platforms/whatsapp.svg" alt="" aria-hidden="true" width={44} height={44} loading="lazy" decoding="async" />
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
