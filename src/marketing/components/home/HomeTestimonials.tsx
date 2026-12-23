import ProofWall from '../ProofWall';
import ProofBadges from '../ProofBadges';

/** Home testimonials: the same review wall as /customers and /pricing. */
export default function HomeTestimonials() {
  return (
    <ProofWall
      title="Trusted by founders"
      highlight="we work with"
      sub="Published reviews, word for word, beside the brands that use TopEdge AI."
    >
      <ProofBadges compact />
    </ProofWall>
  );
}
