import { Link } from 'react-router-dom';
import HomeFeatureTabs, { type FeatureTab } from './HomeFeatureTabs';
import DemoProductVideoFrame from './demo/DemoProductVideoFrame';
import {
  CARD_FILMS,
  HOME_FILMS,
  type DemoVideo,
} from '../../data/homeFeatureMedia';

type Glow = 'violet' | 'emerald' | 'sky' | 'amber' | 'rose' | 'indigo';

type Story = {
  id: string;
  /** The plain job this feature does. Rendered as the eyebrow. */
  job: 'Recover revenue' | 'Protect COD orders' | 'Support customers' | 'Know your profit';
  titleLead: string;
  titleAccent: string;
  /** One line. If it needs a colon and a list, it is two features. */
  body: string;
  href: string;
  cta: string;
  glow: Glow;
  kind: 'video';
  video: DemoVideo;
};

/**
 * One line on desktop; on a phone the line breaks once, at the clause or
 * sentence boundary nearest the middle, so neither half is a stranded word.
 */
function splitBody(body: string) {
  const mid = body.length / 2;
  let best = -1;
  for (const m of body.matchAll(/[.,] /g)) {
    const i = (m.index ?? 0) + 1;
    if (best < 0 || Math.abs(i - mid) < Math.abs(best - mid)) best = i;
  }
  if (best < 0) {
    for (const m of body.matchAll(/ /g)) {
      const i = m.index ?? 0;
      if (best < 0 || Math.abs(i - mid) < Math.abs(best - mid)) best = i;
    }
  }
  if (best < 0) return body;
  return (
    <>
      {body.slice(0, best).trimEnd()}{" "}
      <br className="home-sticky__br" />
      {body.slice(best).trimStart()}
    </>
  );
}

/**
 * The five features a store decides on get a full row and a large film. The rest
 * sit below in one set of tabs and two cards (owner, 7 Dec 2026: ten rows in one
 * format read as a list).
 */
const STORIES: Story[] = [
  {
    id: 'abandoned-cart',
    job: 'Recover revenue',
    titleLead: 'Abandoned Cart',
    titleAccent: 'Recovery',
    body: 'Three timed WhatsApp reminders bring shoppers back to the same checkout.',
    href: '/features/journeys',
    cta: 'See cart recovery',
    glow: 'emerald',
    kind: 'video',
    video: HOME_FILMS.cart,
  },
  {
    id: 'cod-prepaid',
    job: 'Protect COD orders',
    titleLead: 'COD Confirmation',
    titleAccent: 'and Prepaid',
    body: 'Confirm every COD order before it ships, because a returned parcel costs ₹180 to ₹240.',
    href: '/features/cod-confirmation',
    cta: 'See COD confirmation',
    glow: 'violet',
    kind: 'video',
    video: HOME_FILMS.cod,
  },
  {
    id: 'optin-popup',
    job: 'Recover revenue',
    titleLead: 'Website',
    titleAccent: 'Opt-in Tools',
    body: 'Popup, spin wheel and chat widget turn visitors into a consented WhatsApp list.',
    href: '/features/opt-in-tools',
    cta: 'See opt-in tools',
    glow: 'indigo',
    kind: 'video',
    video: HOME_FILMS.optin,
  },
  {
    id: 'audience-campaigns',
    job: 'Recover revenue',
    titleLead: 'Broadcast',
    titleAccent: 'Campaigns',
    body: 'Send a Meta-approved template to a segment and track the revenue it earns.',
    href: '/features/campaigns',
    cta: 'See campaigns',
    glow: 'rose',
    kind: 'video',
    video: HOME_FILMS.campaigns,
  },
  {
    id: 'website-pixel',
    job: 'Recover revenue',
    titleLead: 'Website',
    titleAccent: 'Tracking Pixel',
    body: 'See who is browsing now, matched to a WhatsApp number you can message.',
    href: '/features/analytics',
    cta: 'See the pixel',
    glow: 'violet',
    kind: 'video',
    video: HOME_FILMS.pixel,
  },
];

type Tile = { id: string; title: string; body: string; href: string; cta: string; video: DemoVideo };

const BENTO: Tile[] = [
  {
    id: 'shopify-tools',
    title: 'Flow Builder + Shopify Tools',
    body: 'Fetch an order, fix an address or cancel a shipment without leaving the chat.',
    href: '/features/flow-builder',
    cta: 'See Flow Builder',
    video: CARD_FILMS.flow,
  },
  {
    id: 'intent-detection',
    title: 'Real-time Intent Detection',
    body: 'Spot shipping, returns and COD questions in the chat and route each to the right flow.',
    href: '/features/intent-detection',
    cta: 'See intent routing',
    video: CARD_FILMS.intent,
  },
];

