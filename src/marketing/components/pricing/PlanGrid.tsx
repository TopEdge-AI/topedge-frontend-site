import { useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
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
import { SETUP_OFFER } from '../../data/setupOffer';
import SetupOffer from './SetupOffer';
import CycleToggle from './CycleToggle';
import PriceRoll from './PriceRoll';

/**
 * The plan block on /pricing: one white window holding the order slider, the
 * three plans and the free trial.
 *
 * - The slider's three thirds sit over the three plan cells, so dragging it
 *   points at the plan that holds that many orders.
 * - Limits are rows of label and value, not a tick list: "Journey Branch" with
 *   "Not on Launch" beside it says what you lose by going down a plan. The gate
 *   stays in text, so a crawler cannot read a locked row as included.
 * - INR prices carry 18% GST, so every card says so under the figure.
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

/**
 * One mark per plan on its button, so the three actions read apart at a
 * glance instead of being three identical pills with different words.
 * The arrow is the same on all three: it says where the button goes.
 */
const PLAN_ICON: Record<string, LucideIcon> = {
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

/** Slider position (0 to 300) to orders a month: each plan owns one third of the track. */
function ordersAt(position: number, plans: CatalogPlan[]) {
  const index = Math.min(Math.max(Math.ceil(position / 100) - 1, 0), plans.length - 1);
  const floor = index ? plans[index - 1].ordersPerCycle : 0;
  const orders = floor + ((position - index * 100) / 100) * (plans[index].ordersPerCycle - floor);
  return { index, orders: Math.max(Math.round(orders / 10) * 10, 10).toLocaleString('en-IN') };
}

function TrialRow() {
  const facts = [
    `${TRIAL.days} days free`,
    `${TRIAL.orders} orders`,
    `${TRIAL.sends} campaign and email sends`,
    'No card on this site',
    'Pay later in the dashboard',
  ];

  return (
    <section className="mkt-trialrow" aria-label="Free trial">
      <div>
        <h2 className="mkt-trialrow__name">Free trial</h2>
        <p className="mkt-trialrow__blurb">{planBlurb('trial')}</p>
      </div>
      <ul className="mkt-trialrow__facts">
        {facts.map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </ul>
      <Link
        className="mkt-btn-primary"
        to={marketingSignupPath()}
        data-cta-id="pricing.plan.trial"
        data-plan="trial"
      >
        Start free trial
      </Link>
    </section>
  );
}

function PlanCard({ plan, cycle, fits }: { plan: CatalogPlan; cycle: BillingCycle; fits?: string }) {
  const pricing = planPricing(plan, cycle);
  const slug = plan.slug;

  return (
    <article id={`plan-${slug}`} className={`mkt-plan mkt-plan--${slug}`} data-fits={fits ? '' : undefined}>
      <p className="mkt-plan__fits" aria-hidden>
        {fits ? `Fits ${fits} orders` : ''}
      </p>
      <div className="mkt-plan__title-row">
        <h2 className="mkt-plan__name">{plan.displayName} Plan</h2>
        {plan.emphasis ? <span className="mkt-plan__badge">Most popular</span> : null}
      </div>
      <p className="mkt-plan__price">
        <PriceRoll value={pricing.effectiveMonthlyLabel} suffix="" size="lg" replayKey={`${slug}-${cycle}`} />
      </p>
      <p className="mkt-plan__period">{periodLabel(cycle)}</p>
      {pricing.showPerDay || cycle === 'monthly' ? (
        <PerDayBadge label={pricing.perDayLabel} replayKey={`${slug}-${cycle}-day`} />
      ) : null}
      <p className="mkt-plan__blurb">{planBlurb(slug)}</p>
      <Link
        className="mkt-plan__cta"
        to={marketingSignupPath({ plan: slug, cycle })}
        data-cta-id={`pricing.plan.${slug}`}
        data-plan={slug}
      >
        <CtaFace slug={slug} label={`Choose ${plan.displayName}`} />
      </Link>
      <p className="mkt-plan__setup">
        End-to-end setup <s>{SETUP_OFFER.price}</s> <b>Free</b>
      </p>
      <PlanLimits kicker={planFeatureKicker(slug)} rows={planLimits(plan)} />
    </article>
  );
}

export default function PlanGrid({
  plans,
  cycle,
  onCycle,
  footnote,
}: {
  plans: CatalogPlan[];
  cycle: BillingCycle;
  onCycle: (cycle: BillingCycle) => void;
  footnote?: ReactNode;
}) {
  const [position, setPosition] = useState(143);
  const { index, orders } = ordersAt(position, plans);

  return (
    <div className="mkt-planwin">
      <div className="mkt-sizer">
        <label className="mkt-sizer__label" htmlFor="orders-a-month">
          <span>Orders you ship a month</span>
          <b>{orders}</b>
        </label>
        <CycleToggle value={cycle} onChange={onCycle} />
        <div className="mkt-sizer__track">
          <input
            id="orders-a-month"
            className="fr-range"
            type="range"
            min={5}
            max={plans.length * 100}
            value={position}
            aria-valuetext={`${orders} orders, fits the ${plans[index].displayName} Plan`}
            style={{ '--at': `${((position - 5) / (plans.length * 100 - 5)) * 100}%` } as CSSProperties}
            onChange={(e) => setPosition(Number(e.target.value))}
          />
          <div className="mkt-sizer__marks" aria-hidden>
            {plans.map((plan) => (
              <span key={plan.slug}>{plan.ordersPerCycle.toLocaleString('en-IN')}</span>
            ))}
          </div>
        </div>
        <a className="mkt-sizer__pick" href={`#plan-${plans[index].slug}`}>
          {plans[index].displayName} Plan <span>{planPricing(plans[index], cycle).effectiveMonthlyLabel} a month</span>
        </a>
      </div>
      <div className="mkt-plans" id="plans" role="tabpanel" aria-labelledby={`mkt-cycle-tab-${cycle}`}>
        {plans.map((plan, i) => (
          <PlanCard key={plan.slug} plan={plan} cycle={cycle} fits={i === index ? orders : undefined} />
        ))}
      </div>
      <SetupOffer />
      <TrialRow />
      {footnote ? <div className="mkt-pricing__footnote">{footnote}</div> : null}
    </div>
  );
}
