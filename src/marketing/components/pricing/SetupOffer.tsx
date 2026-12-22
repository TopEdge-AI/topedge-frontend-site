import { SETUP_OFFER } from '../../data/setupOffer';

/** Under the plans on /pricing: our team does the first setup, at no charge. */
export default function SetupOffer() {
  return (
    <section className="mkt-setup" aria-labelledby="free-setup" data-section="pricing-free-setup">
      <div className="mkt-setup__head">
        <h2 id="free-setup" className="mkt-setup__title">
          End-to-end setup, <span>done for you</span>
        </h2>
        <p className="mkt-setup__price">
          <b>Free</b>
          <s>
            <span className="sr-only">Usual price </span>
            {SETUP_OFFER.price}
          </s>
          <span>one-time, on every plan</span>
        </p>
      </div>
      <ol className="mkt-setup__steps">
        {SETUP_OFFER.steps.map((s) => (
          <li key={s.title}>
            <img src={s.icon} alt="" aria-hidden="true" width={48} height={48} loading="lazy" decoding="async" />
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
