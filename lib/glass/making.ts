import { along } from "@/lib/stage";
import { createTurn } from "@/lib/turn";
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
import { createGlass, fontReady, type Size, sizeOf } from "./engine";
import { createPace } from "./pace";
import { fragment } from "./shader";

/**
 * How the glass is made, on the about page (components/about/Making.tsx). The same two letters go from
 * flat, to thick, to clear, to blue as you scroll past the words about each. Behind the clear ones is
 * the start of the code that draws them, so there's something to see the light bend. They can be turned by
 * hand at any point along the way.
 */

const LETTERS = ["Hi"];
const DEG = Math.PI / 180;
/** From the middle of them to their edges, in capital-letter heights: across, and up. */
const REACH = [0.86, 0.5];
/** Seconds the light inside keeps drifting after the last thing that moved. */
const DRIFT = 3;

/** How they look at each stop: how thick, how much is glass, how much has its color, how much of the code shows, and which way they face. */
type Look = { rise: number; glass: number; color: number; page: number; face: number; tip: number };
const looks: Look[] = [
  { rise: 1, glass: 1, color: 1, page: 0, face: 16, tip: 2 },
  { rise: 0, glass: 0, color: 0, page: 0, face: 0, tip: 0 },
  { rise: 1, glass: 0, color: 0, page: 0, face: -34, tip: 9 },
  { rise: 1, glass: 1, color: 0, page: 1, face: 15, tip: 2 },
  { rise: 1, glass: 1, color: 1, page: 0.75, face: -16, tip: 3 },
  { rise: 1, glass: 1, color: 1, page: 0.4, face: 18, tip: 2 },
];

/** When each thing happens on the way to the next stop. Going back to flat, the glass leaves first. */
const when = (key: keyof Look, i: number): [number, number] =>
  i === 0 && key === "rise" ? [0.4, 0.95] : i === 0 && key !== "face" ? [0.1, 0.62] : [0.12, 0.88];

/** The start of the code, as white writing on black, filling every line. */
function writing([w, h]: Size, size: number, left: number) {
  const sharp = Math.min(2, devicePixelRatio || 1) * (w > 1700 ? 0.75 : 1);
  const canvas = document.createElement("canvas");
  [canvas.width, canvas.height] = [w * sharp, h * sharp].map(Math.round);
  const pen = canvas.getContext("2d")!;
  pen.fillStyle = "#000";
  pen.fillRect(0, 0, canvas.width, canvas.height);
  pen.scale(sharp, sharp);
  pen.fillStyle = "#fff";
  pen.font = `500 ${size}px ui-monospace, "SF Mono", Menlo, Consolas, monospace`;
  const words = fragment.slice(fragment.indexOf("vec3 map")).split(/\s+/);
  const most = Math.floor((w - left * 2) / pen.measureText("0").width);
  for (let y = size * 1.5, line = ""; y < h && words.length; ) {
    if (line && line.length + words[0].length >= most) {
      pen.fillText(line, left, y);
      y += size * 1.55;
      line = "";
    }
    line += (line && " ") + words.shift();
  }
  return canvas;
}

