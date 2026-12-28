import { PRODUCT_HUNT, TRUSTPILOT } from '../../data/socialProof';
import { ProductHuntMark, ProductHuntStars } from '../ProductHuntProof';
import { TrustpilotMark, TrustpilotStars } from '../TrustpilotProof';

/**
 * Trustpilot and Product Hunt at the end of the home page's logo row. Owner,
 * 28 Dec 2026: moved here from under the hero buttons. The scores come from
 * socialProof.json, read off each listing by a person.
 */
export default function HomeRatings() {
  const ratings = [
    { name: 'Trustpilot', data: TRUSTPILOT, score: TRUSTPILOT.score, mark: <TrustpilotMark size={16} />, stars: <TrustpilotStars /> },
    {
      name: 'Product Hunt',
      data: PRODUCT_HUNT,
      score: PRODUCT_HUNT.rating,
      mark: <ProductHuntMark size={16} />,
      stars: <ProductHuntStars rating={Number(PRODUCT_HUNT.rating)} />,
    },
  ];

  return (
    <div className="hp-ratings">
      {ratings.map(({ name, data, score, mark, stars }) => (
        <a key={name} className="hp-ratings__item" href={data.reviewUrl} target="_blank" rel="noopener noreferrer">
          <b className="hp-ratings__score">{score}</b>
          <span className="hp-ratings__detail">
            {stars}
            <span className="hp-ratings__name">
              {mark}
              {name}
            </span>
          </span>
          <span className="sr-only">
            , out of 5 from {data.reviews} reviews, read on {data.asOf}
          </span>
        </a>
      ))}
    </div>
  );
}
