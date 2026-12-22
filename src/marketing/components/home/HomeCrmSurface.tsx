import DitherCanvas from '../effects/DitherCanvas';
import { CRM_BENTO } from '../../data/homeFeatureMedia';

const TILES = [CRM_BENTO.orders, CRM_BENTO.profiles, CRM_BENTO.stock];

/** Dashboard overview, then orders, profiles and stock. */
export default function HomeCrmSurface() {
  return (
    <section className="hp-section hp-section--soft" aria-labelledby="hp-crm-title">
      <div className="hp-frame">
        <header className="hp-head">
          <div>
            <h2 id="hp-crm-title" className="hp-h2">
              Your whole store in one workspace.
            </h2>
            <p className="hp-sub">Orders, profiles and stock sit next to every conversation.</p>
          </div>
        </header>
        <div className="hp-crm__shot">
          <DitherCanvas tone="indigo" />
          <img
            src="/herooo-immage-1600.webp?v=3"
            srcSet="/herooo-immage-800.webp?v=3 800w, /herooo-immage-1200.webp?v=3 1200w, /herooo-immage-1600.webp?v=3 1600w, /herooo-immage-2400.webp?v=3 2398w"
            sizes="(max-width: 1240px) 90vw, 1080px"
            alt="TopEdge dashboard with sales, orders and top products"
            width={1600}
            height={809}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="hp-crm__tiles">
          {TILES.map((tile) => (
            <article key={tile.id} className="hp-crm__tile">
              <img
                src={tile.image}
                alt={`TopEdge ${tile.titleLead} ${tile.titleAccent} screen`}
                width={1400}
                height={1400}
                loading="lazy"
                decoding="async"
              />
              <h3 className="hp-h3">
                {tile.titleLead} {tile.titleAccent}
              </h3>
              <p className="hp-card__body">{tile.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
