import { clamp, mix, smooth } from "@/lib/motion";

/**
 * Where something stands in a 3D stage: across, down and toward you from the middle, in hundredths of
 * the stage. Then its turns around those three lines, its size, and whether it's there (1) or gone (0).
 */
export type Pose = [x: number, y: number, z: number, rx: number, ry: number, rz: number, size: number, there: number];

const px = (value: number) => `${value.toFixed(1)}px`;
const deg = (value: number) => `${value.toFixed(2)}deg`;

/** A pose as a CSS transform, for something whose own middle is at the middle of the stage. `u` is a hundredth in pixels. */
export const stance = ([x, y, z, rx, ry, rz, size]: Pose, u: number) =>
  `translate(-50%, -50%) translate3d(${px(x * u)}, ${px(y * u)}, ${px(z * u)}) rotateX(${deg(rx)}) rotateY(${deg(ry)}) rotateZ(${deg(rz)}) scale3d(${size.toFixed(4)}, ${size.toFixed(4)}, ${size.toFixed(4)})`;

/**
 * The pose for any moment, from a pose for each whole number. Things linger where they belong, then go
 * in one move, and fade only at the far end of it.
 */
export function between(poses: Pose[], at: number) {
  const i = clamp(Math.floor(at), 0, poses.length - 2);
  const [from, to] = [poses[i], poses[i + 1]];
  const t = smooth(0.12, 0.88, at - i);
  const pose = from.map((value, k) => mix(value, to[k], t)) as Pose;
  if (from[7] !== to[7]) pose[7] = to[7] ? smooth(0.12, 0.42, at - i) : 1 - smooth(0.5, 0.86, at - i);
  return pose;
}

/** Whether the stage is beside the words or above them, and how far down the window people read. */
export function readingLine(stage: HTMLElement) {
  const { left, bottom } = stage.getBoundingClientRect();
  const beside = left > innerWidth * 0.2;
  return { beside, line: beside ? innerHeight / 2 : mix(Math.max(0, bottom), innerHeight, 0.5) };
}

/** From how far each thing still is from the reading line: which one is being read, and how far along to the next. */
export function along(away: number[]) {
  const i = away.findLastIndex((gap) => gap <= 0);
  if (i < 0) return 0;
  return i === away.length - 1 ? i : i + clamp(-away[i] / (away[i + 1] - away[i]));
}
