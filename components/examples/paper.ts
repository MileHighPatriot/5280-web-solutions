import { isCalm } from "@/lib/motion";

/**
 * Two things that happen to a sheet of paper: a line tears off it, and it's folded in three and sent. Both
 * are done with a copy, over the top of the real one, which has already changed by then. Browser only.
 * Styles: app/styles/tools.css.
 */

/** A copy of something, lying exactly over it inside `on`. It isn't there for a screen reader or a keyboard. */
function copyOver(it: HTMLElement, on: HTMLElement) {
  const [from, to] = [it.getBoundingClientRect(), on.getBoundingClientRect()];
  const layer = document.createElement("div");
  layer.className = "paper-copy";
  layer.inert = true;
  layer.setAttribute("aria-hidden", "true");
  Object.assign(layer.style, {
    left: `${from.left - to.left}px`,
    top: `${from.top - to.top}px`,
    width: `${it.offsetWidth}px`,
    height: `${it.offsetHeight}px`,
  });
  const copy = it.cloneNode(true) as HTMLElement;
  copy.style.transform = "";
  copy.style.animation = "none";
  copy.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
  on.append(layer);
  return { layer, copy };
}

const OUT = "cubic-bezier(0.3, 0, 0.2, 1)";

/** The line comes away at one end, then drops. `x` is how far it's been pulled already. */
export function tearOff(line: HTMLElement, on: HTMLElement, way: 1 | -1, x = 0) {
  if (isCalm()) return;
  const held = line.style.transform;
  line.style.transform = "";
  const { layer, copy } = copyOver(line, on);
  layer.append(copy);
  layer.classList.add("paper-torn");
  layer.style.transformOrigin = way > 0 ? "0 50%" : "100% 50%";
  layer.animate(
    [
      { transform: held || "none" },
      { transform: `translate3d(${x + way * 34}px, 6px, 60px) rotate(${way * 7}deg)`, offset: 0.24, easing: "cubic-bezier(0.4, 0, 0.9, 0.6)" },
      { transform: `translate3d(${x + way * 120}px, 62vh, 140px) rotate(${way * 38}deg) rotateX(50deg)`, opacity: 1, offset: 0.86 },
      { transform: `translate3d(${x + way * 140}px, 74vh, 150px) rotate(${way * 46}deg) rotateX(62deg)`, opacity: 0 },
    ],
    { duration: 900 },
  ).onfinish = () => layer.remove();
}

/** The sheet folds in three like a letter, and it's gone. */
export function sendOff(sheet: HTMLElement, on: HTMLElement, way: 1 | -1) {
  if (isCalm()) return;
  const held = sheet.style.transform;
  sheet.style.transform = "";
  const { layer, copy } = copyOver(sheet, on);
  const letter = document.createElement("div");
  layer.classList.add("paper-letter");
  layer.append(letter);
  const third = sheet.offsetHeight / 3;
  // The middle, then the bottom folds up over it, then the top folds down over that.
  const parts = [1, 2, 0].map((n) => {
    const part = document.createElement("div");
    Object.assign(part.style, { top: `${n * third}px`, height: `${third + 0.5}px`, transformOrigin: n ? "50% 0" : "50% 100%" });
    const front = document.createElement("div");
    const words = copy.cloneNode(true) as HTMLElement;
    Object.assign(words.style, { position: "absolute", inset: `${-n * third}px 0 auto`, height: `${third * 3}px`, margin: "0" });
    front.append(words);
    part.append(front, document.createElement("i"));
    letter.append(part);
    return part;
  });
  const time = { duration: 1250, fill: "both" } as const;
  const fold = (part: HTMLElement, from: number, to: number, deg: number, up: number) =>
    part.animate(
      [
        { transform: "none", offset: 0 },
        { transform: "none", offset: from, easing: OUT },
        { transform: `translateZ(${up}px) rotateX(${deg}deg)`, offset: to },
        { transform: `translateZ(${up}px) rotateX(${deg}deg)`, offset: 1 },
      ],
      time,
    );
  fold(parts[1], 0.06, 0.38, 178, 1);
  fold(parts[2], 0.24, 0.56, -177, 2);
  letter.animate(
    [
      { transform: held || "none", easing: OUT },
      { transform: `translate3d(${way * 18}px, -18px, 90px) rotateX(16deg) rotateZ(${way * 2}deg)`, offset: 0.3, easing: "linear" },
      { transform: `translate3d(${way * 26}px, -34px, 130px) rotateX(20deg) rotateZ(${way * 5}deg)`, offset: 0.58, easing: "cubic-bezier(0.5, 0, 0.9, 0.5)" },
      { transform: `translate3d(${way * 24}vw, -115vh, 260px) rotateX(-24deg) rotateY(${way * -34}deg) rotateZ(${way * 24}deg)` },
    ],
    time,
  ).onfinish = () => layer.remove();
}
