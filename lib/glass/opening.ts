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
 *
 * While it's apart it can be handled too: drag to turn it, and tap a layer (or press its button) to bring
 * that layer forward with what it's for. Scrolling always wins: move on, and it goes back in the stack.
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

type Pose = { x: number; y: number; z?: number; rx: number; ry: number; rz: number; k: number; open: number; look: number };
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
/** The page is open sky, so the glass is lit nearly as it is in the dark: 0 is paper, 1 is the studio. */
const SKY = 0.9;
/** Milliseconds the light inside keeps drifting after the last thing that moved. Then everything rests. */
const DRIFT = 3000;
/** How long the glass takes to come up out of the page the first time, in seconds. */
const RISE = 1.5;

/** Which caption goes with each layer, counting from 0. The sky and the words on it are one part of the page. */
const tells: Record<string, number> = { glass: 0, press: 1, words: 2, sheet: 2, google: 3, base: 4 };
/** The layer each button brings forward. */
const opens = ["glass", "press", "words", "google", "base"];
/** How a layer stands once it's in front of you. */
const FRONT: Stop = { rx: 5, ry: -15, rz: 0, open: 0, from: 0, to: 0 };
/** Pixels a press can wander and still be a tap. */
const SLIP = 7;
/** How far the stack can be tipped either way, in degrees. */
const TIP = 24;