/** Three features that share one stage; each film hands over to the next when it ends. */
const TABS: FeatureTab[] = [
  {
    id: 'unified-identity',
    tab: 'Profiles',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M16 20v-1.500a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V20M9.500 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7M21 20v-1.500a4 4 0 0 0-3-3.850M16 4.150a3.500 3.500 0 0 1 0 6.700" /></svg>
    ),
    title: 'Unified Customer Identity',
    body: 'Every chat carries the shopper’s full order history, across every number and email they use.',
    href: '/features/audience-crm',
    cta: 'See profiles',
    video: HOME_FILMS.identity,
  },
  {
    id: 'segmentation',
    tab: 'Segments',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 5h18l-7 8.500V20l-4-2v-4.500z" /></svg>
    ),
    title: 'Smart Audience Segmentation',
    body: 'Group customers by carts, COD risk and orders, then see what each group earned.',
    href: '/features/audience-crm',
    cta: 'See audiences',
    video: HOME_FILMS.segments,
  },
  {
    id: 'net-profit',
    tab: 'Net profit',
    icon: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 17l6-6 4 4 8-8M15 7h6v6" /></svg>
    ),
    title: 'Net Profit After RTO',
    body: 'See what you kept after COGS, COD fees, RTO, gateway charges and ad spend.',
    href: '/features/profit-loss',
    cta: 'See profit and costs',
    video: HOME_FILMS.profit,
  },
];

function FeatureMoment({ story }: { story: Story }) {
  const title = `${story.titleLead} ${story.titleAccent}`;

  return (
    <article
      className="home-sticky__moment"
      data-section={`home-feature-${story.id}`}
      data-story={story.id}
      data-glow={story.glow}
    >
      <div className="home-sticky__stage">
        <div className="home-sticky__static-copy home-sticky__copy-layer">
          <h2 className="home-sticky__title">
            {story.titleLead}{' '}
            <span className="home-sticky__title-accent">{story.titleAccent}</span>
          </h2>
          <p className="home-sticky__body">{splitBody(story.body)}</p>
          <Link className="mkt-btn-primary home-sticky__cta-btn" to={story.href}>
            {story.cta}
          </Link>
        </div>

        <div className="home-sticky__static-scene home-sticky__static-scene--iframe home-sticky__moment-scene home-sticky__frame-layer">
          <div className="home-sticky__moment-glow" aria-hidden>
            <span className="home-sticky__moment-glow__core" />
            <span className="home-sticky__moment-glow__halo" />
            <span className="home-sticky__moment-glow__wash" />
          </div>
          <DemoProductVideoFrame
            src={story.video.src}
            mobileSrc={story.video.mobileSrc}
            poster={story.video.poster}
            mobilePoster={story.video.mobilePoster}
            portraitMobile={Boolean(story.video.mobilePoster)}
            glow={story.glow}
            title={`${title} preview`}
          />
        </div>
      </div>
    </article>
  );
}

function BentoTile({ tile }: { tile: Tile }) {
  return (
    <article className="home-fb__tile" data-section={`home-feature-${tile.id}`}>
      <DemoProductVideoFrame
        className="home-fb__film"
        src={tile.video.src}
        mobileSrc={tile.video.mobileSrc}
        poster={tile.video.poster}
        mobilePoster={tile.video.mobilePoster}
        portraitMobile
        title={`${tile.title} preview`}
      />
      <div className="home-fb__copy">
        <h3 className="home-fb__title">{tile.title}</h3>
        <p className="home-fb__body">{tile.body}</p>
        <Link className="home-fb__cta" to={tile.href}>
          {tile.cta}
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </Link>
      </div>
    </article>
  );
}

/** Product feature moments, video or still, restart from start when in view. */
export default function HomeStickyStories() {
  return (
    <section
      className="home-sticky home-sticky--static home-sticky--moments home-sticky--moments-flow home-sticky--moments-static"
      aria-label="Product features"
      data-section="home-features"
    >
      <div className="home-sticky__static">
        {STORIES.map((story) => (
          <FeatureMoment key={story.id} story={story} />
        ))}
      </div>
      <div className="home-fb" data-section="home-feature-bento">
        <h2 className="home-fb__head">
          And the rest of the sale, <span className="home-sticky__title-accent">handled</span>
        </h2>
        <HomeFeatureTabs tabs={TABS} />
        <div className="home-fb__grid">
          {BENTO.map((tile) => (
            <BentoTile key={tile.id} tile={tile} />
          ))}
        </div>
      </div>
    </section>
  );
}
