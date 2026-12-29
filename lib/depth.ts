import { addMover, clamp, ease, followPointer, hasMouse, isCalm, mix, pointer, smooth, wake } from "@/lib/motion";

/**
 * The gallery on the work page (components/work/Depth.tsx). Scrolling walks forward past the projects: the one
 * in front of you stops square on, the next ones wait behind it to either side, and the last one goes by.
 */
export function runDepth(section: HTMLElement) {
  if (isCalm()) return;
  const track = section.querySelector<HTMLElement>(".depth-track")!;
  const view = section.querySelector<HTMLElement>(".depth-view")!;
  const items = [...view.children] as HTMLElement[];
  const last = items.length - 1;
  let at = -1;
  const lean = { x: 0, y: 0 };

  /** How far along the scroll is, in projects. */
  const reach = () => clamp(-track.getBoundingClientRect().top / Math.max(1, track.offsetHeight - innerHeight)) * last;
  /** Stands still for a while in front of each one. */
  const stand = (goal: number) => {
    const i = Math.min(Math.floor(goal), last - 1);
    return i + smooth(0.2, 0.88, goal - i);
  };

  function place() {
    const [W, H] = [innerWidth, innerHeight];
    view.style.perspectiveOrigin = `${50 + lean.x * 5}% ${44 + lean.y * 5}%`;
    items.forEach((item, i) => {
      const d = i - at; // how many ahead of you
      const side = i % 2 ? 1 : -1;
      const back = Math.max(0, d);
      const by = Math.max(0, -d);
      const x = side * (Math.min(back, 1.7) * W * (W < 860 ? 0.5 : 0.36) + by * W * 0.5);
      const y = -back * H * 0.05 + by * H * 0.06;
      const { style } = item;
      style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${(-d * 900).toFixed(1)}px) rotateY(${(-side * Math.min(back, 1) * 16 + side * by * 24).toFixed(2)}deg)`;
      const there = by ? 1 - smooth(0.16, 0.62, by) : 1 - smooth(1.7, 3.2, back);
      style.opacity = there.toFixed(3);
      // Out of sight, only its picture goes: the Tab key can still get back to it.
      item.toggleAttribute("data-gone", there < 0.01);
      style.zIndex = String(100 - i);
      style.setProperty("--words", (1 - smooth(0.08, 0.36, Math.abs(d))).toFixed(3));
      item.toggleAttribute("data-near", Math.abs(d) < 0.4);
      item.toggleAttribute("data-wait", Math.abs(d) >= 0.4);
    });
  }

  const stop = addMover((dt) => {
    const box = section.getBoundingClientRect();
    if (at >= 0 && (box.bottom < -60 || box.top > innerHeight + 60)) return false;
    const goal = stand(reach());
    at = at < 0 || Math.abs(goal - at) < 0.0005 ? goal : mix(at, goal, ease(dt, 10));
    const live = hasMouse();
    const [x, y] = live ? [pointer.x, pointer.y] : [0, 0];
    lean.x = mix(lean.x, x, ease(dt, 4.5));
    lean.y = mix(lean.y, y, ease(dt, 4.5));
    place();
    return at !== goal || Math.abs(lean.x - x) + Math.abs(lean.y - y) > 0.003;
  });
  at = stand(reach());
  place();

  const goTo = (i: number, behavior: ScrollBehavior) => {
    const top = track.getBoundingClientRect().top + scrollY + (track.offsetHeight - innerHeight) * (i / last);
    scrollTo({ top, behavior });
  };
  // Tabbing to one brings you to it.
  const onFocus = (event: FocusEvent) => {
    const i = items.findIndex((item) => item.contains(event.target as Node));
    if (i >= 0 && Math.abs(reach() - i) > 0.15 && (event.target as Element).matches(":focus-visible")) goTo(i, "instant");
  };
  // Picking one that's still waiting its turn walks up to it first.
  const onClick = (event: MouseEvent) => {
    const i = items.findIndex((item) => item.contains(event.target as Node));
    if (i < 0 || Math.abs(at - i) < 0.4 || event.metaKey || event.ctrlKey || !event.detail) return;
    event.preventDefault();
    event.stopPropagation();
    goTo(i, "smooth");
  };
  followPointer();
  view.addEventListener("focusin", onFocus);
  view.addEventListener("click", onClick, true);
  wake();
  return () => {
    stop();
    view.removeEventListener("focusin", onFocus);
    view.removeEventListener("click", onClick, true);
  };
}
