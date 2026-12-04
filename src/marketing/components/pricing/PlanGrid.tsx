import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Gauge, Rocket, Sparkles, TrendingUp, type LucideIcon } from 'lucide-react';
import {
  CatalogPlan,
  BillingCycle,
  TRIAL,
  dispatchLabel,
  marketingSignupPath,
  planBlurb,
  planFeatureKicker,
  planPricing,
} from '../../lib/billingCatalog';
import PriceRoll from './PriceRoll';

/**
 * The plan block on /pricing.
 *
 * Rebuilt 3 Dec 2026. What changed and why:
 *
 * 1. The free trial left the grid. Four equal cells made every one of them too
 *    narrow for the price to carry the card, and the trial is not a fourth
 *    plan: it is the way into the three. It is now the row above them, which
 *    reads in one line and gives each plan a third of the width.
 * 2. Limits are rows of label and value, not a tick list. "Journey Branch" with
 *    "Not on Launch" beside it answers the question a tick cannot: what do I
 *    lose by going down a plan. The gate stays in text, never in an icon, so a
 *    crawler or an AI engine cannot read a locked row as included.
 * 3. The price says what it includes. INR plan prices carry 18% GST, so every
 *    card says so under the figure instead of leaving it to a footnote.
 */

type LimitRow = { label: string; value: string; locked?: boolean };

function planLimits(plan: CatalogPlan): LimitRow[] {
  const f = plan.features;
  const gate = (label: string, on: boolean): LimitRow =>
    on
      ? { label, value: 'Included' }
      : { label, value: `Not on ${plan.displayName}`, locked: true };
  return [
    {
      label: 'Orders a month',
      value: Number(plan.ordersPerCycle).toLocaleString('en-IN'),
    },
    {
      label: 'Campaign and email sends',
      value: Number(plan.campaignEmailSendsPerCycle).toLocaleString('en-IN'),
    },
    gate('Journey Branch', !!f.journeyBranch),
    gate('COD to prepaid', !!f.journeyCodPrepaid),
    { label: 'Send priority', value: dispatchLabel(f.dispatchPriority) },
  ];
}

/**
 * The headline figure is the rate you pay per month on the selected cycle, so
 * "a month" alone misstates a yearly or quarterly plan. Five separate AI runs
 * (2026-09-30) quoted the yearly rate as the month-to-month price; see
 * seo-audit/ TE-002. Prices include 18% GST (owner, 25 Nov 2026).
 */
function periodLabel(cycle: BillingCycle) {
  if (cycle === 'yearly') return 'a month, billed yearly, GST included';
  if (cycle === 'quarterly') return 'a month, billed quarterly, GST included';
  return 'a month, GST included';
}

function PerDayBadge({ label, replayKey }: { label?: string | null; replayKey: string }) {
  if (!label) return null;
  const amount = String(label)
    .replace(/^\s*~/, '')
    .replace(/\s*\/\s*day\s*$/i, '')
    .trim();
  if (!amount) return null;
  return (
    <span className="mkt-plan__day">
      <PriceRoll value={`~${amount}`} size="xs" replayKey={replayKey} />
      <span className="mkt-plan__day-suffix">a day</span>
    </span>
  );
}

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * One mark per plan on its button, so the three actions read apart at a
 * glance instead of being three identical pills with different words.
 * The arrow is the same on all three: it says where the button goes.
 */
const PLAN_ICON: Record<string, LucideIcon> = {
  trial: Sparkles,
  launch: Rocket,
  growth: TrendingUp,
  scale: Gauge,
};

function CtaFace({ slug, label }: { slug: string; label: string }) {
  const Icon = PLAN_ICON[slug] || Sparkles;
  return (
    <>
      <span className="mkt-plan__cta-icon" aria-hidden>
        <Icon size={15} strokeWidth={2} />
      </span>
      <span className="mkt-plan__cta-label">{label}</span>
      <span className="mkt-plan__cta-arrow" aria-hidden>
        <ArrowRight size={15} strokeWidth={2.2} />
      </span>
    </>
  );
}

