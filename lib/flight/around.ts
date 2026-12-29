import type { Eye } from "./draw";

const DEG = Math.PI / 180;
/** Miles up: the lowest you can go and still be over the houses. */
const LOW = 0.4;

/** Flies `eye` around whatever is `far` miles ahead of it: so many degrees to the side, and up or down. */
export function around(eye: Eye, far: number, x: number, y: number) {
  if (!x && !y) return;
  const [atX, atZ] = [eye.x - Math.sin(eye.turn) * far, eye.z + Math.cos(eye.turn) * far];
  eye.turn += x * DEG;
  eye.x = atX + Math.sin(eye.turn) * far;
  eye.z = atZ - Math.cos(eye.turn) * far;
  const up = Math.max(LOW, eye.up + Math.tan(y * DEG) * far);
  eye.tip += Math.atan((up - eye.up) / far);
  eye.up = up;
}
