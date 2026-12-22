import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';

const STEPS = [
  { title: 'Connect Shopify', note: 'OAuth, no code' },
  { title: 'Connect WhatsApp', note: 'Meta Cloud API' },
  { title: 'Approve templates', note: 'Nothing sends without you' },
  { title: 'Publish your first journey', note: 'Cart recovery or COD' },
];

export default function HomeClose() {
  return (
    <section className="hp-section hp-cta" aria-labelledby="hp-cta-title">
      <div className="hp-frame hp-cta__frame">
        <div className="hp-cta__card">
          <div className="hp-cta__copy">
            <h2 id="hp-cta-title" className="hp-h2">
              Start your free trial.
            </h2>
            <p>Connect your store today and publish your first recovery journey.</p>
            <div className="hp-cta__actions">
              <Link to="/signup" className="hp-btn hp-btn--white">
                Start free trial
              </Link>
              <Link to="/pricing" className="hp-btn hp-btn--ghost">
                See pricing
              </Link>
            </div>
          </div>
          <ol className="hp-cta__steps">
            {STEPS.map((step) => (
              <li key={step.title}>
                <span className="hp-cta__tick" aria-hidden>
                  <Check />
                </span>
                <strong>{step.title}</strong>
                <span>{step.note}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
