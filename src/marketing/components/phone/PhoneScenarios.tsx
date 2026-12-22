import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play } from 'lucide-react';
import type { ChatBeat, PhoneScenario } from '../../data/phoneScenarios';
import DitherCanvas, { type DitherTone } from '../effects/DitherCanvas';
import WhatsAppPhone from './WhatsAppPhone';
import '../../styles/phone-scenarios.css';

type Scenario = PhoneScenario & { tone?: DitherTone; href?: string; cta?: string };

type PhoneScenariosProps = {
  scenarios: Scenario[];
  /** Prefix for ids and tracking, unique on the page. */
  name: string;
};

/** Long enough to read the last message before the next one starts. */
const readTime = (beat: ChatBeat) =>
  700 + (beat.text.length + (beat.from === 'shop' ? (beat.title?.length ?? 0) : 0)) * 26 + (beat.from === 'shop' && beat.buttons ? 600 : 0);
const TYPING_MS = 1100;
const HOLD_MS = 3800;

/** Pills, a line of copy and a phone where the chat plays out. Moves on by itself until someone picks a pill. */
export default function PhoneScenarios({ scenarios, name }: PhoneScenariosProps) {
  const [active, setActive] = useState(0);
  // The whole chat is in the HTML; it only rewinds once the phone is on screen and may move.
  const [shown, setShown] = useState(scenarios[0].chat.length);
  const [typing, setTyping] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  const [picked, setPicked] = useState(false);
  const started = useRef(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const { chat, time, tone = 'violet' } = scenarios[active];

  useEffect(() => {
    const stage = stageRef.current;
    const isPrerender = Boolean((window as Window & { __TOPEDGE_PRERENDER__?: boolean }).__TOPEDGE_PRERENDER__);
    if (!stage || isPrerender) return undefined;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (entry.isIntersecting && !started.current && !still) {
        started.current = true;
        setShown(1);
        setPlaying(true);
      }
    }, { threshold: 0.35 });
    io.observe(stage);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView) return undefined;
    const timers: number[] = [];
    const after = (ms: number, run: () => void) => timers.push(window.setTimeout(run, ms));
    if (shown < chat.length) {
      const pause = readTime(chat[Math.max(shown - 1, 0)]);
      const next = chat[shown];
      const types = next.from !== 'note' && !(next.from === 'shopper' && next.taps !== undefined);
      if (types) after(pause, () => setTyping(true));
      after(pause + (types ? TYPING_MS : 0), () => { setTyping(false); setShown(shown + 1); });
    } else {
      after(HOLD_MS, () => {
        if (!picked) setActive((active + 1) % scenarios.length);
        setShown(1);
      });
    }
    return () => { timers.forEach(window.clearTimeout); setTyping(false); };
  }, [playing, inView, shown, chat, active, picked, scenarios.length]);

  // Keeps the open pill in view where the row scrolls sideways.
  useEffect(() => {
    const list = listRef.current;
    const pill = list?.children[active] as HTMLElement | undefined;
    if (!list || !pill || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: pill.offsetLeft - (list.clientWidth - pill.offsetWidth) / 2, behavior: 'smooth' });
  }, [active]);

  const choose = (index: number) => {
    setPicked(true);
    setActive(index);
    setShown(playing ? 1 : scenarios[index].chat.length);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const to = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: scenarios.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const index = (to + scenarios.length) % scenarios.length;
    choose(index);
    (listRef.current?.children[index] as HTMLElement | undefined)?.focus({ preventScroll: true });
  };

  return (
    <div className="ps">
      <div className="ps-copy">
        <div ref={listRef} className="ps-pills" role="tablist" aria-label="Chats" onKeyDown={onKeyDown}>
          {scenarios.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              id={`${name}-tab-${s.id}`}
              aria-selected={i === active}
              aria-controls={`${name}-panel-${s.id}`}
              tabIndex={i === active ? 0 : -1}
              className="ps-pill"
              data-cta-id={`${name}.phone.${s.id}`}
              onClick={() => choose(i)}
            >
              {s.pill}
            </button>
          ))}
        </div>
        {/* Panels share one grid cell, so a longer line never moves the page. */}
        <div className="ps-panels">
          {scenarios.map((s, i) => (
            <div key={s.id} id={`${name}-panel-${s.id}`} role="tabpanel" aria-labelledby={`${name}-tab-${s.id}`} className="ps-panel" data-open={i === active} aria-hidden={i !== active}>
              <p className="ps-text">
                <strong>{s.lead}</strong> {s.body}
              </p>
              {s.href ? (
                <Link to={s.href} className="ps-link" tabIndex={i === active ? undefined : -1}>
                  {s.cta} <ArrowRight aria-hidden />
                </Link>
              ) : null}
            </div>
          ))}
        </div>
      </div>
      <div ref={stageRef} className="ps-stage">
        <DitherCanvas tone={tone} />
        <WhatsAppPhone key={active} chat={chat} shown={shown} typing={typing ? (chat[shown]?.from === 'shop' ? 'shop' : 'shopper') : null} time={time} />
        <button type="button" className="ps-toggle" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause chat' : 'Play chat'}>
          {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
        </button>
      </div>
    </div>
  );
}
