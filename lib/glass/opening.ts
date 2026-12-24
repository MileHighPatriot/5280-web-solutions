import { addMover, clamp, ease, followPointer, isCalm, mix, pointer, smooth, wake } from "@/lib/motion";
import { CAP, createGlass, fontReady, type Glass, type Size, sizeOf, THICK } from "./engine";
import { createPace } from "./pace";

/**
 * The homepage's opening. The page you're on pulls back into a dark studio and comes apart into its
 * layers, one at a time as you scroll, then goes back together. The number on it is solid glass.
 *
 * Everything on the page is already there and readable without this (components/home/Opening.tsx and
 * app/styles/opening.css); this only moves it. One number runs the lot: `at`, from 0 to 6, which
 * follows the scroll and passes through the seven stops below.
 */

type Stop = {
  /** Turns, in degrees. */
  rx: number;
  ry?: number;
  rz: number;
  /** 1 when the layers are apart, 0 when they're one page. */
  open: number;
  /** The lowest and highest levels in view, which the camera frames. Left out, the page fills the screen. */
  from?: number;
  to?: number;
};

type Pose = { x: number; y: number; rx: number; ry: number; rz: number; k: number; open: number; look: number };
type Room = { x: number; y: number; w: number; h: number };

const stops: Stop[] = [
  { rx: 0, rz: 0, open: 0 },
  { rx: 58, rz: -34, open: 1, from: -2, to: 3 },
  { rx: 54, rz: -28, open: 1, from: -0.6, to: 2 },
  { rx: 47, rz: -22, open: 1, from: -0.4, to: 1 },
  { rx: 40, rz: -17, open: 1, from: -1.3, to: -1 },
  { rx: 49, rz: -26, open: 1, from: -2, to: -2 },
  { rx: 3, ry: -21, rz: 0, open: 0, from: 0, to: 0 },
];

/** From the bottom up: the level each layer is on while they're apart, and the stop it leaves after. */
const layers = [
  { name: "base", level: -2, leaves: 9 },
  { name: "google", level: -1, leaves: 4 },
  { name: "sheet", level: 0, leaves: 3 },
  { name: "words", level: 1, leaves: 3 },
  { name: "press", level: 2, leaves: 2 },
  { name: "glass", level: 3, leaves: 1 },
] as const;

/** How the glass leans back to face you once it's up, in degrees, and how far that lifts it, in capital heights. */
const LEAN = [34, 6, 8] as const;
const LIFT = 0.12;
/** Milliseconds the light inside keeps drifting after the last thing that moved. Then everything rests. */
const DRIFT = 3000;
/** How long the glass takes to come up out of the page the first time, in seconds. */
const RISE = 1.5;

const stance = (p: Pose) =>
  `translate3d(${p.x}px, ${p.y}px, 0) rotateX(${p.rx}deg) rotateY(${p.ry}deg) rotateZ(${p.rz}deg) scale3d(${p.k}, ${p.k}, ${p.k}) translateZ(${-p.look}px)`;

