import { drawTown } from "@/lib/lights";
import { addMover, clamp, ease, followPointer, isCalm, isStacked, mix, pointer, smooth, wake } from "@/lib/motion";
import { along, between, type Pose, readingLine, stance } from "@/lib/stage";

/**
 * Moves everything in the studio on the services page (components/services/TourStage.tsx). One number
 * runs the lot: `at`, from 0 at the page's heading to 4 at the last service. It follows whichever
 * words are being read, and everything has a place for each whole number.
 */

const cast: Record<"phone" | "window" | "care" | "map" | "pin" | "listing", Pose[]> = {
  phone: [
    [17, 2, -14, 12, -31, 5, 1.08, 1],
    [-14, 0, 0, 4, -21, 0, 1.12, 1],
    [14, 118, 10, 34, -8, -22, 0.9, 0],
    [0, -21, 0, 56, 0, -38, 0.8, 1],
    [-6, -22, -10, 64, 0, -20, 0.12, 0],
  ],
  window: [
    [128, -6, 10, 4, -62, 0, 0.9, 0],
    [128, -6, 10, 4, -62, 0, 0.9, 0],
    [1, 0, 0, 5, -16, 0, 1, 1],
    [44, -84, -150, 16, -30, 6, 0.8, 0],
    [44, -84, -150, 16, -30, 6, 0.8, 0],
  ],
  care: [
    [0, 96, 0, 56, 0, -38, 0.9, 0],
    [0, 96, 0, 56, 0, -38, 0.9, 0],
    [0, 96, 0, 56, 0, -38, 0.9, 0],
    [0, -19, 0, 56, 0, -38, 0.96, 1],
    [0, 96, 0, 60, 0, -30, 0.9, 0],
  ],
  map: [
    [0, 40, -60, 64, 0, -4, 1, 0],
    [0, 40, -60, 64, 0, -4, 1, 0],
    [0, 40, -60, 64, 0, -4, 1, 0],
    [0, 34, -60, 64, 0, -4, 1, 0],
    [0, 0, 0, 58, 0, -28, 1, 1],
  ],
  pin: [
    [-6, -70, 0, 0, 0, 0, 1, 0],
    [-6, -70, 0, 0, 0, 0, 1, 0],
    [-6, -70, 0, 0, 0, 0, 1, 0],
    [-6, -70, 0, 0, 0, 0, 1, 0],
    [-6, -25, 0, 0, 0, 0, 1, 1],
  ],
  listing: [
    [6, 104, 30, 24, -14, 0, 1, 0],
    [6, 104, 30, 24, -14, 0, 1, 0],
    [6, 104, 30, 24, -14, 0, 1, 0],
    [6, 104, 30, 24, -14, 0, 1, 0],
    [6, 25, 14, 3, -13, 0, 1, 1],
  ],
};

/** One of those places moved, and made another size. */
const instead = (poses: Pose[], stop: number, x: number, y: number, size: number) =>
  poses.map((pose, i) => (i === stop ? ([x, y, ...pose.slice(2, 6), size, pose[7]] as Pose) : pose));

/** Along the top of a phone or a tablet the studio is lower, and everything has to fit its height. */
const low = (height: number, frame: number): typeof cast => ({
  ...cast,
  phone: instead(instead(cast.phone, 0, 19, 4, height * 0.0098), 1, -14, -1, height * 0.0105),
  window: instead(cast.window, 2, 1, 0, Math.min(1, (height - 14) / frame)),
  map: instead(cast.map, 4, 0, -9, 1),
  pin: instead(cast.pin, 4, -6, -34, 1),
  listing: instead(cast.listing, 4, 4, 16, 1),
});

type Name = keyof typeof cast;
const single = ["phone", "window", "map", "pin", "listing"] as const satisfies Name[];

/** Where each piece of the page floats before it's put together: across, down, toward you, and its turn. */
const adrift = [
  [8, -4, 30, 4],
  [-18, -4, 56, -4],
  [9, -3, 40, 3],
  [-22, 6, 64, 6],
  [-6, 6, 24, -2],
  [-15, 8, 50, 4],
  [8, 9, 34, -5],
];

/** How far apart the plates under the page are. */
const GAP = 11.5;
/** Seconds the page takes to come apart when it first shows. */
const OPENING = 1.6;

