import DitherCanvas from '../effects/DitherCanvas';
import PhoneScenarios from '../phone/PhoneScenarios';
import { PAGE_PHONE } from '../../data/phoneScenarios';

type Peer = { name: string; logo: string };
type DuelRow = { label: string; topedge: string; competitor: string };

/** The three rows people ask about first: the plan, the message rate, the trial. Same text as the price table below. */
function headlineRows(rows: DuelRow[]): DuelRow[] {
  const message = rows.find((r) => /marketing message|message rate|message fees|markup/i.test(r.label));
  const trial = rows.find((r) => /trial|free option|trying/i.test(r.label));
  return [...new Set([rows[0], message, trial])].filter((r): r is DuelRow => Boolean(r));
}

/** The short answer on the living dither: the verdict, and for a two-way board the first three facts face to face. */
export function CompareAnswer({
  title,
  verdict,
  peers,
  rows,
}: {
  title: string;
  verdict: string;
  peers: Peer[];
  rows?: DuelRow[];
}) {
  return (
    <section className="mkt-cmp__stage fx-row" aria-labelledby="cmp-answer">
      <DitherCanvas tone="violet" interactive />
      <div className={`mkt-cmp__answer${rows ? ' has-duel' : ''}`}>
        <div className="mkt-cmp__answer-copy">
          <span className="mkt-cmp__answer-logos" aria-hidden>
            {[{ name: 'TopEdge AI', logo: '/logo.png' }, ...peers].map((p) => (
              <img key={p.name} src={p.logo} alt="" aria-hidden="true" width={44} height={44} decoding="async" />
            ))}
          </span>
          <h2 id="cmp-answer" className="mkt-cmp__answer-label">
            {title}
          </h2>
          <p>{verdict}</p>
        </div>
        {rows ? (
          <dl className="mkt-cmp__duo">
            {headlineRows(rows).map((r) => (
              <div key={r.label} className="mkt-cmp__duo-row">
                <dt>{r.label}</dt>
                <dd className="is-te">
                  <span>TopEdge AI</span>
                  {r.topedge}
                </dd>
                <dd>
                  <span>{peers[0].name}</span>
                  {r.competitor}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </section>
  );
}

/** A break from the tables: the COD chat this whole comparison is about, played on a phone. */
export function ComparePhone() {
  return (
    <section className="mkt-cmp__phone fx-row" aria-labelledby="cmp-phone">
      <div className="mkt-cmp__block-head fx-head">
        <h2 id="cmp-phone" className="fx-head__title">
          What your shopper sees <span className="mkt-cmp__hl">on WhatsApp</span>
        </h2>
      </div>
      <PhoneScenarios name="compare" scenarios={PAGE_PHONE['cod-confirmation']!} />
    </section>
  );
}
