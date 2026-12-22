import { useState, type CSSProperties } from 'react';
import { SiMeta } from 'react-icons/si';
import BrandMark from '../BrandMark';

/** Meta's published India rate for one delivered marketing message, before GST. */
const MARKETING_RATE = 0.8631;
const MIN = 1000;
const MAX = 100000;

const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;

/** One month's WhatsApp bill: Meta's line moves with the slider, ours stays at ₹0. */
export default function MetaBill() {
  const [messages, setMessages] = useState(10000);
  const count = messages.toLocaleString('en-IN');

  return (
    <div className="fr-card mkt-bill">
      <label className="mkt-bill__label" htmlFor="meta-bill-messages">
        <span>Marketing messages a month</span>
        <output htmlFor="meta-bill-messages">{count}</output>
      </label>
      <input
        id="meta-bill-messages"
        className="fr-range"
        type="range"
        min={MIN}
        max={MAX}
        step={1000}
        value={messages}
        style={{ '--at': `${((messages - MIN) / (MAX - MIN)) * 100}%` } as CSSProperties}
        onChange={(e) => setMessages(Number(e.target.value))}
      />
      <dl className="mkt-bill__rows">
        <div>
          <dt>
            <SiMeta size={22} color="#0866FF" aria-hidden /> Meta bills you
          </dt>
          <dd>{inr(messages * MARKETING_RATE)}</dd>
        </div>
        <div className="is-ours">
          <dt>
            <BrandMark width={22} height={22} alt="" aria-hidden="true" /> TopEdge AI adds
          </dt>
          <dd>₹0</dd>
        </div>
      </dl>
      <p className="mkt-bill__note">
        {count} × ₹{MARKETING_RATE}, before 18% GST.
      </p>
    </div>
  );
}
