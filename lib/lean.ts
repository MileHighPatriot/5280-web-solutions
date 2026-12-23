import { addMover, ease, followPointer, hasMouse, isCalm, mix, pointer } from "@/lib/motion";

/**
 * Keeps --lean-x and --lean-y on `root` following the mouse, from -1 to 1, so its styles can turn
 * things a little with it. Without a mouse, or with less motion, nothing leans.
 */
export function leanWithMouse(root: HTMLElement) {
  if (isCalm() || !hasMouse()) return;
  let x = 0;
  let y = 0;
  followPointer();
  return addMover((dt) => {
    const step = ease(dt, 4.5);
    x = mix(x, pointer.x, step);
    y = mix(y, pointer.y, step);
    root.style.setProperty("--lean-x", x.toFixed(3));
    root.style.setProperty("--lean-y", y.toFixed(3));
    return Math.abs(x - pointer.x) + Math.abs(y - pointer.y) > 0.003;
  });
}
