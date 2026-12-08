import { Check } from 'lucide-react';
import PricingSectionHead from './PricingSectionHead';
import groups from '../../data/includedFeatures.json';

/** Feature list under the plans. /lp/suite draws the same JSON (generate-landing-pages.mjs). */
export default function IncludedFeatures() {
  return (
    <section className="mkt-included fx-sec" aria-label="Included on every plan" data-section="pricing-included">
      <PricingSectionHead
        className="mkt-included__head"
        title="Included"
        highlight="on every plan"
        sub="Only the volume and a few journey powers change by plan."
      />
      <div className="mkt-included__card">
        <div className="mkt-included__grid fx-cells">
          {groups.map((group) => (
            <div key={group.title} className="mkt-included__col">
              <p className="mkt-included__col-title">{group.title}</p>
              <ul>
                {group.items.map((item) => {
                  const { name, note } = typeof item === 'string' ? { name: item, note: '' } : item;
                  return (
                    <li key={name}>
                      <span className="mkt-included__mark" aria-hidden>
                        <Check size={11} strokeWidth={2.5} />
                      </span>
                      <span>{note ? `${name} (${note})` : name}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
