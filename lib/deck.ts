import { addMover, clamp, ease, isCalm, mix, wake } from "@/lib/motion";

/**
 * A stack of sheets that keeps up with a list. The sheet for whichever line you're reading is on top;
 * the ones you've passed tip off toward you. Returns a function that stops it.
 */
export function runDeck(root: HTMLElement) {
  const deck = root.querySelector<HTMLElement>(".made-deck")!;
  const cards = [...root.querySelectorAll<HTMLElement>(".made-card")];
  const rows = [...root.querySelectorAll<HTMLElement>(".made-list li")];
  const calm = isCalm();
  let at = 0;

  const stop = addMover((dt) => {
    const box = deck.getBoundingClientRect();
    if (box.bottom < -50 || box.top > innerHeight + 50) return false;
    // The stack is beside the list, or above it on a phone.
    const reading = box.left > innerWidth * 0.3 ? innerHeight * 0.46 : box.bottom + 60;
    const to = Math.max(0, rows.findLastIndex((row) => row.getBoundingClientRect().top <= reading));
    at = calm || Math.abs(to - at) < 0.002 ? to : mix(at, to, ease(dt, 6.5));

    const w = box.width;
    cards.forEach((card, i) => {
      const behind = i - at;
      const off = clamp(-behind);
      card.style.transform =
        behind >= 0
          ? `translate3d(${behind * w * 0.055}px, ${behind * w * -0.062}px, ${behind * w * -0.17}px)`
          : `translate3d(${off * w * -0.16}px, ${off * w * 0.62}px, ${off * w * 0.1}px) rotateX(${off * -50}deg)`;
      card.style.opacity = String(behind >= 0 ? clamp(4.6 - behind) : 1 - off * off);
      card.style.visibility = behind > 4.6 || behind <= -0.99 ? "hidden" : "visible";
      card.style.zIndex = String(20 - i);
      card.style.setProperty("--dim", clamp(behind * 0.2, 0, 0.6).toFixed(3));
      card.toggleAttribute("data-on", i === to);
    });
    return at !== to;
  });

  addEventListener("scroll", wake, { passive: true });
  addEventListener("resize", wake);
  return () => {
    stop();
    removeEventListener("scroll", wake);
    removeEventListener("resize", wake);
  };
}
