import { clamp, isSmall } from "@/lib/motion";
import type { Glass } from "./engine";

/** Draws a piece of glass at the sharpest size this device can keep up with. */
export function createPace(glass: Glass, canvas: HTMLElement) {
  let ratio = Math.min(devicePixelRatio || 1, isSmall() ? 2 : 1.75);
  let slow = 0;
  const fit = () => glass.resize(canvas.clientWidth, canvas.clientHeight, ratio);
  return {
    fit,
    /** Tell it how long each frame took. A run of slow ones makes the drawing smaller. */
    felt(dt: number) {
      slow = clamp(slow + (dt > 0.03 ? 1 : -0.5), 0, 14);
      if (slow < 14 || ratio <= 0.8) return;
      ratio *= 0.8;
      slow = 0;
      fit();
    },
  };
}