export function runMaking(root: HTMLElement, gone: () => void) {
  const stage = root.querySelector<HTMLElement>(".making-stage")!;
  const canvas = stage.querySelector("canvas")!;
  const slot = stage.querySelector<HTMLElement>(".making-slot")!;
  const steps = [...root.querySelectorAll<HTMLElement>(".making-step")];
  const calm = isCalm();

  let glass: ReturnType<typeof createGlass> = null;
  let pace: ReturnType<typeof createPace> | null = null;
  let over = false;
  const giveUp = () => {
    glass?.giveUp();
    gone();
  };

  let [w, h] = [1, 1];
  let middle: Size = [0, 0];
  let unit = 1;

  function measure() {
    if (!glass) return;
    [w, h] = [stage.clientWidth, stage.clientHeight];
    const [box, at] = [stage.getBoundingClientRect(), slot.getBoundingClientRect()];
    middle = [at.left - box.left + at.width / 2 - w / 2, at.top - box.top + at.height / 2 - h / 2];
    const { W } = sizeOf(LETTERS);
    unit = Math.min((at.width * 0.86) / W, at.height * 0.72);
    // The wall is as wide as the letters' half of the window, and a little more since it's farther away.
    const span: Size = [(middle[0] + w / 2) * 2 * 1.12, h * 1.14];
    glass.write(
      writing(span, isStacked() ? 10 : clamp(unit * 0.046, 13, 19), at.left - box.left + 0.06 * span[0]),
      span,
    );
    pace!.fit();
  }

  let at = -1;
  let until = 0;
  const lean = { x: 0, y: 0 };
  const hold = createTurn(stage, { most: [66, 24], pull: 0.3, not: ".making-turner" });

  /** Which stop's words are being read, and how far along to the next. */
  function reading() {
    const line = isStacked() ? mix(stage.getBoundingClientRect().bottom, innerHeight, 0.46) : innerHeight * 0.53;
    return along(
      steps.map((step) => {
        const { top, height } = step.getBoundingClientRect();
        return top + height / 2 - line;
      }),
    );
  }

  function look(): Look {
    const i = clamp(Math.floor(at), 0, looks.length - 2);
    const [from, to] = [looks[i], looks[i + 1]];
    const now = { ...from };
    for (const key of Object.keys(now) as (keyof Look)[]) {
      const [start, end] = when(key, i);
      now[key] = mix(from[key], to[key], smooth(start, end, at - i));
    }
    return now;
  }

  const stop = addMover((dt, now) => {
    if (!glass?.ready || !pace) return false;
    const box = stage.getBoundingClientRect();
    if (box.bottom < -40 || box.top > innerHeight + 40) return false;

    const goal = calm ? Math.round(reading()) : reading();
    const moving = Math.abs(goal - at) > 0.0004;
    at = calm || at < 0 || !moving ? goal : mix(at, goal, ease(dt, 6));
    const live = !calm && (hasMouse() || pointer.held);
    const [toX, toY] = live ? [pointer.x, pointer.y] : [0, 0];
    lean.x = mix(lean.x, toX, ease(dt, 5));
    lean.y = mix(lean.y, toY, ease(dt, 5));
    const leaning = Math.abs(lean.x - toX) + Math.abs(lean.y - toY) > 0.002;
    const turning = hold.step(dt);
    if (moving || leaning || turning) until = now + DRIFT * 1000;
    const drifting = until > now && !calm;

    const { rise, face, tip, ...making } = look();
    glass.making = making;
    glass.rise = rise;
    glass.eye = 1500;
    glass.light = [lean.x * 0.9 - 0.1 + Math.sin(at * 1.7) * 0.22, lean.y * 0.7];
    const [x, y] = middle;
    // The wall backs away from letters that are turned, so they never swing through it.
    const swing = Math.abs(Math.sin(hold.x * DEG)) * REACH[0] + Math.abs(Math.sin(hold.y * DEG)) * REACH[1];
    glass.sheet = new DOMMatrix().translate(x, y, -(glass.thick * rise + 0.03 + 0.42 * rise + swing) * unit);
    glass.matrix = new DOMMatrix()
      .translate(x, y, 0)
      .rotate(-lean.y * 9 * rise + tip - hold.y, lean.x * 15 * rise + face + hold.x, 0)
      .scale(unit, unit, unit);
    pace.refit();
    glass.draw(drifting ? dt : 0);
    stage.dataset.drawn = "";
    const more = moving || leaning || turning || drifting;
    if (!pace.felt(now, more)) giveUp();
    return more;
  });

  const resized = new ResizeObserver(() => {
    measure();
    wake();
  });

  (async () => {
    if (!(await fontReady(LETTERS[0])) || over) return gone();
    glass = createGlass(canvas, { gone });
    if (!glass) return gone();
    pace = createPace(glass, canvas);
    glass.dark = 1;
    if (!(await glass.say(LETTERS, { most: 1100 })) || over) return over ? undefined : gone();
    measure();
    resized.observe(stage);
    followPointer();
    wake();
  })();

  return () => {
    over = true;
    stop();
    hold.remove();
    resized.disconnect();
    glass?.remove();
    glass = null;
  };
}
