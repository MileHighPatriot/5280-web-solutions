import { type Color, lens, type View } from "@/lib/gl";
import { createPace } from "@/lib/glass/pace";
import imageLoader from "@/lib/image-loader";
import {
  addMover,
  clamp,
  ease,
  followPointer,
  hasMouse,
  isCalm,
  isSmall,
  mix,
  pointer,
  smooth,
  wake,
} from "@/lib/motion";
import { createWall, type Screen } from "./draw";
import { SCREENS } from "./shader";

/**
 * The wall of example sites on the industries page (components/industries/WallStage.tsx): six across,
 * three down, on the inside of a drum. The eye stands back to see them all, and goes up to whichever
 * ones match what someone types. Sizes are in heights of a screen.
 */

export const COLUMNS = 6;
const ROWS = SCREENS / COLUMNS;
const WIDE = 1.6;
const RADIUS = 5.6;
const STEP = (WIDE + 0.09) / RADIUS;
/** Seconds the wall takes to come on, and how far it swings around meanwhile. */
const OPENING = 2.4;
const SWING = 0.5;
/** How far a screen comes out of the wall when you point at it, and when you go up to it. */
const NUDGE = 0.1;
const FORWARD = 0.34;

type Spot = readonly [x: number, y: number, z: number];

/** Something that follows a target without starting or stopping short. */
type Follower = { now: number; speed: number };

function follow(it: Follower, to: number, dt: number, quick: number) {
  const off = it.now - to;
  const push = (it.speed + quick * off) * dt;
  const left = Math.exp(-quick * dt);
  it.speed = (it.speed - quick * push) * left;
  it.now = to + (off + push) * left;
}

/** Where a flat thing in the room lands on the page, as a CSS transform. Its corner, then a step across and a step down. */
function lay(matrix: number[], [w, h]: [number, number], corner: Spot, across: Spot, down: Spot) {
  const see = ([x, y, z]: Spot, one: number) => {
    const clip = [0, 1, 3].map((k) => matrix[k] * x + matrix[k + 4] * y + matrix[k + 8] * z + matrix[k + 12] * one);
    return [((clip[0] + clip[2]) / 2) * w, ((clip[2] - clip[1]) / 2) * h, clip[2]];
  };
  const [u, v, p] = [see(across, 0), see(down, 0), see(corner, 1)];
  if (p[2] < 0.05) return "scale(0)";
  const part = ([x, y, one]: number[]) =>
    `${(x / p[2]).toFixed(6)},${(y / p[2]).toFixed(6)},0,${(one / p[2]).toFixed(9)}`;
  return `matrix3d(${part(u)},${part(v)},0,0,1,0,${part(p)})`;
}

