/**
 * The two bento drawings, in code rather than film: nothing is cropped, the words
 * stay sharp at every width, and there is no video to fetch. Three states take
 * turns (CSS only, .hb-on in home.css); with reduced motion the first one stays.
 */
const LINE = 'rgba(12, 18, 34, 0.16)';

function Box({ x, y, w, h, title, sub, tint }: { x: number; y: number; w: number; h: number; title: string; sub: string; tint: string }) {
  return (
    <g>
      <rect className="hb-box" x={x} y={y} width={w} height={h} rx={14} />
      <text className="hb-title" x={x + w / 2} y={y + h / 2 - 3} textAnchor="middle">{title}</text>
      <text className="hb-sub" x={x + w / 2} y={y + h / 2 + 15} textAnchor="middle" fill={tint}>{sub}</text>
    </g>
  );
}

const ACTIONS = [
  { x: 4, title: 'Find order', reply: 'Order #1042 has shipped', detail: 'On its way to Pune 411001' },
  { x: 139, title: 'Fix address', reply: 'Address updated', detail: 'Now going to Baner, Pune 411045' },
  { x: 274, title: 'Cancel order', reply: 'Order #1042 is cancelled', detail: 'We will not ship this parcel' },
];
const down = (cx: number) => `M200 66 C200 92 ${cx} 78 ${cx} 106`;
const up = (cx: number) => `M${cx} 168 C${cx} 196 200 182 200 210`;

export function FlowScene() {
  return (
    <svg className="hb-scene" viewBox="0 0 400 294" aria-hidden focusable="false">
      {ACTIONS.map((a) => (
        <g key={a.title} fill="none" stroke={LINE} strokeWidth={1.5}>
          <path d={down(a.x + 61)} />
          <path d={up(a.x + 61)} />
        </g>
      ))}
      <rect className="hb-box" x={78} y={8} width={244} height={58} rx={16} />
      <circle cx={108} cy={37} r={17} fill="#25D366" />
      <path d="M100.500 45l1.200-4.200a8.200 8.200 0 1 1 3.100 3z" fill="none" stroke="#fff" strokeWidth={2} strokeLinejoin="round" />
      <text className="hb-sub" x={136} y={32} fill="#6b7280">Shopper on WhatsApp</text>
      <text className="hb-title" x={136} y={50}>Help with my order?</text>
      {ACTIONS.map((a) => (
        <Box key={a.title} x={a.x} y={106} w={122} h={62} title={a.title} sub="In Shopify" tint="#6b7280" />
      ))}
      {ACTIONS.map((a, i) => (
        <g key={a.title} className={`hb-on hb-on--${i}`}>
          <path className="hb-run" d={down(a.x + 61)} />
          <path className="hb-run" d={up(a.x + 61)} />
          <rect className="hb-ring" x={a.x} y={106} width={122} height={62} rx={14} />
          <g className="hb-rise">
            <rect className="hb-box" x={62} y={210} width={276} height={72} rx={18} />
            <circle cx={94} cy={246} r={15} fill="#E3F6E9" />
            <path d="M87.500 246.500l4.500 4.500 8.500-9" fill="none" stroke="#15803D" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
            <text className="hb-title" x={120} y={241}>{a.reply}</text>
            <text className="hb-sub" x={120} y={260} fill="#6b7280">{a.detail}</text>
          </g>
        </g>
      ))}
    </svg>
  );
}

const ASKS = [
  { y: 14, ask: 'mera order kaha hai?', title: 'Shipping', sub: 'Tracking flow' },
  { y: 118, ask: 'return karna hai', title: 'Returns', sub: 'Returns flow' },
  { y: 222, ask: 'COD milega kya?', title: 'COD', sub: 'COD flow' },
];
const into = (y: number) => `M158 ${y + 29} C182 ${y + 29} 178 147 210 147`;
const outOf = (y: number) => `M210 147 C250 147 244 ${y + 29} 274 ${y + 29}`;

export function IntentScene() {
  return (
    <svg className="hb-scene" viewBox="0 0 400 294" aria-hidden focusable="false">
      {ASKS.map((a) => (
        <g key={a.ask} fill="none" stroke={LINE} strokeWidth={1.5}>
          <path d={into(a.y)} />
          <path d={outOf(a.y)} />
        </g>
      ))}
      {ASKS.map((a, i) => (
        <g key={a.ask} className={`hb-on hb-on--${i}`}>
          <path className="hb-run" d={into(a.y)} />
          <path className="hb-run" d={outOf(a.y)} />
        </g>
      ))}
      {ASKS.map((a) => (
        <g key={a.ask}>
          <rect className="hb-box" x={4} y={a.y} width={154} height={58} rx={16} />
          <text className="hb-ask" x={81} y={a.y + 34} textAnchor="middle">{a.ask}</text>
          <Box x={274} y={a.y} w={122} h={58} title={a.title} sub={a.sub} tint="#6b7280" />
        </g>
      ))}
      <circle className="hb-box" cx={212} cy={147} r={27} />
      <image href="/brand-mark-56.webp" x={196} y={131} width={32} height={32} />
      {ASKS.map((a, i) => (
        <g key={a.ask} className={`hb-on hb-on--${i}`}>
          <rect className="hb-ring" x={4} y={a.y} width={154} height={58} rx={16} />
          <rect className="hb-ring" x={274} y={a.y} width={122} height={58} rx={14} />
        </g>
      ))}
    </svg>
  );
}
