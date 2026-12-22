import { Link } from 'react-router-dom';
import { PAGE_FILMS } from '../../data/homeFeatureMedia';
import DitherCanvas from '../effects/DitherCanvas';
import BrandName from './BrandName';
import LoopFilm from './LoopFilm';

const STEPS = [
  { title: 'Connect Shopify', note: 'OAuth, no code' },
  { title: 'Connect WhatsApp', note: 'Meta Cloud API' },
  { title: 'Approve templates', note: 'Nothing sends without you' },
  { title: 'Publish a journey', note: 'Cart recovery or COD' },
];

export default function HomeClose() {
  return (
    <section className="hp-section hp-cta" aria-labelledby="hp-cta-title" data-section="cta-band">
      <div className="hp-frame hp-cta__frame">
        <div className="hp-cta__card">
          <div className="hp-cta__backdrop" aria-hidden>
            <DitherCanvas tone="ink" shape="side" interactive />
          </div>
          <div className="hp-cta__copy">
            <h2 id="hp-cta-title" className="hp-h2">
              Recover more carts with TopEdge AI on <BrandName platform="whatsapp">WhatsApp</BrandName>
            </h2>
            <p>
              Start a 14-day free trial, connect Shopify in about 30 minutes, and send once Meta
              approves your templates.
            </p>
            <div className="hp-cta__actions">
              <Link to="/signup" className="hp-btn hp-btn--lg hp-btn--white" data-cta-id="cta_band.primary">
                Start free
              </Link>
              <Link to="/pricing" className="hp-btn hp-btn--lg hp-btn--ghost" data-cta-id="cta_band.secondary">
                See pricing
              </Link>
            </div>
          </div>
          <div className="hp-cta__screen">
            <LoopFilm film={PAGE_FILMS.journeys} title="A WhatsApp cart recovery journey" />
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
