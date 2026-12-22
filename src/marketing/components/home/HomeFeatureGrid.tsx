import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HOME_FEATURES } from '../../data/homeShowcase';
import DitherCanvas from '../effects/DitherCanvas';
import BrandName from './BrandName';
import LoopFilm from './LoopFilm';

export default function HomeFeatureGrid() {
  return (
    <section className="hp-section hp-section--soft" aria-labelledby="hp-features-title" data-section="home-feature-bento">
      <div className="hp-frame">
        <header className="hp-head">
          <h2 id="hp-features-title" className="hp-h2">
            And the rest of your <BrandName platform="shopify">Shopify</BrandName> sale, <span>handled</span>
          </h2>
          <Link to="/features" className="hp-link">
            See all features <ArrowRight aria-hidden />
          </Link>
        </header>
        <div className="hp-grid">
          {HOME_FEATURES.map((feature) => (
            <article key={feature.id} className="hp-card" data-tone={feature.tone} data-section={`home-feature-${feature.id}`}>
              <div className="hp-card__copy">
                <h3 className="hp-h3">{feature.title}</h3>
                <p className="hp-card__body">{feature.body}</p>
                <Link to={feature.href} className="hp-link">
                  {feature.cta} <ArrowRight aria-hidden />
                </Link>
              </div>
              <div className="hp-card__visual">
                <DitherCanvas tone={feature.tone} />
                <LoopFilm film={feature.film} title={feature.title} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
