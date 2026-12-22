import { Link } from 'react-router-dom';
import { FEATURE_VIDEOS } from '../../data/homeFeatureMedia';
import DitherCanvas from '../effects/DitherCanvas';
import LoopVideo from './LoopVideo';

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
          <div className="hp-cta__backdrop" aria-hidden>
            <DitherCanvas tone="ink" shape="side" interactive />
          </div>
          <div className="hp-cta__copy">
            <h2 id="hp-cta-title" className="hp-h2">
              Start your free trial.
            </h2>
            <p>Connect your store today and publish your first recovery journey.</p>
            <div className="hp-cta__actions">
              <Link to="/signup" className="hp-btn hp-btn--lg hp-btn--white">
                Start free trial
              </Link>
              <Link to="/pricing" className="hp-btn hp-btn--lg hp-btn--ghost">
                See pricing
              </Link>
            </div>
          </div>
          <div className="hp-cta__screen">
            <LoopVideo
              src={FEATURE_VIDEOS.cart.mobileSrc ?? FEATURE_VIDEOS.cart.src}
              poster="/marketing/hero/cart-recovery-720.webp"
              label="Building a cart recovery journey in TopEdge"
            />
          </div>
          <ol className="hp-cta__steps">
            {STEPS.map((step, i) => (
              <li key={step.title}>
                <span className="hp-cta__num" aria-hidden>
                  {i + 1}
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
