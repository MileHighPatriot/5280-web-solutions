import { addMover, clamp, ease, followPointer, hasMouse, isCalm, isSmall, mix, pointer, wake } from "@/lib/motion";
import { createGlass, fontReady, type Glass, linesFor, type Size, sizeOf } from "./engine";
import { createPace } from "./pace";

/** Seconds the light inside keeps drifting after the last thing that moved. Then everything rests. */
const DRIFT = 3;

type Options = {
  /** In the dark studio rather than on the page. */
  dark?: boolean;
  /** How far it leans, in degrees. */
  tip?: number;
  /** Every letter it will be changed to. They all get the same room, so they can melt into each other. */
  letters?: string;
};

/**
 * Glass that stands somewhere in a page: a grade, a name, "404". It rises as it scrolls into view and
 * leans toward the pointer. The slot holds the same words in plain blue, then a canvas; once glass is
 * drawn the slot gets data-drawn, which hides them (app/styles/glass.css).
 */
export function stand(slot: HTMLElement, { dark = false, tip = 10, letters }: Options = {}) {
  const canvas = slot.querySelector("canvas")!;
  let glass: Glass | null = null;
  let pace: ReturnType<typeof createPace> | null = null;
  let wanted = "";
  let shown = "";
  let unit = 1;
  let rise = 0;
  let until = 0;
  let size: Size = [0, 0];
  const lean = { x: 0, y: 0 };
  const calm = isCalm();

  const gone = () => slot.removeAttribute("data-drawn");

  async function say(text: string, flow = true) {
    wanted = text;
    const [w, h] = (size = [slot.clientWidth, slot.clientHeight]);
    if (!w || !h) return;
    if (!(await fontReady(text))) return;
    glass ??= createGlass(canvas, { gone });
    if (!glass) return;
    pace ??= createPace(glass, canvas);
    glass.dark = dark ? 1 : 0;
    const best = letters ? { lines: [text], unit: 1 } : linesFor(text, w * (isSmall() ? 0.88 : 0.86), h * 0.7);
    const room: Size | undefined = letters ? [Math.max(...[...letters].map((c) => sizeOf([c]).W)), 1] : undefined;
    if (!(await glass.say(best.lines, { flow: flow && !calm && !!shown, room, most: 1000 }))) return;
    shown = text;
    unit = room ? Math.min((w * 0.8) / room[0], h * 0.74) : best.unit;
    pace.fit();
    until = performance.now() + DRIFT * 1000;
    wake();
  }

  followPointer();
  const stop = addMover((dt, now) => {
    if (!glass?.ready || !pace) return false;
    const box = slot.getBoundingClientRect();
    if (box.bottom < -40 || box.top > innerHeight + 40) return false;

    const live = !calm && (hasMouse() || pointer.held);
    const middle = (box.top + box.height / 2 - innerHeight / 2) / innerHeight;
    const x = live ? pointer.x : 0;
    const y = live ? pointer.y : clamp(middle, -0.6, 0.6) * (calm ? 0 : 1.4);
    lean.x = mix(lean.x, x, ease(dt, 5));
    lean.y = mix(lean.y, y, ease(dt, 5));
    const up = box.top < innerHeight * 0.8 || rise > 0.5 ? 1 : 0.02;
    rise = calm ? 1 : Math.abs(up - rise) < 0.002 ? up : mix(rise, up, ease(dt, 3.4));

    const stirred = Math.abs(lean.x - x) + Math.abs(lean.y - y) > 0.002 || rise !== up || glass.changing;
    if (stirred) until = now + DRIFT * 1000;
    const drifting = until > now && !calm;

    glass.eye = 1500;
    glass.rise = rise;
    glass.light = [lean.x * 0.9 - 0.1, lean.y * 0.7];
    glass.sheet = new DOMMatrix().translate(0, 0, -(glass.thick * rise + 0.1) * unit);
    glass.matrix = new DOMMatrix()
      .translate(0, dark ? 0 : -slot.clientHeight * 0.045, 0)
      .rotate(-lean.y * tip, lean.x * tip * 1.5 + (dark ? 12 : 0), 0)
      .scale(unit, unit, unit);
    pace.fit();
    glass.draw(drifting ? dt : 0);
    slot.dataset.drawn = "";
    const more = stirred || drifting;
    if (!pace.felt(now, more)) glass.giveUp();
    return more;
  });

  // A new size means new lines and a new unit. Phones resize the page when their address bar hides,
  // so only a real change counts.
  const resized = new ResizeObserver(() => {
    if (!wanted || (slot.clientWidth === size[0] && Math.abs(slot.clientHeight - size[1]) < 2)) return;
    say(wanted, false);
  });
  resized.observe(slot);
  addEventListener("scroll", wake, { passive: true });

  return {
    say,
    remove() {
      stop();
      resized.disconnect();
      removeEventListener("scroll", wake);
      glass?.remove();
      glass = null;
      gone();
    },
  };
}
