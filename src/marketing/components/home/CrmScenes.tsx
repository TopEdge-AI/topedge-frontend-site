import type { ReactNode } from 'react';
import { MapPin, MessageCircle, ShieldCheck, ShoppingCart, Truck } from 'lucide-react';
import DitherCanvas, { type DitherTone } from '../effects/DitherCanvas';

/*
 * Three product panels drawn in code, so the words stay sharp and readable at every
 * width. The people, orders and numbers are examples.
 */

function Stage({ tone, label, children }: { tone: DitherTone; label: string; children: ReactNode }) {
  return (
    <div className="crm-stage" role="img" aria-label={label}>
      <DitherCanvas tone={tone} />
      <div className="crm-card" aria-hidden>
        {children}
      </div>
    </div>
  );
}

const Shirt = () => <img src="/marketing/home/shirt.webp" alt="" aria-hidden="true" width={48} height={48} loading="lazy" decoding="async" />;

export function OrdersScene() {
  return (
    <Stage tone="violet" label="TopEdge AI orders panel: one order in transit, one delivered and one warranty claim, beside the chat">
      <p className="crm-title">
        Orders <span>from your store</span>
      </p>
      <ul className="crm-rows">
        <li className="is-on">
          <Shirt />
          <div>
            <b>#1042</b>
            <small>Sky Linen Shirt</small>
          </div>
          <em className="crm-pill crm-pill--violet">
            <Truck /> In transit
          </em>
        </li>
        <li>
          <i className="crm-ico crm-ico--green">
            <MapPin />
          </i>
          <div>
            <b>#1041</b>
            <small>Out to Pune 411045</small>
          </div>
          <em className="crm-pill crm-pill--green">Delivered</em>
        </li>
        <li>
          <i className="crm-ico crm-ico--amber">
            <ShieldCheck />
          </i>
          <div>
            <b>Warranty claim</b>
            <small>Registered on WhatsApp</small>
          </div>
          <em className="crm-pill crm-pill--amber">Open</em>
        </li>
      </ul>
      <p className="crm-chat">Where is my order?</p>
      <p className="crm-chat crm-chat--us">#1042 is on its way to Pune.</p>
    </Stage>
  );
}

export function ProfileScene() {
  return (
    <Stage tone="coral" label="TopEdge AI customer profile: orders, total spent and an open cart worth 2,419 rupees">
      <div className="crm-person">
        <img src="/marketing/home/priya.webp" alt="" aria-hidden="true" width={64} height={64} loading="lazy" decoding="async" />
        <div>
          <b>Priya Sharma</b>
          <small>+91 98••• ••345</small>
        </div>
        <em className="crm-pill crm-pill--green">Opt-in</em>
      </div>
      <dl className="crm-stats">
        <div>
          <dt>Orders</dt>
          <dd>6</dd>
        </div>
        <div>
          <dt>Spent</dt>
          <dd className="is-green">₹18,450</dd>
        </div>
      </dl>
      <ul className="crm-rows">
        <li className="is-on">
          <Shirt />
          <div>
            <b>Open cart</b>
            <small>₹2,419</small>
          </div>
          <em className="crm-pill crm-pill--violet">
            <ShoppingCart /> Reminded
          </em>
        </li>
        <li>
          <i className="crm-ico crm-ico--green">
            <MessageCircle />
          </i>
          <div>
            <b>Last message</b>
            <small>Is size M in stock?</small>
          </div>
        </li>
      </ul>
    </Stage>
  );
}

const STOCK = [
  { name: 'Sky Linen Shirt', left: '42 left', at: 84, tone: 'green' },
  { name: 'Handblock Cotton', left: '6 left', at: 22, tone: 'amber' },
  { name: 'Kolhapuri Leather', left: 'Out of stock', at: 3, tone: 'red' },
];

export function StockScene() {
  return (
    <Stage tone="emerald" label="TopEdge AI live stock panel: one product well stocked, one running low and one out of stock">
      <p className="crm-title">
        Live stock <span>synced from Shopify</span>
      </p>
      <ul className="crm-bars">
        {STOCK.map((s) => (
          <li key={s.name}>
            <b>{s.name}</b>
            <em className={`crm-pill crm-pill--${s.tone}`}>{s.left}</em>
            <span className={`crm-bar crm-bar--${s.tone}`}>
              <i style={{ width: `${s.at}%` }} />
            </span>
          </li>
        ))}
      </ul>
      <p className="crm-alert">
        <img src="/platforms/whatsapp-badge.svg" alt="" aria-hidden="true" width={28} height={28} loading="lazy" decoding="async" />
        <span>
          <b>Low stock</b> Handblock Cotton has 6 left
        </span>
      </p>
    </Stage>
  );
}
