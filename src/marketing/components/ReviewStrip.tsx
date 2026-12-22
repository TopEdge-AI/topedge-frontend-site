import raw from '../data/socialProof.json';
import { TRUSTPILOT_QUOTES } from '../data/socialProof';
import { ProductHuntMark } from './ProductHuntProof';
import '../styles/review-strip.css';

const TRUSTPILOT_STAR = 'M12 1.6l3.1 7.2 7.8.6-5.9 5.1 1.8 7.6L12 18l-6.8 4.1 1.8-7.6L1.1 9.4l7.8-.6z';

/** Verbatim published reviews. Only the ones short enough to show whole: a review is never cut. */
const REVIEWS = [
  ...raw.reviews,
  ...TRUSTPILOT_QUOTES.map((quote) => ({ ...quote, source: 'trustpilot' })),
].filter((review) => review.text.length < 230);

/** A row of real reviews that drifts past. Pauses under the pointer; scrolls by hand when motion is off. */
export default function ReviewStrip() {
  return (
    <div className="rs" role="group" aria-label="Published reviews" tabIndex={0}>
      <div className="rs-track">
        {[...REVIEWS, ...REVIEWS].map((review, i) => (
          <figure key={i} className="rs-card" aria-hidden={i >= REVIEWS.length || undefined}>
            <blockquote>{review.text}</blockquote>
            <figcaption>
              <b>{review.author}</b>
              <span>
                {review.source === 'productHunt' ? (
                  <>
                    <ProductHuntMark size={16} /> Product Hunt
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" width={16} height={16} aria-hidden>
                      <path d={TRUSTPILOT_STAR} fill="#00b67a" />
                    </svg>{' '}
                    Trustpilot
                  </>
                )}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
