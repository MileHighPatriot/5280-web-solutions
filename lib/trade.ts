import { addMover, clamp, ease, followPointer, hasMouse, isStacked, mix, pointer, smooth, wake } from "@/lib/motion";
import { createTurn } from "@/lib/turn";

/**
 * The top of a trade's page (components/industries/TradeStage.tsx). An example site stands turned
 * beside the words, with whatever's in its picture out in front of the glass. As you scroll the
 * picture goes back in, the site turns to face you beside a phone, and both read down their pages.
 * Both can be turned by hand, and with data-apart on the root the first one comes apart into its layers.
 */

/** Across, down and toward you, in hundredths of a window's width, then turns in degrees, and size. */
type Stand = [x: number, y: number, z: number, rx: number, ry: number, rz: number, size: number];

const FACING: Stand = [0, 0, 0, 0, 0, 0, 1];
/** Seconds to turn aside when the page opens. */
const OPENING = 1.7;
/** Heights of the screen it takes to turn back and face you. */
const SWING = 0.62;
/** How far out of the glass the picture comes, in hundredths of a window's width. */
const OUT = 16;
/** And each layer, once it's taken apart: the words, then the picture, then what you press. */
const APART = { words: 13, pop: 27, tap: 42 };

const blend = (from: Stand, to: Stand, t: number) => from.map((value, i) => mix(value, to[i], t)) as Stand;

/** Goes past where it's headed, then settles there. */
const spring = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.exp(-5.2 * t) * Math.cos(t * 6.6));

