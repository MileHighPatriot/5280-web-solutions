import { ghostOf } from "@/lib/aloft";
import { isCalm } from "@/lib/motion";

/**
 * Turns the plan over. Every sheet has the finished section on its back, so switching between the
 * plan and the site flips them one after another, down the page (components/blueprint/Builder.tsx).
 */

const TURN = 300;
const LAND = 520;
const VIEW = "perspective(1500px)";

type Piece = { node: HTMLElement; x: number; y: number };

/** The things on a page that turn, by section, and where the middle of each is from the page's corner. */
function piecesOf(page: HTMLElement) {
  const corner = page.getBoundingClientRect();
  const pieces = new Map<string, Piece[]>();
  const add = (key: string, node: HTMLElement | null) => {
    const box = node?.getBoundingClientRect();
    if (!node || !box?.width) return;
    const piece = { node, x: box.left + box.width / 2 - corner.left, y: box.top + box.height / 2 - corner.top };
    pieces.set(key, [...(pieces.get(key) ?? []), piece]);
  };
  const fixed = [...page.querySelectorAll<HTMLElement>(".bp-fixed")].filter((node) => node.offsetWidth);
  add("top", page.querySelector(".lv-screen"));
  fixed.forEach((node, i) => add(i < fixed.length - 1 ? "top" : "foot", node));
  for (const node of page.querySelectorAll<HTMLElement>("[data-part], [data-row], [data-block]")) {
    add(node.dataset.part ?? node.dataset.row ?? node.dataset.block!, node);
  }
  add("foot", page.querySelector(".lv-foot"));
  return pieces;
}

/** Call it before the view changes. What it returns turns things over, once the new view is drawn. */
export function turnOver(frame: HTMLElement) {
  const page = frame.querySelector<HTMLElement>(".bp-page:not(.bp-ghost)");
  if (isCalm() || !page) return;
  const ghost = ghostOf(page);

  return () => {
    const next = frame.querySelector<HTMLElement>(".bp-page:not(.bp-ghost)");
    if (!next) return;
    frame.append(ghost);
    const [before, after] = [piecesOf(ghost), piecesOf(next)];
    // From the top of the page down, however the two are laid out.
    const keys = [...new Set([...before.keys(), ...after.keys()])];
    const top = (key: string) => (before.get(key) ?? after.get(key)!)[0].y;
    keys.sort((a, b) => top(a) - top(b));
    let last = 0;
    keys.forEach((key, i) => {
      const [from, to] = [before.get(key), after.get(key)];
      const delay = i * 75;
      // Each goes to where it's needed as it turns.
      const [dx, dy] = from && to ? [to[0].x - from[0].x, to[0].y - from[0].y] : [0, 0];
      for (const { node } of from ?? []) {
        node.animate(
          [
            { transform: `${VIEW} rotateX(0deg)` },
            { transform: `translate(${dx * 0.4}px, ${dy * 0.4}px) ${VIEW} translateZ(90px) rotateX(-90deg)` },
          ],
          { duration: TURN, delay, easing: "cubic-bezier(0.5, 0, 0.9, 0.5)", fill: "both" },
        );
      }
      for (const { node } of to ?? []) {
        node.animate(
          [
            { transform: `translate(${dx * -0.6}px, ${dy * -0.6}px) ${VIEW} translateZ(90px) rotateX(90deg)` },
            { transform: `${VIEW} rotateX(0deg)` },
          ],
          { duration: LAND, delay: delay + TURN, easing: "cubic-bezier(0.2, 0.75, 0.25, 1)", fill: "backwards" },
        );
      }
      last = delay + TURN;
    });
    setTimeout(() => ghost.remove(), last);
  };
}
