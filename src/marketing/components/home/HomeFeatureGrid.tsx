import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HOME_FEATURES, type HomeFeature } from '../../data/homeShowcase';
import DitherCanvas from '../effects/DitherCanvas';
import DemoPixelTrackingUi from './demo/DemoPixelTrackingUi';
import LoopVideo from './LoopVideo';

function FeatureVisual({ feature }: { feature: HomeFeature }) {
  if (feature.kind === 'pixel') return <DemoPixelTrackingUi />;
  if (feature.kind === 'image') {
    return (
      <img src={feature.src} alt={feature.title} width={1400} height={787} loading="lazy" decoding="async" />
    );
  }
  return (
    <LoopVideo
      // 720p file: sharp at card width, a fraction of the 1080p download.
      src={feature.video.mobileSrc ?? feature.video.src}
      poster={`/marketing/hero/${feature.poster}-720.webp`}
      label={`${feature.title} demo`}
      endAt={feature.endAt}
    />
  );
}

export default function HomeFeatureGrid() {
  return (
    <section className="hp-section hp-section--soft" aria-labelledby="hp-features-title">
      <div className="hp-frame">
        <header className="hp-head">
          <div>
            <h2 id="hp-features-title" className="hp-h2">
              Every step from first visit to repeat order.
            </h2>
            <p className="hp-sub">Start with one journey. Add more when you need them.</p>
          </div>
          <Link to="/features" className="hp-link">
            See all features <ArrowRight aria-hidden />
          </Link>
        </header>
        <div className="hp-grid">
          {HOME_FEATURES.map((feature) => (
            <article
              key={feature.id}
              className={`hp-card${feature.kind === 'pixel' ? ' hp-card--wide' : ''}`}
              data-tone={feature.tone}
            >
              <div className="hp-card__copy">
                <h3 className="hp-h3">{feature.title}</h3>
                <p className="hp-card__body">{feature.body}</p>
                <Link to={feature.href} className="hp-link">
                  {feature.linkLabel} <ArrowRight aria-hidden />
                </Link>
              </div>
              <div className="hp-card__visual">
                <DitherCanvas tone={feature.tone} />
                <div className="hp-card__screen">
                  <FeatureVisual feature={feature} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
