import type { Color, View } from "@/lib/gl";
import imageLoader from "@/lib/image-loader";
import { createPace } from "@/lib/glass/pace";
import {
  addMover,
  clamp,
  ease,
  followPointer,
  hasMouse,
  isCalm,
  isStacked,
  mix,
  pointer,
  smooth,
  wake,
} from "@/lib/motion";
import { createRollout, type Sheet } from "./draw";

/**
 * The room at the top of a project's page (components/work/Room.tsx). When the page opens, the site's
 * whole home page rolls down the wall and out over the floor, and its phone version after it. As you
 * scroll, the eye comes around to face them and both are pulled up the wall, so they go by from top to
 * bottom. On a small screen the eye looks at one and then the other.
 */

/** A picture of a whole page, and its size. */
export type Page = { src: string; width: number; height: number };

const DEG = Math.PI / 180;
/** How wide a phone's page is next to a computer's. */
const SLIM = 24.375 / 80;
/** Seconds for the page to roll out. */
const OPENING = 2.3;

const color = (hex: string): Color => {
  const n = parseInt(hex.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255].map((part) => part / 255) as Color;
};

/** Lets go slowly, falls, and comes to rest. */
const roll = (t: number) => (t < 0.5 ? 0.5 * (2 * t) ** 2.4 : 1 - 0.5 * (2 - 2 * t) ** 2.4);

