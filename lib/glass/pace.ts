import { clamp, isSmall } from "@/lib/motion";

/** Milliseconds a frame can take before it shows, and how long is too long even for the smallest drawing. */
const SLOW = 24;
const HOPELESS = 70;
/** The fewest real pixels to each page pixel that still looks like glass. */
const LEAST = 0.8;
/** How many frames it goes by, or how many milliseconds of them if they're slow. */
const RUN = 12;
const ENOUGH = 800;
/** Milliseconds to let pass first, while everything warms up. */
const WARM = 160;

/** Anything that can be drawn at a given size, with so many real pixels to each page pixel. */
type Drawing = { resize(width: number, height: number, ratio: number): void };

/** Draws something at the sharpest size this device can keep up with. */
export function createPace(drawing: Drawing, canvas: HTMLElement) {
  let ratio = Math.min(devicePixelRatio || 1, isSmall() ? 2 : 1.75);
  let sharper = ratio;
  let last = 0;
  let going = false;
  let before = 0;
  let doubts = 0;
  let settled = false;
  let times: number[] = [];
  let skip = WARM;
  let due = false;
  const fit = () => {
    due = false;
    drawing.resize(canvas.clientWidth, canvas.clientHeight, ratio);
  };
  // A new size wipes the canvas, so it has to wait until just before the next drawing.
  const change = (to: number) => {
    ratio = to;
    due = true;
  };

  return {
    fit,
    /** Fits it again, if the sharpness has changed since. Call this before drawing. */
    refit: () => due && fit(),
    /**
     * Tell it when each frame was, and whether there's another coming. If they take too long it draws
     * fewer pixels, as many fewer as it needs to. Returns false if that isn't enough, and the
     * plain version should take over.
     */
    felt(now: number, more: boolean) {
      const took = now - last;
      const rested = !going;
      last = now;
      going = more;
      if (settled || rested) return true;
      if (skip > 0) {
        skip -= took;
        return true;
      }
      times.push(took);
      const all = times.reduce((sum, time) => sum + time, 0);
      if (times.length < RUN && (times.length < 3 || all < ENOUGH)) return true;
      const usual = times.sort((a, b) => a - b)[times.length >> 1];
      times = [];
      if (usual < SLOW) {
        doubts = 0;
        return true;
      }
      // The first time, it may only be the page getting started. Look again before blaming the drawing.
      if (!before && !doubts++) return true;
      if (before && usual > before * 0.85) {
        // Fewer pixels didn't help, so it isn't the drawing. A phone saving its battery shows half the
        // frames whatever's on the page. Unless it's too slow either way, put the sharpness back.
        settled = true;
        if (usual > HOPELESS) return false;
        change(sharper);
        return true;
      }
      if (ratio <= LEAST) {
        settled = true;
        return usual <= HOPELESS;
      }
      before = usual;
      sharper = ratio;
      change(Math.max(LEAST, ratio * clamp(Math.sqrt(14 / usual), 0.3, 0.88)));
      skip = 30;
      return true;
    },
  };
}
