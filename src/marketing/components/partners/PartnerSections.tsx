import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BadgeCheck, Check, Gauge, Info, Link2, Users, Wallet } from 'lucide-react';
import DitherCanvas from '../effects/DitherCanvas';
import PartnerDashboardPreview from './PartnerDashboardPreview';
import { inrAmountFromLabel, type CatalogPlan } from '../../lib/billingCatalog';
import {
  PARTNER_COOKIE_DAYS,
  PARTNER_HOLD_DAYS,
  PARTNER_TIERS,
  formatInr,
  monthlyCommission,
  pct,
  tierRangeLabel,
} from '../../data/partners';

const ease = [0.16, 0.84, 0.22, 1] as const;

function isPrerender() {
  return (
    typeof window !== 'undefined' &&
    Boolean((window as Window & { __TOPEDGE_PRERENDER__?: boolean }).__TOPEDGE_PRERENDER__)
  );
}

/** Fade and rise once on entering the viewport. Off under reduced motion and in the prerender. */
export function Reveal({
  children,
  className,
  id,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion || isPrerender()) {
    return (
      <section className={className} id={id} aria-labelledby={labelledBy}>
        {children}
      </section>
    );
  }
  return (
    <motion.section
      className={className}
      id={id}
      aria-labelledby={labelledBy}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, ease }}
    >
      {children}
    </motion.section>
  );
}

/**
 * Section heading, the same as every other section on the site: centred, the
 * closing phrase in grey, one short line under it.
 */
export function SecHead({
  id,
  title,
  highlight,
  sub,
}: {
  id: string;
  title: string;
  highlight?: string;
  sub?: string;
}) {
  return (
    <header className="fx-head">
      <h2 className="fx-head__title" id={id}>
        {title}
        {highlight ? (
          <>
            <br />
            <span>{highlight}</span>
          </>
        ) : null}
      </h2>
      {sub ? <p className="fx-head__sub">{sub}</p> : null}
    </header>
  );
}

/* ——— Logo strip ———
 * w/h are each PNG's intrinsic size (L9, 3 Dec 2026); partners.css sets
 * height 30px and width auto, so they only reserve the aspect ratio. */
const LOGOS = [
  { name: 'Delitech Smart Home', src: '/trust/delitech-white.png', w: 530, h: 131 },
  { name: 'Apex Light', src: '/trust/apex-white.png', w: 444, h: 184 },
  { name: 'ajeeb', src: '/trust/ajeeb-black.png', w: 177, h: 96 },
  { name: 'Ecom', src: '/trust/ecom-black.png', w: 100, h: 96 },
  { name: 'Oleez Online', src: '/trust/oleez-black.png', w: 291, h: 96 },
];

