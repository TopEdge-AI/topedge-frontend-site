import { HOME_PHONE } from '../../data/phoneScenarios';
import PhoneScenarios from '../phone/PhoneScenarios';
import BrandName from './BrandName';

export default function HomePhone() {
  return (
    <section className="hp-section" aria-labelledby="hp-phone-title" data-section="home-phone">
      <div className="hp-frame">
        <header className="hp-head hp-head--center">
          <h2 id="hp-phone-title" className="hp-h2 hp-h2--lg">
            What your shopper sees on <BrandName platform="whatsapp">WhatsApp</BrandName>
          </h2>
          <p className="hp-sub">One shopper, one shirt, from the first hello to the next order.</p>
        </header>
        <PhoneScenarios name="home" scenarios={HOME_PHONE} />
      </div>
    </section>
  );
}
