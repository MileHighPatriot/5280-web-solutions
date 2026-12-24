/**
 * One clock and one pointer for everything that moves. The clock runs only while something is still
 * moving, then stops, so a page nobody is touching uses no power. Browser only.
 */

/** Called once a frame with the seconds since the last one. Returns whether it needs another. */
export type Mover = (dt: number, now: number) => boolean;

const movers = new Set<Mover>();
let running = false;
let last = 0;

function tick(now: number) {
  // A frame can carry a time from just before it was asked for, so never step backward.
  const dt = clamp((now - last) / 1000, 0, 0.05);
  last = now;
  let more = false;
  for (const mover of movers) more = mover(dt, now) || more;
  if (more) requestAnimationFrame(tick);
  else running = false;
}

export function wake() {
  if (running) return;
  running = true;
  last = performance.now();
  requestAnimationFrame(tick);
}

let listening = false;

/** Adds something to the clock. Returns a function that takes it off again. */
export function addMover(mover: Mover) {
  movers.add(mover);
  // Scrolling moves nearly everything. This stays on for good, so nothing can turn it off for the rest.
  if (!listening) {
    listening = true;
    addEventListener("scroll", wake, { passive: true });
    addEventListener("resize", wake);
  }
  wake();
  return () => void movers.delete(mover);
}

/** Where the mouse is, or a finger while it's down, from -1 to 1 across the screen. */
export const pointer = { x: 0, y: 0, held: false };

let following = false;

/** Starts keeping `pointer` up to date. Safe to call more than once. */
export function followPointer() {
  if (following) return;
  following = true;
  const point = (event: PointerEvent) => {
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    wake();
  };
  const passive = { passive: true };
  addEventListener("pointermove", (event) => (event.pointerType !== "touch" || pointer.held) && point(event), passive);
  addEventListener(
    "pointerdown",
    (event) => {
      if (event.pointerType !== "touch") return;
      pointer.held = true;
      point(event);
    },
    passive,
  );
  for (const over of ["pointerup", "pointercancel"] as const) {
    addEventListener(
      over,
      (event) => {
        if (event.pointerType !== "touch") return;
        Object.assign(pointer, { x: 0, y: 0, held: false });
        wake();
      },
      passive,
    );
  }
}

/** Someone who has asked their device for less motion. */
export const isCalm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const isSmall = () => matchMedia("(max-width: 53.75rem)").matches;
/** A phone on its side: short, with room to put things next to each other. Not one held upright with its keyboard open. */
export const isSideways = () =>
  matchMedia("(min-width: 40rem) and (orientation: landscape) and (max-height: 32.5rem)").matches;
/** A narrow screen, where things go one under the other. */
export const isStacked = () => isSmall() && !isSideways();
export const hasMouse = () => matchMedia("(hover: hover) and (pointer: fine)").matches;

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value));
export const smooth = (from: number, to: number, value: number) => {
  const t = clamp((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};
/** How far to go toward a target this frame, at the same speed whatever the frame rate. */
export const ease = (dt: number, speed: number) => 1 - Math.exp(-dt * speed);