export async function runWall(root: HTMLElement, gone: () => void) {
  const stage = root.querySelector<HTMLElement>(".wall-stage")!;
  const canvas = stage.querySelector("canvas")!;
  const space = root.querySelector<HTMLElement>(".wall-space")!;
  const names = [...root.querySelectorAll<HTMLElement>(".wall-names li")];
  const close = root.querySelector<HTMLElement>(".wall-close")!;
  const calm = isCalm();

  const wall = await createWall(canvas, { radius: RADIUS, wide: WIDE, tall: 1 }, gone);
  if (!wall || !root.isConnected) {
    wall?.remove();
    if (root.isConnected) gone();
    return null;
  }

  /* ---- The pictures ---- */
  const colors: Color[] = [];
  try {
    const picture = await fetch(imageLoader({ src: "/made/sites.jpg", width: isSmall() ? 1920 : 3072 }));
    const image = await createImageBitmap(await picture.blob());
    if (!root.isConnected) return (wall.remove(), null);
    wall.hold(image, COLUMNS);
    const pen = document.createElement("canvas").getContext("2d")!;
    Object.assign(pen.canvas, { width: COLUMNS, height: ROWS });
    pen.imageSmoothingQuality = "high";
    pen.drawImage(image, 0, 0, COLUMNS, ROWS);
    const { data } = pen.getImageData(0, 0, COLUMNS, ROWS);
    for (let i = 0; i < SCREENS; i++) colors.push([0, 1, 2].map((k) => data[i * 4 + k] / 255) as Color);
    image.close();
  } catch {
    // Offline, or a picture this browser can't open.
    wall.remove();
    gone();
    return null;
  }
  const pace = createPace(wall, canvas);

  /* ---- How it's hung ---- */
  const screens: Screen[] = names.map((_, i) => ({
    way: ((i % COLUMNS) - (COLUMNS - 1) / 2) * STEP,
    foot: 0,
    lit: 0,
    out: 0,
  }));
  let size: [number, number] = [1, 1];
  let small = false;
  let open = 0.5;
  /** Behind the middle of the room, to see it all from. */
  let back = 1.6;
  /** Page pixels to a screen's height, from there. */
  let px = 100;
  let gap = 0.2;
  let middle = 1.8;
  /** How far above the middle of the wall the eye is, so its top edge looks nearly level. */
  let above = 1;
  /** Which way you face to begin with. */
  let start = 0;
  let zone = { top: 0, height: 1, width: 1 };
  /** The same, without what's below the window. */
  let seen = { top: 0, height: 1, width: 1 };

  function hang() {
    const box = stage.getBoundingClientRect();
    const free = space.getBoundingClientRect();
    size = [box.width, box.height];
    zone = { top: free.top - box.top, height: free.height, width: free.width };
    seen = { ...zone, height: clamp(innerHeight - free.top - scrollY - 8, zone.height * 0.75, zone.height) };
    small = isSmall();
    const label = small ? 23 : 27;
    back = small ? 0.6 : 1.7;
    // Three rows, a name under each, and some floor.
    px = (zone.height * (small ? 0.9 : 0.8) - ROWS * label) / ROWS;
    gap = label / px;
    open = size[1] / (2 * px * (RADIUS + back));
    const base = 0.08 + gap;
    screens.forEach((it, i) => (it.foot = base + (ROWS - 1 - Math.floor(i / COLUMNS)) * (1 + gap)));
    middle = base - gap + (ROWS * (1 + gap)) / 2;
    above = (small ? 0.12 : 0.27) * ROWS * (1 + gap);
    const wide = Math.round(WIDE * px);
    for (const name of names) name.style.width = `${wide}px`;
    // On a narrow screen it starts nearer the left, and there's more to come on the right.
    start = small ? -clamp((COLUMNS - size[0] / (px * (WIDE + 0.09))) / 2) * STEP : 0;
    root.style.setProperty("--near", `${Math.round(nearest() * WIDE)}px`);
  }

  /** Page pixels to a screen's height when you've gone right up to it. */
  const nearest = () => Math.min((seen.height - (small ? 58 : 76)) * 0.94, (zone.width * (small ? 0.92 : 0.6)) / WIDE);

  /* ---- Where the eye goes ---- */
  let found: number[] | null = null;
  let picked = -1;
  let born: number | null = null;
  /** Which screen the live copy of a site is on. */
  let shown = -1;
  const lean = { x: 0, y: 0 };
  /** How much of the names shows. The one you've gone up to has its own. */
  let named = 1;
  const pan = { now: 0, held: false, from: 0, at: 0 };
  const eye = {
    way: { now: 0, speed: 0 },
    r: { now: 0, speed: 0 },
    y: { now: 0, speed: 0 },
    rise: { now: 0, speed: 0 },
  };

  /** Which way, how far from the middle of the room, how high, and how far down the picture that lands. */
  function goal() {
    const centre = zone.top + zone.height * (small ? 0.48 : 0.45);
    const home = {
      way: start + pan.now,
      r: -back,
      y: middle + above,
      rise: 1 - (2 * centre) / size[1] + above / (open * (RADIUS + back)),
    };
    if (!found?.length) return home;
    const columns = found.map((i) => i % COLUMNS);
    const rows = found.map((i) => Math.floor(i / COLUMNS));
    const [left, right, top, bottom] = [
      Math.min(...columns),
      Math.max(...columns),
      Math.min(...rows),
      Math.max(...rows),
    ];
    const way = ((left + right) / 2 - (COLUMNS - 1) / 2) * STEP;
    if (right - left > (small ? 0 : 1)) return { ...home, way: small ? way : way * 0.4 };
    const alone = found.length === 1;
    const across = (right - left + 1) * (WIDE + 0.09);
    const down = (bottom - top + 1) * (1 + gap);
    const near = alone ? nearest() : Math.min((zone.height * 0.92) / down, (zone.width * 0.94) / across, nearest());
    const foot = screens[bottom * COLUMNS + left].foot;
    const y = alone ? foot + 0.5 : foot - gap + down / 2;
    const spot = alone ? seen.top + (seen.height - (small ? 58 : 76)) / 2 : zone.top + zone.height / 2;
    return { way, r: RADIUS - (alone ? FORWARD : 0) - size[1] / (2 * open * near), y, rise: 1 - (2 * spot) / size[1] };
  }

  const opened = () => (calm ? 1 : born === null ? 0 : clamp((performance.now() - born) / 1000 / OPENING));

  function look(): View {
    const swing = SWING * (1 - opened()) ** 3;
    const near = smooth(-back, RADIUS - 2.4, eye.r.now);
    const way = eye.way.now + swing + lean.x * mix(small ? 0 : 0.13, 0.02, near);
    const r = eye.r.now - swing * 1.6;
    return {
      x: Math.sin(way) * r,
      z: -Math.cos(way) * r,
      y: eye.y.now + lean.y * mix(-0.1, -0.03, near),
      turn: -way,
      open,
      shift: [0, eye.rise.now],
    };
  }

  function place(dt: number, live: boolean) {
    const since = born === null || calm ? 99 : (performance.now() - born) / 1000;
    const alone = found?.length === 1 ? found[0] : -1;
    let moving = false;
    screens.forEach((it, i) => {
      // They come on in a wave from the right, the way the eye swings.
      const on = smooth(0, 0.55, since - 0.1 - (COLUMNS - 1 - (i % COLUMNS)) * 0.16 - Math.floor(i / COLUMNS) * 0.1);
      const match = !found || found.includes(i);
      const pointed = live && picked >= 0 && !found?.length;
      const lit = (match ? (pointed && picked !== i ? 0.42 : 1) : found!.length ? 0.07 : 0.2) * on;
      const out = i === alone ? FORWARD : pointed && picked === i ? NUDGE : 0;
      const t = calm ? 1 : ease(dt, 7);
      moving ||= Math.abs(it.lit - lit) > 0.004 || Math.abs(it.out - out) > 0.002;
      it.lit = Math.abs(it.lit - lit) < 0.004 ? lit : mix(it.lit, lit, since < 2 ? 1 : t);
      it.out = Math.abs(it.out - out) < 0.002 ? out : mix(it.out, out, t);
    });
    return moving;
  }

  /** The corner of a screen, and a page pixel's step across it, for something so many pixels wide. */
  function corner({ way, foot, out }: Screen, wide: number) {
    const r = RADIUS - out;
    const flat = smooth(0, 0.2, out);
    const half = WIDE / 2;
    const [left, right] = [-1, 1].map((side) => {
      const bent = way + (side * half) / RADIUS;
      return [
        mix(Math.sin(bent) * r, Math.sin(way) * r + Math.cos(way) * half * side, flat),
        mix(-Math.cos(bent) * r, -Math.cos(way) * r + Math.sin(way) * half * side, flat),
      ];
    });
    return [
      [left[0], foot + 1, left[1]],
      [(right[0] - left[0]) / wide, 0, (right[1] - left[1]) / wide],
      [0, -WIDE / wide, 0],
    ] as const;
  }

  function draw(settled: boolean) {
    pace.refit();
    const view = look();
    const { matrix } = lens(view, size[0] / size[1]);
    // The room takes the color of whatever is on in front of you.
    const light: Color = [0, 0, 0];
    let all = 0.001;
    screens.forEach((it, i) => {
      const weight = it.lit * Math.max(0, Math.cos(it.way + view.turn)) ** 6;
      all += weight;
      for (const k of [0, 1, 2]) light[k] += colors[i][k] * weight;
    });
    const on = Math.min(1, all / 3);
    wall!.draw(screens, view, light.map((part) => (part / all) * on) as Color);

    const wide = Math.round(WIDE * px);
    names.forEach((name, i) => {
      name.style.transform = lay(matrix, size, ...corner(screens[i], wide));
      name.style.setProperty("--lit", (smooth(0.1, 0.9, screens[i].lit) * named).toFixed(3));
    });
    if (shown < 0) return;
    close.style.transform = lay(matrix, size, ...corner(screens[shown], Math.round(nearest() * WIDE)));
    if (settled && found?.[0] === shown) close.dataset.near = "";
    else delete close.dataset.near;
  }

  hang();
  {
    const home = goal();
    for (const key of ["way", "r", "y", "rise"] as const) eye[key].now = home[key];
  }

  const stop = addMover((dt, now) => {
    const box = root.getBoundingClientRect();
    if (box.bottom < -40 || box.top > innerHeight + 40) return false;
    const live = !calm && hasMouse();
    // On a phone the wall goes by sideways as you scroll, and you can push it along.
    let passing = false;
    if (small && !pan.held) {
      const past = clamp(-box.top / (box.height * 0.8));
      const to = calm ? 0 : past * -start * 4;
      passing = Math.abs(pan.now - to) > 0.0005;
      pan.now = passing ? mix(pan.now, to, ease(dt, 6)) : to;
    }
    lean.x = mix(lean.x, live ? pointer.x : 0, ease(dt, 4));
    lean.y = mix(lean.y, live ? pointer.y : 0, ease(dt, 4));
    const to = goal();
    let away = 0;
    for (const key of ["way", "r", "y", "rise"] as const) {
      if (calm) Object.assign(eye[key], { now: to[key], speed: 0 });
      else follow(eye[key], to[key], dt, 3.6);
      away = Math.max(away, Math.abs(eye[key].now - to[key]));
      if (Math.abs(eye[key].now - to[key]) + Math.abs(eye[key].speed) < 0.0004)
        Object.assign(eye[key], { now: to[key], speed: 0 });
    }
    named = mix(named, found?.length === 1 ? 0 : 1, calm ? 1 : ease(dt, 9));
    const changing = place(dt, live);
    draw(away < 0.02);
    const leaning = Math.abs(lean.x - (live ? pointer.x : 0)) + Math.abs(lean.y - (live ? pointer.y : 0)) > 0.003;
    const more =
      changing ||
      passing ||
      away > 0.0004 ||
      leaning ||
      pan.held ||
      (born !== null && !calm && now - born < (OPENING + 0.6) * 1000);
    if (!pace.felt(now, more)) gone();
    return more;
  });

  const resized = new ResizeObserver(() => {
    const before = size;
    hang();
    // Phones resize the page when their address bar hides, which is no reason to start over.
    if (before[0] !== size[0] || Math.abs(before[1] - size[1]) > 2) pace.fit();
    wake();
  });
  resized.observe(stage);
  resized.observe(space);
  followPointer();

  /* A finger, or a held mouse button, pushes the wall sideways. */
  const down = (event: PointerEvent) => {
    if (!small || found?.length) return;
    Object.assign(pan, { held: true, from: event.clientX, at: pan.now });
  };
  const push = (event: PointerEvent) => {
    if (!pan.held) return;
    const way = start + pan.at - ((event.clientX - pan.from) / px / RADIUS) * 1.1;
    pan.now = clamp(way, -STEP * 2.5, STEP * 2.5) - start;
    wake();
  };
  const letGo = () => {
    pan.held = false;
    wake();
  };
  stage.addEventListener("pointerdown", down, { passive: true });
  addEventListener("pointermove", push, { passive: true });
  addEventListener("pointerup", letGo);
  addEventListener("pointercancel", letGo);

  pace.fit();
  born = performance.now();
  root.dataset.running = "";
  wake();

  return {
    /** Goes to the ones that match, or back to where you can see them all with null. */
    go(to: number[] | null) {
      found = to;
      if (to?.length === 1) shown = to[0];
      wake();
    },
    /** Puts a light on one of them, or on all of them again with -1. */
    point(i: number) {
      picked = i;
      wake();
    },
    remove() {
      stop();
      resized.disconnect();
      stage.removeEventListener("pointerdown", down);
      removeEventListener("pointermove", push);
      removeEventListener("pointerup", letGo);
      removeEventListener("pointercancel", letGo);
      wall.remove();
      // The flat wall lays the names out itself.
      for (const { style } of names) for (const set of ["width", "transform", "--lit"]) style.removeProperty(set);
      delete root.dataset.running;
    },
  };
}
