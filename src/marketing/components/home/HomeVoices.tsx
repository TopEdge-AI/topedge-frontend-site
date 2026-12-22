import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { testimonials } from '../../data/home';

export default function HomeVoices() {
  return (
    <section className="hp-section" aria-labelledby="hp-voices-title">
      <div className="hp-frame">
        <header className="hp-head">
          <div>
            <h2 id="hp-voices-title" className="hp-h2">
              Founders who run on TopEdge.
            </h2>
            <p className="hp-sub">Cart recovery, COD and the inbox, in their words.</p>
          </div>
          <Link to="/customers" className="hp-link">
            Meet our customers <ArrowRight aria-hidden />
          </Link>
        </header>
        <div className="hp-voices">
          {testimonials.map((t) => (
            <figure key={t.name} className="hp-voice">
              <img
                src={t.brandLogo.replace('delitech.png', 'delitech-white.png')}
                alt={t.brandLogoAlt}
                width={120}
                height={32}
                loading="lazy"
                decoding="async"
              />
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <strong>{t.name}</strong>
                <span>{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