/** Sets the opening going. Returns a function that stops it and tidies up. */
export function runOpening(section: HTMLElement) {
  const find = <T extends HTMLElement = HTMLElement>(name: string) => section.querySelector<T>(`.op-${name}`)!;
  const root = document.documentElement;
  const studio = find("studio");
  const page = find("page");
  const number = find("number");
  const tell = find("tell");
  const copy = find("copy");
  const cue = find("cue");
  const where = find("where");
  const captions = find("captions");
  const canvas = find<HTMLCanvasElement>("glass");
  const steps = [...captions.querySelectorAll<HTMLElement>(".op-step")];
  const marks = [...where.children] as HTMLElement[];
  const sheets = new Map(layers.map(({ name }) => [name, find(name)]));
  const calm = isCalm();

  let W = 0;
  let H = 0;
  let eye = 1900;
  let gap = 200; // between levels, in pixels
  let unit = 1; // the height of a capital letter
  let lines = ["5280"];
  let size: Size = [3, 1];
  let middle: Size = [0, 0]; // of the number, from the middle of the page
  let clear = 1e5; // where the words start
  let poses: Pose[] = [];

  let goal = 0;
  let at = 0;
  let seen = true;
  let until = 0;
  let spent = 0;
  let born: number | null = null;
  let glass: Glass | null = null;
  let pace: ReturnType<typeof createPace> | null = null;
  let over = false;
  const lean = { x: 0, y: 0 };

  /** Finds the size and place at which everything in view at a stop fills the room there is for it. */
  function frame(stop: Stop, room: Room): Pose {
    const { rx, ry = 0, rz, open, from = 0, to = 0 } = stop;
    const pose: Pose = { x: 0, y: 0, rx, ry, rz, k: 1, open, look: ((from + to) / 2) * gap * open };
    if (stop.from === undefined) return pose;
    pose.k = 0.4;
    pose.x = room.x + room.w / 2 - W / 2;
    pose.y = room.y + room.h / 2 - H / 2;
    for (let i = 0; i < 9; i++) {
      const m = new DOMMatrix(stance(pose));
      const edge = { l: 1e9, t: 1e9, r: -1e9, b: -1e9 };
      for (const level of [from, to]) {
        const top = level === layers.at(-1)!.level;
        const z = level * gap * open;
        // The glass is smaller than the page, and leans back. Its front face is the one that counts.
        const plane = top ? m.translate(...middle, z + (THICK + LIFT) * unit).rotate(-LEAN[0], LEAN[1], LEAN[2]) : m;
        const [hw, hh] = top ? [(size[0] * unit) / 2, (size[1] * unit) / 2] : [W / 2, H / 2];
        for (const [sx, sy] of [
          [-1, -1],
          [1, -1],
          [1, 1],
          [-1, 1],
        ]) {
          const point = plane.transformPoint(new DOMPoint(sx * hw, sy * hh, top ? THICK * unit : z));
          const near = eye / (eye - point.z);
          const x = point.x * near + W / 2;
          const y = point.y * near + H / 2;
          edge.l = Math.min(edge.l, x);
          edge.r = Math.max(edge.r, x);
          edge.t = Math.min(edge.t, y);
          edge.b = Math.max(edge.b, y);
        }
      }
      pose.k *= Math.min(room.w / (edge.r - edge.l), room.h / (edge.b - edge.t)) ** 0.9;
      pose.x += room.x + room.w / 2 - (edge.l + edge.r) / 2;
      pose.y += room.y + room.h / 2 - (edge.t + edge.b) / 2;
    }
    return pose;
  }

  /** Where something is on the page, before the page moves. */
  function spot(el: HTMLElement) {
    let x = 0;
    let y = 0;
    for (let e: HTMLElement | null = el; e && e !== page; e = e.offsetParent as HTMLElement | null) {
      x += e.offsetLeft;
      y += e.offsetTop;
    }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  }

  /** Takes the measurements. The stylesheet decides where everything goes; this only asks it. */
  function layout() {
    W = studio.clientWidth;
    H = studio.clientHeight;
    const style = getComputedStyle(studio);
    const under = style.getPropertyValue("--under").trim() === "1"; // captions below the page, not beside it
    eye = parseFloat(style.perspective) || 1900;
    gap = H * (under ? 0.17 : 0.27);
    if (!CSS.supports("grid-template-rows: subgrid")) page.style.setProperty("--words", `${tell.offsetHeight}px`);

    const type = getComputedStyle(number);
    const now = type.getPropertyValue("--lines").trim() === "2" ? ["52", "80"] : ["5280"];
    if (now.length !== lines.length) {
      lines = now;
      glass?.say(lines).then(wake);
    }
    unit = parseFloat(type.fontSize) * CAP;
    const whole = sizeOf(lines);
    size = [whole.W, whole.H];
    const box = spot(number);
    middle = [box.x + box.w / 2 - W / 2, box.y + box.h / 2 - H / 2];
    clear = spot(tell).y + (under ? 10 : 4);

    const bar = spot(number.parentElement!).y;
    const beside = captions.getBoundingClientRect();
    const short = H < 520;
    const pad = under || short ? 14 : 34;
    const top = under || short ? bar - 4 : bar + 4;
    const left = Math.max(W * 0.4, beside.right + 30);
    const room = under
      ? { x: pad, y: top, w: W - pad * 2, h: beside.top - studio.getBoundingClientRect().top - 34 - top }
      : { x: left, y: top, w: W - left - pad, h: H - top - pad };
    poses = stops.map((stop) => frame(stop, room));
    pace?.fit();
  }

  /** The pose between two stops. It lingers at each one, so there's time to read. */
  function pose() {
    const i = clamp(Math.floor(at), 0, poses.length - 2);
    const t = smooth(0.1, 0.92, at - i);
    const [a, b] = [poses[i], poses[i + 1]];
    const between = (key: keyof Pose) => mix(a[key], b[key], t);
    return {
      x: between("x"),
      y: between("y"),
      rx: between("rx"),
      ry: between("ry"),
      rz: between("rz"),
      k: a.k * (b.k / a.k) ** t,
      open: between("open"),
      look: between("look"),
    };
  }

  function place(dt: number) {
    const p = pose();
    const flat = p.open < 0.001 && at < 1;
    const together = smooth(5.12, 5.85, at);
    const tilt = at > 0.5 ? 1 : 0;
    const how = flat ? "none" : stance({ ...p, rx: p.rx - lean.y * 3 * tilt, ry: p.ry + lean.x * 4 * tilt });
    page.style.transform = how;
    page.style.setProperty("--open", clamp(p.open * 1.5 + (at > 5 ? 0.55 * together : 0)).toFixed(3));
    page.style.setProperty("--sheer", clamp(p.open * 1.5).toFixed(3));
    copy.style.opacity = flat ? "0" : "1";

    const lift: Record<string, { z: number; gone: number }> = {};
    layers.forEach(({ name, level, leaves }, i) => {
      const gone = smooth(leaves + 0.2, leaves + 0.72, at) * (1 - smooth(5.1 + i * 0.08, 5.45 + i * 0.08, at));
      const z = level * gap * p.open + gone * gap * 2.6 + (at > 5 ? i * 0.6 : 0);
      lift[name] = { z, gone };
      if (name === "glass") return;
      const { style } = sheets.get(name)!;
      style.transform = flat ? "none" : `translateZ(${z.toFixed(2)}px)`;
      style.opacity = String(1 - gone);
      // The words and buttons fade but stay put for a screen reader, and for someone tabbing back to them.
      style.pointerEvents = gone > 0.5 ? "none" : "";
      style.visibility = level < 0 && (gone > 0.995 || p.open < 0.02) ? "hidden" : "visible";
    });

    // The caption for this stop, and how far along it is.
    const nearest = Math.round(at);
    const on = calm || Math.abs(at - nearest) < 0.4 ? nearest : 0;
    steps.forEach((step, i) => step.toggleAttribute("data-on", on === i + 1));
    marks.forEach((mark, i) => mark.toggleAttribute("data-on", Math.max(1, nearest) === i + 1));
    where.style.opacity = at > 0.6 ? "1" : "0";
    cue.style.opacity = at < 0.06 ? "1" : "0";

    if (!glass?.ready) return;
    const gone = lift.glass.gone;
    canvas.style.opacity = String(1 - gone);
    if (gone > 0.99) return;
    // The glass lies on the page and tips a little toward the pointer. Once it's up, it leans back to face you.
    const up = calm ? 1 : born === null ? 0 : smooth(0, RISE, (performance.now() - born) / 1000);
    const tip = calm ? 0 : 1 - clamp(p.open * 3);
    const face = smooth(0.35, 1, at) * (1 - smooth(5, 5.6, at));
    const base = flat ? new DOMMatrix() : new DOMMatrix(how);
    glass.matrix = base
      .translate(...middle, lift.glass.z + (glass.thick * up + tip * 0.1 * up + face * LIFT) * unit)
      .rotate(lean.y * -7 * tip - face * LEAN[0], lean.x * 7 * tip + face * LEAN[1], face * LEAN[2])
      .scale(unit, unit, unit);
    glass.sheet = base.translate(0, 0, lift.press.z * (1 - lift.press.gone));
    glass.half = [W / 2, H / 2];
    glass.clear = clear - H / 2 + p.open * 6000;
    glass.eye = eye;
    glass.rise = up;
    glass.light = [lean.x * 0.9 + Math.sin(at * 1.7) * 0.5, lean.y * 0.7];
    pace?.refit();
    glass.draw(!calm && spent > 0 ? dt : 0);
    section.dataset.drawn = "";
  }

  /** How far the visitor has scrolled, and what the site's top bar has under it. */
  function reach() {
    const box = section.getBoundingClientRect();
    goal = clamp(-box.top / (section.offsetHeight - H)) * (stops.length - 1);
    seen = box.bottom > -20;
    if (box.bottom > 36) root.dataset.opening = goal > 0.12 ? "night" : "day";
    else delete root.dataset.opening;
  }

  const stopClock = addMover((dt, now) => {
    if (!poses.length) return false;
    if (!seen) {
      // Someone jumped past it. Finish out of sight, so it isn't left half apart.
      if (at === goal) return false;
      at = goal;
      place(0);
      return false;
    }
    at = calm ? Math.round(goal) : Math.abs(goal - at) < 0.0004 ? goal : mix(at, goal, ease(dt, 8));
    const x = calm ? 0 : pointer.x;
    const y = calm ? 0 : pointer.y;
    lean.x = mix(lean.x, x, ease(dt, 5));
    lean.y = mix(lean.y, y, ease(dt, 5));
    const stirred = at !== goal || Math.abs(lean.x - x) + Math.abs(lean.y - y) > 0.002;
    const rising = born !== null && performance.now() - born < RISE * 1000 + 100;
    if (stirred || rising) until = now + DRIFT;
    spent = Math.max(0, until - now);
    place(dt);
    const more = stirred || rising || (spent > 0 && !calm && !!glass?.ready);
    if (glass?.ready && pace && !pace.felt(now, more)) glass.giveUp();
    return more;
  });

  const onScroll = () => {
    reach();
    wake();
  };
  // Someone moving by keyboard to a button on the page gets the page back in one piece.
  const onFocus = () => {
    if (at > 0.12) scrollTo({ top: 0, behavior: calm ? "instant" : "smooth" });
  };
  let settle: ReturnType<typeof setTimeout> | undefined;
  const again = () => {
    if (over) return;
    layout();
    reach();
    wake();
  };
  const resized = new ResizeObserver(() => {
    clearTimeout(settle);
    settle = setTimeout(() => (studio.clientWidth !== W || studio.clientHeight !== H) && again(), 120);
  });

  followPointer();
  addEventListener("scroll", onScroll, { passive: true });
  page.addEventListener("focusin", onFocus);

  fontReady("5280").then((ok) => {
    if (over) return;
    again();
    resized.observe(studio);
    if (!ok) return;
    glass = createGlass(canvas, {
      gone: () => {
        section.removeAttribute("data-drawn");
        wake();
      },
    });
    if (!glass) return;
    pace = createPace(glass, canvas);
    pace.fit();
    glass.say(lines).then((done) => {
      if (!done) return;
      born = performance.now();
      wake();
    });
  });

  return () => {
    over = true;
    stopClock();
    clearTimeout(settle);
    resized.disconnect();
    removeEventListener("scroll", onScroll);
    page.removeEventListener("focusin", onFocus);
    section.removeAttribute("data-drawn");
    delete root.dataset.opening;
    glass?.remove();
  };
}
