import '../../styles/trust-brands.css';
import brands from '../../data/trustBrands.json';

/**
 * Customer logo strip. Owner, 7 Dec 2026: the logos from the printed letter, in
 * their own colours, always moving, and never linking out. The list is shared
 * with the landing pages (src/marketing/data/trustBrands.json).
 */
export default function HomeTrust({ onStage = false }: { onStage?: boolean }) {
  // The extra copy only gives the CSS loop something to scroll into (one copy of the
  // fourteen logos is wider than the strip). It is hidden from readers and crawlers so
  // no name is read twice.
  const track = [...brands, ...brands];

  return (
    <div
      className={`home-trust-logos home-trust-logos--brands${onStage ? ' home-trust-logos--on-stage' : ''}`}
      aria-label="Trusted by merchants"
    >
      <p className="home-trust-logos__label">Trusted by</p>
      <div className="home-trust-logos__viewport">
        <div className="home-trust-logos__track">
          {track.map((b, i) => {
            const clone = i >= brands.length;
            return (
              <span key={`${b.name}-${i}`} className="home-trust-logos__item" aria-hidden={clone || undefined}>
                <img src={b.src} alt={b.name} width={b.w} height={112} loading="lazy" decoding="async" />
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
