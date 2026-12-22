import { CRM_BENTO } from '../../data/homeFeatureMedia';

const TILES = [CRM_BENTO.orders, CRM_BENTO.profiles, CRM_BENTO.stock];

/** Orders, profiles and stock beside the chat. */
export default function HomeCrmSurface() {
  return (
    <section className="hp-section hp-section--soft" aria-labelledby="hp-crm-title" data-section="home-crm">
      <div className="hp-frame">
        <header className="hp-head hp-head--center">
          <h2 id="hp-crm-title" className="hp-h2">
            Orders, customers and stock, <span>beside every chat</span>
          </h2>
          <p className="hp-sub">Nobody opens Shopify admin to answer a customer.</p>
        </header>
        <div className="hp-crm__tiles">
          {TILES.map((tile) => (
            <article key={tile.id} className="hp-crm__tile">
              <img
                src={tile.image}
                alt={`TopEdge AI ${tile.titleLead} ${tile.titleAccent} product screenshot`}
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