export function PartnerLogos() {
  return (
    <section className="pk-logos fx-row" aria-label="Shopify brands that use TopEdge AI">
      <p className="pk-logos__label">Used by Shopify brands across India</p>
      <ul className="pk-logos__list">
        {LOGOS.map((l) => (
          <li key={l.name}>
            <img src={l.src} alt={l.name} width={l.w} height={l.h} loading="lazy" decoding="async" />
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ——— Stats grid ——— */
export function PartnerStats() {
  const top = PARTNER_TIERS[PARTNER_TIERS.length - 1];
  const stats = [
    { fig: `${PARTNER_TIERS[0].rateBp / 100}–${pct(top.rateBp)}`, label: 'Recurring commission' },
    { fig: '₹0', label: 'Minimum payout' },
    { fig: '1st', label: 'Paid every month' },
    { fig: `${PARTNER_COOKIE_DAYS} days`, label: 'Link tracking window' },
  ];
  return (
    <section className="fx-row" aria-label="The offer in four numbers">
      <ul className="pk-stats fx-cells fx-cells--4 fx-cells--keep2">
        {stats.map((s) => (
          <li key={s.label} className="fx-stat">
            <span className="fx-stat__fig">{s.fig}</span>
            <span className="fx-stat__label">{s.label}</span>
          </li>
        ))}
      </ul>
      <p className="pk-stats__note">
        <BadgeCheck size={16} aria-hidden />
        Reach {top.minClients} paying clients for {pct(top.rateBp)}. Agencies with volume can ask for a custom rate.
      </p>
    </section>
  );
}

/* ——— Why partners recommend it ——— */
export function PartnerValue({ plans, trialDays }: { plans: CatalogPlan[]; trialDays: number }) {
  const launch = plans.find((p) => p.slug === 'launch') ?? plans[0];
  const points = [
    {
      icon: Users,
      title: 'A natural fit for your work.',
      body: 'Build stores, run ads or advise brands? Recommend the suite that runs their WhatsApp.',
    },
    {
      icon: Gauge,
      title: 'Easy for brands to say yes.',
      body: `${trialDays}-day free trial and flat rupee plans from ${launch?.monthlyPriceLabel}/mo. Nothing to negotiate.`,
    },
    {
      icon: Link2,
      title: 'Every referral tracked.',
      body: 'Your own links, with clicks, sign-ups and commission for each one in a single dashboard.',
    },
    {
      icon: Wallet,
      title: 'Paid on the 1st, every month.',
      body: 'By UPI or bank transfer, with no minimum and a statement for every payout.',
    },
  ];
  return (
    <Reveal className="pk-sec fx-sec" labelledBy="partners-why">
      <SecHead
        id="partners-why"
        title="A good recommendation."
        highlight="A lasting income."
        sub="You help Shopify brands pick the right tools. We make it worth your while."
      />
      <div className="pk-value pk-bleed">
        <div className="fr-stage">
          <DitherCanvas tone="indigo" />
          <div className="fr-card pk-dash">
            <p className="pk-dash__title">
              One referral.
              <br />
              <span>Every payment after.</span>
            </p>
            <PartnerDashboardPreview plans={plans} />
          </div>
        </div>
        <ul className="pk-points">
          {points.map(({ icon: Icon, title, body }) => (
            <li key={title} className="pk-points__item">
              <Icon className="pk-points__icon" strokeWidth={1.8} aria-hidden />
              <div>
                <h3 className="pk-points__title">{title}</h3>
                <p className="pk-points__body">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

/* ——— Tier ladder ——— */
const TIER_TONES = ['sky', 'indigo', 'violet'] as const;

export function PartnerTierLadder() {
  const reduceMotion = useReducedMotion();
  const animate = !reduceMotion && !isPrerender();
  const maxBp = Math.max(...PARTNER_TIERS.map((t) => t.rateBp));
  return (
    <Reveal className="pk-sec fx-sec" labelledBy="partners-tiers">
      <SecHead
        id="partners-tiers"
        title="Bring more brands."
        highlight="Earn a higher rate."
        sub="Your rate rises with your paying clients and never goes down."
      />
      <ol className="pk-tiers fx-cells pk-bleed">
        {PARTNER_TIERS.map((t, i) => (
          <li key={t.minClients} className="pk-tiers__item">
            <div className="pk-tiers__track" aria-hidden>
              <motion.span
                className="pk-tiers__bar"
                style={{ height: `${Math.max(40, (t.rateBp / maxBp) * 100)}%`, originY: 1 }}
                initial={animate ? { scaleY: 0 } : false}
                whileInView={animate ? { scaleY: 1 } : undefined}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: i * 0.12, ease }}
              >
                <DitherCanvas tone={TIER_TONES[i]} />
              </motion.span>
            </div>
            <p className="pk-tiers__rate">{pct(t.rateBp)}</p>
            <p className="pk-tiers__range">{tierRangeLabel(i)}</p>
          </li>
        ))}
      </ol>
      <p className="pk-tiers__note">
        <Info size={14} aria-hidden />A client counts once their first payment clears the {PARTNER_HOLD_DAYS}-day check
        period. Your new rate applies to all your clients from then on.
      </p>
    </Reveal>
  );
}

/* ——— How it works ——— */
export function PartnerSteps() {
  const steps = [
    { title: 'Join free', body: 'Create a partner account. Your link is ready in minutes.' },
    {
      title: 'Share your link',
      body: `Send it to clients, add it to videos or proposals. Sign-ups within ${PARTNER_COOKIE_DAYS} days count.`,
    },
    {
      title: 'Get paid on the 1st',
      body: `Each payment clears a ${PARTNER_HOLD_DAYS}-day check, then lands in your UPI or bank.`,
    },
  ];
  return (
    <Reveal className="pk-sec fx-sec" labelledBy="partners-steps">
      <SecHead id="partners-steps" title="From first link" highlight="to first payout." />
      <ol className="fx-cells pk-bleed">
        {steps.map((s, i) => (
          <li key={s.title} className="fx-step">
            <span className="fx-step__num" aria-hidden>
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="fx-step__title">{s.title}</h3>
            <p className="fx-step__copy">{s.body}</p>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}

/* ——— Payouts ——— */
const shortDate = (d: Date) =>
  d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'UTC' });

export function PartnerPayouts({ plans }: { plans: CatalogPlan[] }) {
  const growth = plans.find((p) => p.slug === 'growth') ?? plans[0];
  const price = Number(inrAmountFromLabel(growth?.monthlyPriceLabel || '')) || 0;
  // Same sum as the calculator: commission is on the price before GST.
  const commission = monthlyCommission(1, price);
  // A fixed worked example: paid on 12 Nov, approved after the check period, paid out on the next 1st.
  const paid = new Date(Date.UTC(2026, 10, 12));
  const approved = new Date(paid.getTime() + PARTNER_HOLD_DAYS * 86400000);
  const payout = new Date(Date.UTC(approved.getUTCFullYear(), approved.getUTCMonth() + 1, 1));
  const timeline = [
    { when: shortDate(paid), what: `Client pays ${growth?.monthlyPriceLabel} for ${growth?.displayName}` },
    { when: 'Same day', what: `${formatInr(commission)} commission recorded` },
    { when: shortDate(approved), what: 'Approved after the check period' },
    { when: shortDate(payout), what: 'Paid to your UPI or bank' },
  ];
  const rules = [
    'Commission is on the amount before GST.',
    'Only paid plans earn. Free trials do not.',
    'TDS is deducted where the law requires it.',
    'Shopify app billing sign-ups are not covered yet.',
  ];
  return (
    <Reveal className="pk-sec fx-sec" id="payouts" labelledBy="partners-payouts">
      <SecHead id="partners-payouts" title="Clear money," highlight="on a clear date." />
      <div className="pk-pay pk-bleed">
        <ol className="pk-pay__timeline fx-cells fx-cells--4" aria-label="Example payout timeline">
          {timeline.map((t, i) => (
            <li key={t.what} className={i === timeline.length - 1 ? 'is-last' : undefined}>
              <span className="pk-pay__when">{t.when}</span>
              <span className="pk-pay__what">{t.what}</span>
            </li>
          ))}
        </ol>
        <ul className="pk-pay__rules">
          {rules.map((r) => (
            <li key={r}>
              <Check aria-hidden />
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
