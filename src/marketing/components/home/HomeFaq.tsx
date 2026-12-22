import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { faqs } from '../../data/home';

/** Always-open Q&A: must match the homepage FAQPage schema word for word. */
export default function HomeFaq() {
  return (
    <section className="hp-section hp-faq" aria-labelledby="hp-faq-title">
      <div className="hp-frame">
        <header className="hp-head">
          <div>
            <h2 id="hp-faq-title" className="hp-h2">
              Common questions.
            </h2>
            <p className="hp-sub">Setup, billing and what TopEdge automates on WhatsApp.</p>
          </div>
        </header>
        <div className="hp-faq__grid">
          {faqs.map((f) => (
            <div key={f.question} className="hp-faq__item">
              <h3>{f.question}</h3>
              <p>{f.answer}</p>
            </div>
          ))}
          <div className="hp-faq__item">
            <p className="hp-faq__more">Something else?</p>
            <p>Tell us about your store and our team will reply.</p>
            <Link to="/contact" className="hp-link">
              Talk to our team <ArrowRight aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