export async function runRollout(
  root: HTMLElement,
  { room, computer, phone }: { room: string; computer: Page; phone: Page },
  gone: () => void,
) {
  const stage = root.querySelector<HTMLElement>(".room-stage")!;
  const canvas = stage.querySelector("canvas")!;
  const words = root.querySelector<HTMLElement>(".room-words")!;
  const calm = isCalm();
  const light = color(room);

  const scene = await createRollout(canvas, gone);
  if (!scene || !root.isConnected) {
    scene?.remove();
    if (root.isConnected) gone();
    return null;
  }
  const pace = createPace(scene, canvas);

  const sheet = (page: Page, wide: number): Sheet => ({
    x: 0,
    z: 0,
    turn: 0,
    wide,
    long: (wide * page.height) / page.width,
    bend: 0.42,
    top: 1,
    out: 0,
    page: null,
    close: null,
    clear: 0,
  });
  const wide = sheet(computer, 1);
  const slim = { ...sheet(phone, SLIM), bend: 0.24 };

  let over = false;
  let born: number | null = null;
  /** How far down the room the reader is, in screens. */
  let at = -1;
  const lean = { x: 0, y: 0 };

  /** A small copy first, to start with. The sharp one is the picture in the plain version of this. */
  async function get(it: Sheet, page: Page, width: number, picture: HTMLImageElement | null) {
    try {
      const small = await createImageBitmap(await (await fetch(imageLoader({ src: page.src, width }))).blob());
      if (over) return;
      it.page = scene!.hold(small);
      small.close();
      wake();
      if (!picture) return;
      return async () => {
        try {
          picture.loading = "eager";
          await picture.decode();
          if (over || picture.naturalHeight > scene!.longest) return;
          const sharp = await createImageBitmap(picture);
          if (over) return;
          it.close = scene!.hold(sharp);
          sharp.close();
          wake();
        } catch {
          // The small copy stays.
        }
      };
    } catch {
      // Offline, or a picture this browser can't open. The words are all there.
    }
  }

  /* ---- Where the eye goes ---- */
  type Stand = {
    /** What it looks at, along the wall. */
    x: number;
    z: number;
    /** How big a computer's page is on screen when it's as far away as that. */
    near: number;
    turn: number;
    y: number;
    /** Where that lands on the screen: from the left, and where its foot is from the top. */
    across: number;
    foot: number;
  };
  const OPEN = 0.44;

  function view({ x, z, near, turn, y, across, foot }: Stand, h: number): View {
    const back = h / (2 * OPEN * near);
    return {
      x: x + Math.sin(turn) * back,
      y,
      z: z + Math.cos(turn) * back,
      turn,
      open: OPEN,
      shift: [across * 2 - 1, 1 - 2 * foot + y / (back * OPEN)],
    };
  }

  function stands(w: number, h: number): Stand[] {
    if (isStacked()) {
      // Starts under the words, however many there are.
      const under = clamp(
        (words.getBoundingClientRect().bottom - root.getBoundingClientRect().top + 28) / h,
        0.4,
        0.66,
      );
      const near = w * 0.62;
      return [
        { x: 0.12, z: 0, near, turn: -15 * DEG, y: 1.15, across: 0.4, foot: under + near / h },
        { x: 0.06, z: 0, near: w * 0.92, turn: -5 * DEG, y: 0.9, across: 0.5, foot: 0.8 },
        { x: slim.x, z: slim.z, near: (w * 0.7) / SLIM, turn: 7 * DEG, y: 0.42, across: 0.5, foot: 0.9 },
      ];
    }
    const near = Math.min(w * 0.32, h * 0.56);
    const facing = Math.min(w * 0.5, h * 0.94);
    return [
      { x: 0, z: 0, near, turn: -15 * DEG, y: 1.06, across: w < 1100 ? 0.64 : 0.61, foot: 0.7 },
      { x: 0.2, z: 0, near: facing, turn: -5 * DEG, y: 0.78, across: 0.5, foot: 0.9 },
    ];
  }

  function eye(w: number, h: number) {
    const all = stands(w, h);
    const glide = smooth(0.06, 0.95, at);
    const between = (a: Stand, b: Stand, t: number) => {
      const it = { ...a };
      for (const key of Object.keys(a) as (keyof Stand)[]) it[key] = mix(a[key], b[key], t);
      return it;
    };
    let it = between(all[0], all[1], glide);
    if (all[2]) it = between(it, all[2], smooth(1.35, 1.8, at));
    it.turn += lean.x * 2.4 * DEG;
    it.y += -lean.y * 0.07;
    return view(it, h);
  }

  /** How far each has been pulled up the wall, and off its roll. */
  function place(end: number, seen: number) {
    const small = isStacked();
    const down = (late: number, takes: number) => (calm ? 1 : roll(clamp((seen - late) / takes)));
    const [done, from] = small ? [mix(1, end, 0.52), 1.25] : [end - 0.08, 0.3];
    const pull = calm ? 0 : clamp((at - 0.22) / (done - 0.22));
    const pullSlim = calm ? 0 : clamp((at - from) / (end - 0.08 - from));
    Object.assign(slim, small ? { x: 0.52, z: 0.6, turn: -3 * DEG } : { x: 0.72, z: 0.3, turn: -4 * DEG });
    wide.top = mix(1.02, wide.long - 0.12, pull);
    slim.top = mix(0.84, slim.long - 0.06, pullSlim);
    wide.out = down(0.1, OPENING) * wide.long;
    slim.out = down(0.55, OPENING) * slim.long;
    for (const it of [wide, slim]) it.clear = it.close ? clamp(it.clear + 0.08) : 0;
  }

  /** How much of the words doesn't fit in a short window, in screens. They scroll that far before anything moves. */
  const spill = () => {
    if (calm || isStacked()) return 0;
    return Math.max(
      0,
      (words.getBoundingClientRect().bottom - root.getBoundingClientRect().top) / stage.clientHeight - 1,
    );
  };
  /** Where the room's scroll ends, in screens. */
  const end = () => (root.offsetHeight - stage.clientHeight) / stage.clientHeight - spill();

  const stop = addMover((dt, now) => {
    const box = root.getBoundingClientRect();
    if (box.bottom < -40 || box.top > innerHeight + 40) return false;
    const h = stage.clientHeight;
    const goal = calm ? 0 : clamp(-box.top / h - spill(), 0, end());
    at = calm || at < 0 || Math.abs(goal - at) < 0.0005 ? goal : mix(at, goal, ease(dt, 9));
    const live = !calm && hasMouse();
    lean.x = mix(lean.x, live ? pointer.x : 0, ease(dt, 4));
    lean.y = mix(lean.y, live ? pointer.y : 0, ease(dt, 4));
    pace.fit();
    const seen = born === null ? 0 : Math.max(0, now - born) / 1000;
    place(end(), seen);
    scene.draw([wide, slim], eye(stage.clientWidth, h), light, [0.6, -2.6], calm ? 1 : clamp(seen / 0.5));
    const opening = born !== null && seen < OPENING + 0.7 && !calm;
    const settling = [wide, slim].some(({ close, clear }) => close && clear < 1);
    const moving = Math.abs(lean.x - (live ? pointer.x : 0)) + Math.abs(lean.y - (live ? pointer.y : 0)) > 0.003;
    const more = at !== goal || opening || settling || moving;
    if (!pace.felt(now, more)) gone();
    return more;
  });

  const resized = new ResizeObserver(wake);
  resized.observe(stage);
  resized.observe(words);
  followPointer();

  const pictures = root.querySelectorAll<HTMLImageElement>("[data-sheet]");
  Promise.all([get(wide, computer, 384, pictures[0]), get(slim, phone, 256, pictures[1])]).then((sharpen) => {
    if (over) return;
    if (!wide.page) return gone();
    born = performance.now();
    root.dataset.running = calm ? "still" : "moving";
    wake();
    // The sharp copies once it's on its way down, so they don't hold it up.
    setTimeout(() => sharpen.forEach((next) => next?.()), 500);
  });

  return {
    remove() {
      over = true;
      stop();
      resized.disconnect();
      scene.remove();
      delete root.dataset.running;
    },
  };
}
