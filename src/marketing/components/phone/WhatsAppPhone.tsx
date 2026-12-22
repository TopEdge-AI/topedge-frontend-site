import { useLayoutEffect, useRef, type PointerEvent } from 'react';
import { BadgeCheck, CheckCheck, ChevronLeft, ExternalLink, Mic, Phone, Plus, Reply, Video } from 'lucide-react';
import type { ChatBeat } from '../../data/phoneScenarios';

type WhatsAppPhoneProps = {
  chat: ChatBeat[];
  /** Messages on screen. The rest have not been sent yet. */
  shown: number;
  /** Who is typing the next one. */
  typing: 'shop' | 'shopper' | null;
  time: string;
};

function Message({ beat, tapped, time }: { beat: ChatBeat; tapped?: number; time: string }) {
  if (beat.from === 'note') return <p className="wp-note">{beat.text}</p>;
  if (beat.from === 'shopper') {
    return (
      <div className="wp-msg wp-msg--out">
        <p>
          {beat.text}
          <span className="wp-time">
            {time} pm <CheckCheck aria-hidden />
          </span>
        </p>
      </div>
    );
  }
  return (
    <div className="wp-msg wp-msg--in">
      {beat.photo ? (
        <img src="/marketing/phone/linen-shirt.webp" alt="Pale blue linen shirt on a wooden hanger" width={640} height={550} loading="lazy" decoding="async" />
      ) : null}
      {beat.agent ? <p className="wp-agent">{beat.agent}</p> : null}
      {beat.title ? <p className="wp-title">{beat.title}</p> : null}
      <p>
        {beat.text}
        <span className="wp-time">{time} pm</span>
      </p>
      {beat.buttons?.map((button, i) => (
        <span key={button.label} className={`wp-reply${tapped === i ? ' is-tapped' : ''}`}>
          {button.link ? <ExternalLink aria-hidden /> : <Reply aria-hidden />}
          {button.label}
        </span>
      ))}
    </div>
  );
}

/** A WhatsApp chat on a titanium phone. Every size inside is in phone points, so it scales as one object. */
export default function WhatsAppPhone({ chat, shown, typing, time }: WhatsAppPhoneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const height = useRef(0);

  // Starts under the header and, once full, hangs from its last message. Older ones glide up by transform, so nothing on the page shifts.
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const grown = list.offsetHeight - height.current;
    const first = height.current === 0;
    height.current = list.offsetHeight;
    if (first || !grown || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    list.animate([{ transform: `translateY(${grown}px)` }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
  }, [shown, typing]);

  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    ref.current?.style.setProperty('--tilt-x', String((e.clientX - box.left) / box.width - 0.5));
    ref.current?.style.setProperty('--tilt-y', String((e.clientY - box.top) / box.height - 0.5));
  };
  const rest = () => {
    ref.current?.style.setProperty('--tilt-x', '0');
    ref.current?.style.setProperty('--tilt-y', '0');
  };

  return (
    <div className="wp-space" onPointerMove={tilt} onPointerLeave={rest}>
      <div ref={ref} className="wp" role="group" aria-label="Sample WhatsApp chat">
        <i className="wp-key wp-key--action" /><i className="wp-key wp-key--up" /><i className="wp-key wp-key--down" /><i className="wp-key wp-key--power" />
        <div className="wp-screen">
          <div className="wp-status" aria-hidden>
            <span>{time}</span>
            <i className="wp-island" />
            <svg viewBox="0 0 76 14" fill="currentColor">
              <rect x="0" y="8.5" width="3.3" height="5" rx="1" /><rect x="5" y="6" width="3.3" height="7.5" rx="1" /><rect x="10" y="3.3" width="3.3" height="10.2" rx="1" /><rect x="15" y=".5" width="3.3" height="13" rx="1" />
              <path d="M34 2.300c2.600 0 4.900 1 6.600 2.700l1.300-1.400A11.200 11.200 0 0 0 34 .4c-3.100 0-5.900 1.200-7.900 3.200L27.400 5A9.300 9.300 0 0 1 34 2.300Zm0 4.300c1.400 0 2.700.5 3.700 1.500l1.300-1.400a7.200 7.200 0 0 0-10 0l1.300 1.400c1-1 2.300-1.500 3.700-1.500Zm0 4.200-2.200 0L34 13.400l2.200-2.600a3.200 3.200 0 0 0-4.400 0Z" />
              <rect x="49.5" y="1.2" width="22" height="11.5" rx="3.6" fill="none" stroke="currentColor" strokeOpacity=".4" /><rect x="51.2" y="2.9" width="16" height="8.1" rx="2.1" /><rect x="73" y="5" width="1.5" height="4" rx=".75" opacity=".45" />
            </svg>
          </div>
          <div className="wp-bar">
            <ChevronLeft aria-hidden />
            <span className="wp-avatar" aria-hidden>U</span>
            <span className="wp-name">
              <b>Urban Thread <BadgeCheck aria-hidden /></b>
              <small>Business account</small>
            </span>
            <Video aria-hidden /><Phone aria-hidden />
          </div>
          <div className="wp-thread">
            <div ref={listRef} className="wp-list">
              <p className="wp-note">Today</p>
              {chat.slice(0, shown).map((beat, i) => {
                const reply = i + 1 < shown ? chat[i + 1] : undefined;
                return (
                  <div key={i} className="wp-row">
                    <Message beat={beat} time={time} tapped={reply?.from === 'shopper' ? reply.taps : undefined} />
                  </div>
                );
              })}
              {typing === 'shop' ? (
                <div className="wp-row" aria-hidden>
                  <div className="wp-msg wp-msg--in wp-dots"><i /><i /><i /></div>
                </div>
              ) : null}
            </div>
          </div>
          <div className="wp-input" aria-hidden>
            <Plus />
            <span className={typing === 'shopper' ? 'is-typing' : undefined}>{typing === 'shopper' ? '' : 'Message'}</span>
            <Mic />
          </div>
        </div>
        <i className="wp-glass" />
      </div>
    </div>
  );
}