export function runTrade(root: HTMLElement) {
  const track = root.querySelector<HTMLElement>(".trade-track")!;
  const pin = root.querySelector<HTMLElement>(".trade-pin")!;
  const bar = root.querySelector<HTMLElement>(".trade-bar")!;
  const words = root.querySelector<HTMLElement>(".trade-words")!;
  const [desk, phone] = ["desk", "phone"].map((name) => {
    const box = root.querySelector<HTMLElement>(`.trade-${name}`)!;
    return {
      box,
      body: box.querySelector<HTMLElement>(".trade-body")!,
      view: box.querySelector<HTMLElement>(".show-view")!,
      page: box.querySelector<HTMLElement>(".show-page")!,
      wide: 1,
      /** From the middle of the screen to the middle of where it ends up. */
      off: 0,
      /** How much of its page doesn't fit. */
      long: 0,
    };
  });

  let small = false;
  let seen = 1;
  /** How much of the words doesn't fit in a short window. They scroll that far before anything turns. */
  let spill = 0;
  /** The room under the name box, where the site stands beside the words: its height, and its middle. */
  let room = 1;
  let middle = 0;
  /** How far down the page is, in screens. */
  let down = 0;
  let born = -1;
  let at = -1;
  const lean = { x: 0, y: 0 };
  const row = root.querySelector<HTMLElement>(".trade-row")!;
  const turner = root.querySelector<HTMLElement>(".trade-turner")!;
  const hold = createTurn(row, { root, pull: 0.24 });
  /** How far apart the layers are, from 0 to 1, and how fast that's changing. */
  const apart = { now: 0, speed: 0 };

  function measure() {
    small = isStacked();
    seen = innerHeight;
    spill = small ? 0 : Math.max(0, words.scrollHeight - words.clientHeight);
    for (const it of [desk, phone]) {
      const { left, width } = it.box.getBoundingClientRect();
      it.wide = width || 1;
      it.off = left + width / 2 - innerWidth / 2;
      it.long = Math.max(0, it.page.offsetHeight - it.view.clientHeight);
    }
    const top = bar.getBoundingClientRect().bottom;
    const bottom = pin.getBoundingClientRect().bottom - Math.max(seen * 0.05, turner.offsetHeight + 26);
    const box = desk.box.getBoundingClientRect();
    room = bottom - top - 20;
    middle = (top + bottom) / 2 - (box.top + box.height / 2);
  }

  function set(it: typeof desk, [x, y, z, rx, ry, rz, size]: Stand, out: number) {
    const u = it.wide / 100;
    it.body.style.transform = `translate3d(${(x * u).toFixed(1)}px, ${(y * u).toFixed(1)}px, ${(z * u).toFixed(1)}px) rotateX(${(rx - hold.y).toFixed(2)}deg) rotateY(${(ry + hold.x).toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${size.toFixed(4)})`;
    const pop = it.body.querySelector<HTMLElement>(".pop");
    if (pop) pop.style.transform = `translateZ(${(out * u).toFixed(1)}px)`;
    it.body.toggleAttribute("data-out", out > 0.02 && !!pop);
  }

  function place(now: number) {
    const opened = born < 0 ? 0 : (now - born) / 1000 / OPENING;
    const gone = at - spill;
    const swing = clamp(gone / (seen * SWING));
    const read = clamp(
      (gone / seen - SWING) / Math.max(0.2, (track.offsetHeight - pin.offsetHeight - spill) / seen - SWING - 0.06),
    );
    const turned = smooth(0, 1, opened) * (1 - smooth(0.06, 0.96, swing));
    const tilt = turned * (small ? 0.4 : 1);
    /** On a phone it stands above the part that stays, so it only goes back together once that's leaving. */
    const open = apart.now * (small ? 1 - smooth(0.55, 0.95, down) : 1 - smooth(0.04, 0.5, swing));
    const out = mix(OUT, APART.pop, open) * spring(opened * 1.25 - 0.3) * (1 - smooth(0.04, 0.72, swing));
    hold.reach = [mix(34, 24, open), 18];
    for (const sheet of desk.body.querySelectorAll<HTMLElement>(".sheet")) {
      const far = APART[sheet.dataset.sheet as "words" | "tap"] * open;
      sheet.style.transform = `translateZ(${((far * desk.wide) / 100).toFixed(1)}px)`;
    }
    desk.body.style.setProperty("--open", open.toFixed(3));
    desk.body.toggleAttribute("data-open", open > 0.004);

    // From the middle of the screen to where the windows stand beside the words.
    const beside = ((innerWidth * 0.685 - innerWidth / 2 - desk.off) / desk.wide) * 100;
    const under = (middle / desk.wide) * 100;
    const size = Math.min((innerWidth * 0.57) / desk.wide, (room * 0.94) / desk.box.offsetHeight);
    // Taken apart it's smaller, and turned further, to see between the layers. They come out to the right and down.
    const aside: Stand = [
      beside - open * 11,
      under - open * 4,
      -4,
      7 - open * 17 - lean.y * 5 * tilt,
      27 + open * 12 + lean.x * 8 * tilt,
      0,
      size * (1 - open * 0.22),
    ];
    const flat: Stand = [beside, under, -4, 0, 0, 0, size * 0.94];
    const first = blend(flat, aside, smooth(0, 1, opened));
    if (!small) set(desk, blend(first, FACING, smooth(0.14, 0.96, swing)), out);
    else {
      const up = smooth(0, 1, opened);
      set(
        desk,
        [-1 - open * 13, open * -9, 0, (9 - open * 19) * up, (26 - down * 34 + open * 13) * up, 0, 0.93 - open * 0.2],
        mix(OUT, APART.pop, open) * spring(opened * 1.25 - 0.3),
      );
    }

    const come = small ? smooth(0.06, 0.96, swing) : smooth(0.3, 1, swing);
    const away: Stand = small
      ? [0, 0, -14, 16 - lean.y * 5 * tilt, -27 + lean.x * 8 * tilt, 4, 0.94]
      : [150, 6, 40, 10, -58, 8, 1];
    set(phone, blend(away, FACING, come), small ? out * 1.6 : OUT * 1.6 * (1 - smooth(0.62, 1, swing)));
    phone.box.style.opacity = small ? "" : smooth(0.24, 0.42, swing).toFixed(3);

    for (const it of [desk, phone]) it.page.style.transform = `translateY(${(-read * it.long).toFixed(1)}px)`;
    if (!small) {
      // The words fade but stay put for a screen reader, and for someone tabbing back to them.
      const left = 1 - smooth(0.04, 0.36, swing);
      words.style.opacity = left.toFixed(3);
      words.style.pointerEvents = left < 0.5 ? "none" : "";
      root.style.setProperty("--facing", smooth(0.7, 1, swing).toFixed(3));
    } else if (words.style.opacity) {
      words.style.opacity = words.style.pointerEvents = "";
    }
    // Its buttons leave with it. On a phone they'd be left behind the menu, at the top of the part that stays.
    root.toggleAttribute("data-facing", small ? at > 0 : swing > 0.3);
    return opened < 1.3;
  }

  measure();
  const stop = addMover((dt, now) => {
    const box = track.getBoundingClientRect();
    if (box.bottom < -40) return false;
    if (born < 0) born = now;
    const goal = Math.max(0, parseFloat(getComputedStyle(pin).top) - box.top);
    at = at < 0 || Math.abs(goal - at) < 0.3 ? goal : mix(at, goal, ease(dt, 11));
    down = mix(down, Math.max(0, -root.getBoundingClientRect().top) / seen, ease(dt, 11));
    const live = hasMouse();
    lean.x = mix(lean.x, live ? pointer.x : 0, ease(dt, 4.5));
    lean.y = mix(lean.y, live ? pointer.y : 0, ease(dt, 4.5));
    const turning = hold.step(dt);
    const wanted = "apart" in root.dataset ? 1 : 0;
    // It springs open, and goes a little past.
    for (let left = dt; left > 0; left -= 0.012) {
      const t = Math.min(left, 0.012);
      apart.speed += ((wanted - apart.now) * 70 - apart.speed * 12) * t;
      apart.now += apart.speed * t;
    }
    const parting = Math.abs(wanted - apart.now) > 0.001 || Math.abs(apart.speed) > 0.004;
    if (!parting) Object.assign(apart, { now: wanted, speed: 0 });
    const opening = place(now);
    return (
      opening ||
      turning ||
      parting ||
      at !== goal ||
      Math.abs(lean.x - (live ? pointer.x : 0)) + Math.abs(lean.y - (live ? pointer.y : 0)) > 0.003
    );
  });

  const resized = new ResizeObserver(() => {
    measure();
    wake();
  });
  for (const el of [root, desk.page, phone.page]) resized.observe(el);
  const back = (event: FocusEvent) => {
    if (words.style.opacity && (event.target as HTMLElement).matches(":focus-visible")) scrollTo({ top: 0 });
  };
  words.addEventListener("focusin", back);
  followPointer();
  root.dataset.running = "";

  return () => {
    stop();
    hold.remove();
    resized.disconnect();
    words.removeEventListener("focusin", back);
    delete root.dataset.running;
  };
}
