import { HOME_FACTS } from '../../data/homeShowcase';

const LOGOS = [
  { name: 'Delitech Smart Home', src: '/trust/delitech-white.png', width: 530, height: 131 },
  { name: 'Apex Light', src: '/trust/apex-white.png', width: 444, height: 184 },
  { name: 'code CLINIC', src: '/trust/codeclinic-white.png', width: 378, height: 137 },
  { name: 'Choice Salon', src: '/trust/choicesalon-white.png', width: 217, height: 113 },
];

export default function HomeProof() {
  return (
    <section className="hp-proof" aria-label="TopEdge at a glance">
      <dl className="hp-proof__facts">
        {HOME_FACTS.map((fact) => (
          <div key={fact.label} className="hp-proof__fact">
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
      <div className="hp-frame hp-proof__logos">
        <p>Trusted by</p>
        <ul>
          {LOGOS.map((logo) => (
            <li key={logo.name}>
              <img
                src={logo.src}
                alt={logo.name}
                width={logo.width}
                height={logo.height}
                loading="lazy"
                decoding="async"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