const stance = (p: Pose) =>
  `translate3d(${p.x}px, ${p.y}px, ${p.z ?? 0}px) rotateX(${p.rx}deg) rotateY(${p.ry}deg) rotateZ(${p.rz}deg) scale3d(${p.k}, ${p.k}, ${p.k}) translateZ(${-p.look}px)`;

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

  const close = find<HTMLButtonElement>("close");
  const said = find("said");
  let room: Room = { x: 0, y: 0, w: 1, h: 1 };
  let front: Pose = { x: 0, y: 0, rx: 0, ry: 0, rz: 0, k: 1, open: 0, look: 0 };
  /** The stack as it has been turned by hand, in degrees, and how fast it's still going. */
  const turn = { spin: 0, tip: 0, speed: 0, from: 0, home: true };
  let grab: { id: number; x: number; y: number; t: number; moved: boolean } | null = null;
  let picked: string | null = null;
  let pickedAt = 0;
  /** How far forward each layer has come, from 0 to 1. */
  const out: Record<string, number> = Object.fromEntries(layers.map(({ name }) => [name, 0]));
  /** Each layer as it was last placed, to tell which one is under a finger. */
  const placed: { name: string; m: DOMMatrix; hw: number; hh: number }[] = [];
  let apart = false;

  /** Finds the size and place at which everything in view at a stop fills the room there is for it. */
  function frame(stop: Stop, room: Room, spin = 0): Pose {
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
        const plane = top
          ? m
              .translate(...middle, z + (THICK + LIFT) * unit)
              .rotate(0, 0, -spin)
              .rotate(-LEAN[0], LEAN[1], LEAN[2])
          : m;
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
    room = under
      ? { x: pad, y: top, w: W - pad * 2, h: beside.top - studio.getBoundingClientRect().top - 58 - top }
      : { x: left, y: top, w: W - left - pad, h: H - top - pad };
    poses = stops.map((stop) => frame(stop, room));
    // A layer in front leaves room for the button that puts it back.
    front = frame(FRONT, { ...room, h: room.h - (short ? 0 : 64) });
    pace?.fit();
  }

  /** The pose between two stops. It lingers at each one, so there's time to read. */
  function pose() {
    const i = clamp(Math.floor(at), 0, poses.length - 2);
    const t = smooth(0.1, 0.92, at - i);
    const turned = Math.abs(turn.spin) + Math.abs(turn.tip) > 0.01;
    // Turned by hand, it's framed again from where it is now, so it always fits and never covers the words.
    const [a, b] = [i, i + 1].map((k) => {
      const stop = stops[k];
      if (!turned || !stop.open) return poses[k];
      return frame({ ...stop, rx: stop.rx + turn.tip, rz: stop.rz + turn.spin }, room, turn.spin);
    });
    const between = (key: Exclude<keyof Pose, "z">) => mix(a[key], b[key], t);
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
    const most = Math.max(...Object.values(out));
    const whole = { ...p, rx: p.rx - lean.y * 3 * tilt, ry: p.ry + lean.x * 4 * tilt, z: -900 * most };
    const how = flat ? "none" : stance(whole);
    const base = flat ? new DOMMatrix() : new DOMMatrix(how);
    page.style.transform = how;
    page.style.setProperty("--open", clamp(p.open * 1.5 + (at > 5 ? 0.55 * together : 0)).toFixed(3));
    page.style.setProperty("--sheer", clamp(p.open * 1.5).toFixed(3));
    copy.style.opacity = flat ? "0" : "1";

    const isApart = p.open > 0.6;
    if (isApart !== apart) section.toggleAttribute("data-apart", (apart = isApart));

    placed.length = 0;
    const back = most > 0.001 ? base.inverse() : null;
    const lift: Record<string, { z: number; gone: number }> = {};
    layers.forEach(({ name, level, leaves }, i) => {
      const left = smooth(leaves + 0.2, leaves + 0.72, at) * (1 - smooth(5.1 + i * 0.08, 5.45 + i * 0.08, at));
      const z = level * gap * p.open + left * gap * 2.6 + (at > 5 ? i * 0.6 : 0);
      const o = out[name];
      // Whatever isn't in front stands back and dims. The glass is drawn over the page, so it goes altogether.
      const others = Math.max(0, ...layers.map((layer) => (layer.name === name ? 0 : out[layer.name])));
      const dim = (1 - o) * others * (name === "glass" ? 1 : 0.8);
      const gone = 1 - (1 - left * (1 - o)) * (1 - dim);
      lift[name] = { z, gone };
      if (name === "glass") return;
      const { style } = sheets.get(name)!;
      let m = base.translate(0, 0, z);
      if (o > 0.001 && back) {
        const rz = Math.round(whole.rz / 360) * 360;
        const to = { ...front, rx: front.rx - lean.y * 4, ry: front.ry + lean.x * 6 };
        m = new DOMMatrix(
          stance({
            x: mix(whole.x, to.x, o),
            y: mix(whole.y, to.y, o),
            z: mix(whole.z, 0, o),
            rx: mix(whole.rx, to.rx, o),
            ry: mix(whole.ry, to.ry, o),
            rz: mix(whole.rz, rz, o),
            k: whole.k * (to.k / whole.k) ** o,
            look: mix(whole.look - z, 0, o),
            open: 0,
          }),
        );
        style.transform = back.multiply(m).toString();
      } else style.transform = flat ? "none" : `translateZ(${z.toFixed(2)}px)`;
      if (gone < 0.9) placed.push({ name, m, hw: W / 2, hh: H / 2 });
      style.opacity = String(1 - gone);
      // The words and buttons fade but stay put for a screen reader, and for someone tabbing back to them.
      style.pointerEvents = gone > 0.5 ? "none" : "";
      style.visibility = level < 0 && (gone > 0.995 || p.open < 0.02) ? "hidden" : "visible";
    });

    // The caption for this stop, and how far along it is.
    const nearest = Math.round(at);
    const on = picked ? tells[picked] + 1 : calm || Math.abs(at - nearest) < 0.4 ? nearest : 0;
    steps.forEach((step, i) => step.toggleAttribute("data-on", on === i + 1));
    marks.forEach((mark, i) => mark.toggleAttribute("data-on", (picked ? on : Math.max(1, nearest)) === i + 1));
    where.toggleAttribute("data-there", at > 0.6);
    cue.style.opacity = at < 0.06 ? "1" : "0";

    if (!glass?.ready) return;
    const { gone } = lift.glass;
    canvas.style.opacity = String(1 - gone);
    if (gone > 0.99) return;
    // The glass lies on the page and tips a little toward the pointer. Once it's up, it leans back to face you.
    const up = calm ? 1 : born === null ? 0 : smooth(0, RISE, (performance.now() - born) / 1000);
    const tip = calm ? 0 : 1 - clamp(p.open * 3);
    const face = smooth(0.35, 1, at) * (1 - smooth(5, 5.6, at));
    // However the stack is turned, the number keeps facing you.
    glass.matrix = base
      .translate(...middle, lift.glass.z + (glass.thick * up + tip * 0.1 * up + face * LIFT) * unit)
      .rotate(0, 0, -turn.spin * face)
      .rotate(lean.y * -7 * tip - face * LEAN[0], lean.x * 7 * tip + face * LEAN[1], face * LEAN[2])
      .scale(unit, unit, unit);
    if (out.glass > 0.001) {
      const k = Math.min((room.w * 0.8) / size[0], (room.h * 0.62) / size[1]);
      const to = new DOMMatrix()
        .translate(room.x + room.w / 2 - W / 2, room.y + room.h * 0.45 - H / 2, 0)
        .rotate(6 - lean.y * 14, -20 + lean.x * 22, 0)
        .scale(k, k, k)
        .toFloat64Array();
      glass.matrix = DOMMatrix.fromFloat64Array(
        glass.matrix.toFloat64Array().map((value, i) => mix(value, to[i], out.glass)),
      );
    }
    if (gone < 0.9) placed.push({ name: "glass", m: glass.matrix, hw: size[0] / 2, hh: size[1] / 2 });
    glass.sheet = base.translate(0, 0, lift.press.z * (1 - lift.press.gone));
    glass.half = [W / 2, H / 2];
    glass.dark = SKY;
    glass.clear = clear - H / 2 + p.open * 6000;
    glass.eye = eye;
    glass.rise = up;
    glass.light = [lean.x * 0.9 + Math.sin(at * 1.7) * 0.5, lean.y * 0.7];
    pace?.refit();
    glass.draw(!calm && spent > 0 ? dt : 0);
    section.dataset.drawn = "";
  }

  /** The layer under a point on the screen: the nearest to you, which is the last one placed. */
  function under(x: number, y: number) {
    const box = studio.getBoundingClientRect();
    const [px, py] = [x - box.left - W / 2, y - box.top - H / 2];
    const inside = ({ m, hw, hh }: (typeof placed)[number]) => {
      const corners = [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ].map(([sx, sy]) => {
        const point = m.transformPoint(new DOMPoint(sx * hw, sy * hh, 0));
        const near = eye / (eye - point.z);
        return [point.x * near, point.y * near];
      });
      const sides = corners.map(([ax, ay], i) => {
        const [bx, by] = corners[(i + 1) % 4];
        return Math.sign((bx - ax) * (py - ay) - (by - ay) * (px - ax));
      });
      return sides.every((side) => side >= 0) || sides.every((side) => side <= 0);
    };
    const there = placed.filter(inside);
    return (there.find(({ name }) => name === picked) ?? there.at(-1))?.name ?? null;
  }

  /** Brings a layer forward, or puts whichever one is out back in the stack. */
  function pick(name: string | null) {
    if (name === picked) return;
    // Closing from the button that's about to go: leave whoever pressed it on the layer's own button.
    if (!name && picked && document.activeElement === close)
      (marks[tells[picked]] as HTMLElement).focus({ preventScroll: true });
    picked = name;
    pickedAt = goal;
    Object.assign(turn, { speed: 0 });
    section.toggleAttribute("data-picked", !!name);
    close.inert = !name;
    sheets.forEach((sheet, key) => sheet.toggleAttribute("data-picked", key === name));
    marks.forEach((mark, i) => mark.matches("button") && mark.setAttribute("aria-pressed", String(!!name && tells[name] === i)));
    said.textContent = name ? steps[tells[name]].innerText : "";
    hover(null);
    wake();
  }

  function hover(name: string | null) {
    sheets.forEach((sheet, key) => sheet.toggleAttribute("data-over", key === name && !picked));
    studio.toggleAttribute("data-over", !!name && !picked);
  }

  /** How far the visitor has scrolled, and what the site's top bar has under it. */
  function reach() {
    const box = section.getBoundingClientRect();
    goal = clamp(-box.top / (section.offsetHeight - H)) * (stops.length - 1);
    seen = box.bottom > -20;
    if (box.bottom > 36) root.dataset.opening = "night";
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
    // Scrolling on puts everything back the way the scroll left it.
    if (picked && Math.abs(goal - pickedAt) > 0.3) pick(null);
    if (!grab && Math.abs(goal - turn.from) > 0.3) turn.home = true;
    let handled = !!grab?.moved;
    if (!handled) {
      if (turn.home) {
        // The short way round.
        turn.spin -= Math.round(turn.spin / 360) * 360;
        const step = calm ? 1 : ease(dt, 6);
        turn.spin = Math.abs(turn.spin) < 0.05 ? 0 : mix(turn.spin, 0, step);
        turn.tip = Math.abs(turn.tip) < 0.05 ? 0 : mix(turn.tip, 0, step);
        handled = turn.spin !== 0 || turn.tip !== 0;
      } else if (Math.abs(turn.speed) > 1) {
        turn.spin += turn.speed * dt;
        turn.speed *= Math.exp(-dt * 3.4);
        handled = true;
      }
    }
    for (const { name } of layers) {
      const to = name === picked ? 1 : 0;
      if (out[name] === to) continue;
      out[name] = calm || Math.abs(out[name] - to) < 0.002 ? to : mix(out[name], to, ease(dt, to ? 9 : 12));
      handled = true;
    }
    const stirred = handled || at !== goal || Math.abs(lean.x - x) + Math.abs(lean.y - y) > 0.002;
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
  // Tabbing to a layer's button from the top of the page takes the page apart, so there's something to see.
  const onMark = () => {
    if (goal > 0.6) return;
    const top = section.offsetTop + (section.offsetHeight - H) / (stops.length - 1);
    scrollTo({ top, behavior: calm ? "instant" : "smooth" });
  };

  const onDown = (event: PointerEvent) => {
    if (grab || !apart || picked || event.button || (event.target as Element).closest("button")) return;
    grab = { id: event.pointerId, x: event.clientX, y: event.clientY, t: event.timeStamp, moved: false };
    turn.speed = 0;
  };
  const onMove = (event: PointerEvent) => {
    if (!grab) {
      if (event.pointerType === "mouse") hover(apart ? under(event.clientX, event.clientY) : null);
      return;
    }
    if (event.pointerId !== grab.id) return;
    const [dx, dy] = [event.clientX - grab.x, event.clientY - grab.y];
    if (!grab.moved) {
      if (Math.hypot(dx, dy) < SLIP) return;
      grab.moved = true;
      studio.setPointerCapture(grab.id);
      section.dataset.held = "";
      section.dataset.turned = "";
      hover(null);
      Object.assign(turn, { home: false, from: goal });
    }
    // The near side goes the way your hand does.
    const step = -dx * (W < 860 ? 0.5 : 0.3);
    const time = Math.max(1, event.timeStamp - grab.t) / 1000;
    turn.spin += step;
    turn.speed = calm ? 0 : mix(turn.speed, clamp(step / time, -420, 420), 0.5);
    // Tipping gets stiffer the further it goes.
    if (event.pointerType !== "touch") turn.tip = clamp(turn.tip - dy * 0.16 * (1 - (turn.tip / TIP) ** 2 * 0.9), -TIP, TIP);
    Object.assign(grab, { x: event.clientX, y: event.clientY, t: event.timeStamp });
    wake();
  };
  let dragged = false;
  const onUp = (event: PointerEvent) => {
    if (!grab || event.pointerId !== grab.id) return;
    dragged = grab.moved && event.type === "pointerup";
    // Held still before letting go: it stays where it was put.
    if (event.timeStamp - grab.t > 90) turn.speed = 0;
    grab = null;
    delete section.dataset.held;
    wake();
  };
  const onClick = (event: MouseEvent) => {
    const wasDrag = dragged;
    dragged = false;
    const target = event.target as Element;
    const button = target.closest("button");
    if (button) {
      const i = marks.indexOf(button);
      if (i >= 0) pick(picked && tells[picked] === i ? null : opens[i]);
      else pick(null);
      return;
    }
    if (wasDrag || !apart || target.closest("a")) return;
    const name = under(event.clientX, event.clientY);
    if (picked) {
      if (name !== picked) pick(null);
    } else if (name) pick(name);
  };
  const onLeave = () => hover(null);
  const onKey = (event: KeyboardEvent) => event.key === "Escape" && pick(null);

  let settle: ReturnType<typeof setTimeout> | undefined;
  const again = () => {
    // On its way out, the page can be gone before this is told.
    if (over || !studio.clientWidth) return;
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
  where.addEventListener("focusin", onMark);
  studio.addEventListener("pointerdown", onDown);
  studio.addEventListener("pointermove", onMove);
  studio.addEventListener("pointerup", onUp);
  studio.addEventListener("pointercancel", onUp);
  studio.addEventListener("pointerleave", onLeave);
  studio.addEventListener("click", onClick);
  addEventListener("keydown", onKey);
  where.inert = false;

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
    where.removeEventListener("focusin", onMark);
    studio.removeEventListener("pointerdown", onDown);
    studio.removeEventListener("pointermove", onMove);
    studio.removeEventListener("pointerup", onUp);
    studio.removeEventListener("pointercancel", onUp);
    studio.removeEventListener("pointerleave", onLeave);
    studio.removeEventListener("click", onClick);
    removeEventListener("keydown", onKey);
    section.removeAttribute("data-drawn");
    delete root.dataset.opening;
    glass?.remove();
  };
}