function PlanLimits({ kicker, rows }: { kicker: string; rows: LimitRow[] }) {
  return (
    <div className="mkt-plan__features">
      {/* The catalog writes the kicker as a lead-in to a list: "Core limits:",
          "Everything in Launch, plus:". These are rows in a table now, so it is
          a heading: the trailing "plus" and the colon go. */}
      <p className="mkt-plan__kicker">
        {kicker.replace(/,?\s*plus\s*:?\s*$/i, '').replace(/\s*:\s*$/, '')}
      </p>
      <ul className="mkt-plan__meters">
        {rows.map((row) => (
          <li key={row.label} className={row.locked ? 'is-locked' : undefined}>
            <span className="mkt-plan__meter-label">{row.label}</span>
            <span className="mkt-plan__meter-value">{row.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The trial, as the row above the plans.
 *
 * `compact` keeps the old card shape for the teaser grid other pages render.
 */
export function TrialCard({ compact = false }: { compact?: boolean }) {
  const reduceMotion = useReducedMotion();
  const signupTo = marketingSignupPath();
  const facts = [
    `${TRIAL.days} days free`,
    `${TRIAL.orders} orders`,
    `${TRIAL.sends} campaign and email sends`,
    'No card on this site',
    'Pay later in the dashboard',
  ];

  if (compact) {
    return (
      <Link to="/pricing" className="mkt-plan mkt-plan--trial mkt-plan--teaser">
        <div className="mkt-plan__shell">
          <div className="mkt-plan__panel">
            <div className="mkt-plan__title-row">
              <h2 className="mkt-plan__name">Free trial</h2>
              <span className="mkt-plan__badge mkt-plan__badge--trial">No card here</span>
            </div>
            <div className="mkt-plan__price-row">
              <p className="mkt-plan__price">
                <PriceRoll value="₹0" suffix="" size="lg" replayKey="trial" />
              </p>
              <span className="mkt-plan__period">{TRIAL.days} days</span>
            </div>
            <p className="mkt-plan__blurb">{planBlurb('trial')}</p>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <motion.section
      className="mkt-trialrow"
      aria-label="Free trial"
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4, ease }}
    >
      <div className="mkt-trialrow__lead">
        <div className="mkt-trialrow__title-row">
          <h2 className="mkt-plan__name mkt-trialrow__name">Free trial</h2>
          <span className="mkt-trialrow__badge">No card on this site</span>
        </div>
        <p className="mkt-trialrow__blurb">{planBlurb('trial')}</p>
      </div>
      <ul className="mkt-trialrow__facts">
        {facts.map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </ul>
      <Link
        className="mkt-trialrow__cta"
        to={signupTo}
        data-cta-id="pricing.plan.trial"
        data-plan="trial"
      >
        <CtaFace slug="trial" label="Start free trial" />
      </Link>
    </motion.section>
  );
}

function PlanCard({
  plan,
  cycle,
  delay,
  compact,
}: {
  plan: CatalogPlan;
  cycle: BillingCycle;
  delay: number;
  compact: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const pricing = planPricing(plan, cycle);
  const limits = planLimits(plan);
  const emphasized = !!plan.emphasis;
  const slug = plan.slug;
  const signupTo = marketingSignupPath({ plan: slug, cycle });
  const className = `mkt-plan mkt-plan--${slug}${emphasized ? ' mkt-plan--emphasis' : ''}${
    compact ? ' mkt-plan--teaser' : ''
  }`;

  const panel = (
    <div className="mkt-plan__panel">
      <div className="mkt-plan__title-row">
        <h2 className="mkt-plan__name">{plan.displayName} Plan</h2>
        {emphasized ? <span className="mkt-plan__badge">Most popular</span> : null}
      </div>
      <div className="mkt-plan__price-row">
        <p className="mkt-plan__price">
          <PriceRoll
            value={pricing.effectiveMonthlyLabel}
            suffix=""
            size="lg"
            replayKey={`${slug}-${cycle}`}
          />
        </p>
        <span className="mkt-plan__period">{periodLabel(cycle)}</span>
      </div>
      {pricing.showPerDay || cycle === 'monthly' ? (
        <PerDayBadge label={pricing.perDayLabel} replayKey={`${slug}-${cycle}-day`} />
      ) : null}
      <p className="mkt-plan__blurb">{planBlurb(slug)}</p>
      {!compact ? (
        <Link
          className={`mkt-plan__cta${emphasized ? ' mkt-plan__cta--solid' : ' mkt-plan__cta--ghost'}`}
          to={signupTo}
          data-cta-id={`pricing.plan.${slug}`}
          data-plan={slug}
        >
          <CtaFace slug={slug} label={`Choose ${plan.displayName}`} />
        </Link>
      ) : null}
    </div>
  );

  if (compact) {
    return (
      <Link to="/pricing" className={className}>
        <div className="mkt-plan__shell">{panel}</div>
      </Link>
    );
  }

  return (
    <motion.article
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.42, delay, ease }}
    >
      <div className="mkt-plan__shell">
        {panel}
        <PlanLimits kicker={planFeatureKicker(slug)} rows={limits} />
      </div>
    </motion.article>
  );
}

export default function PlanGrid({
  plans,
  cycle,
  compact = false,
}: {
  plans: CatalogPlan[];
  cycle: BillingCycle;
  compact?: boolean;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={`mkt-plans-wrap${compact ? ' mkt-plans-wrap--teaser' : ''}`}>
      {!compact ? <TrialCard /> : null}
      <div className="mkt-plans">
        {compact ? <TrialCard compact /> : null}
        {plans.map((plan, index) => (
          <PlanCard
            key={plan.slug}
            plan={plan}
            cycle={cycle}
            compact={compact}
            delay={reduceMotion ? 0 : (compact ? index : index + 1) * 0.06}
          />
        ))}
      </div>
    </div>
  );
}