export function runTour(stage: HTMLElement) {
  const root = stage.parentElement!;
  const find = (name: string) => stage.querySelector<HTMLElement>(`.tour-${name}`)!;
  const world = find("world");
  const ground = find("ground");
  const lights = [...find("lights").children] as HTMLElement[];
  const on = Object.fromEntries(single.map((name) => [name, find(name)])) as Record<
    (typeof single)[number],
    HTMLElement
  >;
  const plates = [...stage.querySelectorAll<HTMLElement>(".tour-care")];
  const pieces = stage.getElementsByClassName("tour-piece") as HTMLCollectionOf<HTMLElement>;
  const blocks = [...root.querySelectorAll<HTMLElement>(".tour-block")];
  const town = stage.querySelector("canvas")!;
  const calm = isCalm();

  let at = -1;
  let u = 8;
  let poses = cast;
  let born: number | null = null;
  const lean = { x: 0, y: 0 };

  /** Which words are being read, and how far along to the next ones. */
  function reading() {
    const { beside, line } = readingLine(stage);
    return along(
      blocks.map((block, i) => {
        const { top, height } = block.getBoundingClientRect();
        if (!i) return root.getBoundingClientRect().top;
        return top + (beside ? height / 2 : Math.min(height / 2, 190)) - line;
      }),
    );
  }

  function show(el: HTMLElement, there: number, transform: string) {
    el.style.transform = transform;
    el.style.opacity = there.toFixed(3);
    el.toggleAttribute("data-gone", there < 0.004);
  }

  function place() {
    for (const name of single) {
      const pose = between(poses[name], at);
      show(on[name], pose[7], stance(pose, u));
    }

    // The page hangs in pieces, and they go together from the top down. They come in from the sides
    // first, out of the way of the words that are coming up.
    const lifted = calm || born === null ? 0 : (performance.now() - born) / 1000 / OPENING;
    const wide = 1 - smooth(0.1, 0.42, at);
    let loose = 0;
    [...pieces].forEach((piece, i) => {
      const [x, y, z, turn] = adrift[i];
      const down = 0.14 + i * 0.075;
      const apart = smooth(i * 0.05, 0.62 + i * 0.05, lifted) * (1 - smooth(down, down + 0.28, at));
      loose = Math.max(loose, apart);
      piece.style.transform = `translate3d(${(x * apart * wide * u).toFixed(1)}px, ${(y * apart * u).toFixed(1)}px, ${((z * apart + 0.5) * u).toFixed(1)}px) rotateZ(${(turn * apart).toFixed(2)}deg)`;
      piece.style.setProperty("--apart", apart.toFixed(3));
      const told = smooth(down + 0.24, down + 0.4, at) * (1 - smooth(1.14, 1.34, at));
      piece.style.setProperty("--told", told.toFixed(3));
    });
    stage.toggleAttribute("data-whole", loose === 0);

    // The plates slide in one under another, and each lights up as it arrives.
    const care = between(cast.care, at);
    plates.forEach((plate, i) => {
      const t = smooth(2.4 + i * 0.08, 2.72 + i * 0.08, at) * (1 - smooth(3.2, 3.6, at));
      const under = `translateZ(${(-((i + 1) * GAP + (1 - t) * 46) * u).toFixed(1)}px)`;
      show(plate, care[7] * t, `${stance(care, u)} ${under}`);
      plate.style.setProperty("--on", smooth(2.66 + i * 0.08, 2.86 + i * 0.08, at).toFixed(3));
    });

    on.window.style.setProperty("--split", mix(97, 3, smooth(1.72, 2.24, at)).toFixed(2));
    on.pin.style.setProperty("--down", smooth(3.62, 3.9, at).toFixed(3));
    lights.forEach((light, i) => (light.style.opacity = clamp(1 - Math.abs(at - i)).toFixed(3)));
    const tilt = `rotateX(${(-lean.y * 4).toFixed(2)}deg) rotateY(${(lean.x * 6).toFixed(2)}deg)`;
    world.style.transform = tilt;
    ground.style.transform = tilt;
    if (at > 2.2 && town.width === 1) {
      town.width = town.height = Math.min(1400, Math.round(u * 170 * Math.min(devicePixelRatio, 2)));
      drawTown(town, 5, 7);
    }
  }

  function fit() {
    u = Math.min(stage.clientWidth, stage.clientHeight * 1.04) / 100;
    stage.style.setProperty("--u", `${u.toFixed(3)}px`);
    poses = isStacked() ? low(stage.clientHeight / u, on.window.offsetHeight / u) : cast;
  }

  const stop = addMover((dt) => {
    const box = root.getBoundingClientRect();
    if (box.bottom < -40 || box.top > innerHeight + 40) return false;
    const goal = calm ? Math.round(reading()) : reading();
    at = calm || at < 0 || Math.abs(goal - at) < 0.0005 ? goal : mix(at, goal, ease(dt, 7));
    const x = calm ? 0 : pointer.x;
    const y = calm ? 0 : pointer.y;
    lean.x = mix(lean.x, x, ease(dt, 5));
    lean.y = mix(lean.y, y, ease(dt, 5));
    place();
    const opening = born !== null && performance.now() - born < OPENING * 1300;
    return at !== goal || opening || Math.abs(lean.x - x) + Math.abs(lean.y - y) > 0.002;
  });

  const resized = new ResizeObserver(() => {
    fit();
    if (at >= 0) place();
    wake();
  });
  // New pieces come in when the visitor's business changes, and need a place right away.
  const changed = new MutationObserver(() => {
    born ??= performance.now();
    if (at >= 0) place();
    wake();
  });
  fit();
  resized.observe(stage);
  changed.observe(find("pieces"), { childList: true });
  if (pieces.length) born = performance.now();
  followPointer();
  stage.dataset.running = "";

  return () => {
    stop();
    resized.disconnect();
    changed.disconnect();
    delete stage.dataset.running;
  };
}
