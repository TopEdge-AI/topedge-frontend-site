/**
 * A soft light that follows the pointer across a card. One listener for the whole site; the
 * look is in card-light.css. Mouse only, and only the card under the pointer is touched.
 */
const CARDS = '.fx-cells > *, .mkt-pf__cells > *, .hp-card, .hp-crm__tile, .pw-card';

let on = false;

export function lightCards() {
  if (on || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  on = true;
  let card: HTMLElement | null = null;
  let x = 0;
  let y = 0;
  let queued = false;
  const paint = () => {
    queued = false;
    if (!card) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty('--lx', `${x - box.left}px`);
    card.style.setProperty('--ly', `${y - box.top}px`);
  };
  document.addEventListener(
    'pointermove',
    (e) => {
      const next = (e.target as Element | null)?.closest<HTMLElement>(CARDS) ?? null;
      if (next !== card) {
        card?.classList.remove('is-lit');
        next?.classList.add('is-lit');
        card = next;
      }
      x = e.clientX;
      y = e.clientY;
      if (card && !queued) {
        queued = true;
        requestAnimationFrame(paint);
      }
    },
    { passive: true },
  );
}
