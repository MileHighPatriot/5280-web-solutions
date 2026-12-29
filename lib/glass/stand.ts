import { addMover, clamp, ease, followPointer, hasMouse, isCalm, isSmall, mix, pointer, wake } from "@/lib/motion";
import { createTurn } from "@/lib/turn";
import { createGlass, fontReady, type Glass, type How, linesFor, type Size, sizeOf } from "./engine";
import { createPace } from "./pace";

/** Seconds the light inside keeps drifting after the last thing that moved. Then everything rests. */
const DRIFT = 3;
/** Seconds it rings for. */
const RING = 1.3;

type Options = {
  /** In the dark studio rather than on the page. */
  dark?: boolean;
  /** How far it leans, in degrees. */
  tip?: number;
  /** Every letter it will be changed to. They all get the same room, so they can melt into each other. */
  letters?: string;
  /** The same for whole words. Each is as large as the slot allows, and they all stand on one floor. */
  words?: string[];
  /** Where that floor is, as a share of the slot's height. The slot's second canvas shows the reflection in it. */
  floor?: number;
  /** Half the depth of the glass, in capital-letter heights. */
  thick?: number;
  /** Lines start together at the left edge of the slot, instead of in the middle. */
  left?: boolean;
  /** Rings like a phone when it arrives, and again when someone points at the link it's in. */
  rings?: boolean;
  /** Someone took hold of it and flicked it to the right (1) or to the left (-1). */
  flick?: (way: 1 | -1) => void;
};

/**
 * Glass that stands somewhere in a page: a grade, a name, "404". It rises as it scrolls into view,
 * leans toward the pointer, and can be taken hold of and turned (lib/turn.ts). The slot holds the same
 * words in plain blue, then a canvas; once glass is drawn the slot gets data-drawn, which hides them
 * (app/styles/glass.css).
 */
export function stand(slot: HTMLElement, options: Options = {}) {
  const { dark = false, tip = 10, letters, words, floor, thick, left = false, rings = false, flick } = options;
  const [canvas, mirror] = slot.querySelectorAll("canvas");
  let glass: Glass | null = null;
  let pace: ReturnType<typeof createPace> | null = null;
  let wanted = "";
  let shown = "";
  let unit = 1;
  /** How far left of the middle it stands. */
  let aside = 0;
  /** How far below its middle the floor under the words is. */
  let foot = 0;
  let rise = 0;
  let until = 0;
  let size: Size = [0, 0];
  const lean = { x: 0, y: 0 };
  /** How far it turns as the page carries it past, in degrees. A wide word only turns a little. */
  const turn = isCalm() ? 0 : words || rings ? 6 : letters || !left ? 22 : 8;
  /** Which way it faces when nobody is moving it, in degrees, and where it is on its way there. */
  let face = dark ? 12 : 0;
  let facing = face;
  const calm = isCalm();
  let rang = rings ? 0 : -1e9;
  const hold = createTurn(slot, { flick, root: slot.closest<HTMLElement>("[data-turns]") ?? slot });

  /** How to cut some words for a slot of this size. */
  function plan(text: string, [w, h]: Size): { lines: string[]; unit: number; how: How } {
    // The slot's padding, if it has any, is the margin.
    const margin = parseFloat(getComputedStyle(slot).paddingLeft);
    const wide = margin ? w - margin * 2 : w * (isSmall() ? 0.88 : 0.86);
    if (letters) {
      const room: Size = [Math.max(...[...letters].map((c) => sizeOf([c]).W)), 1];
      return { lines: [text], unit: Math.min((w * 0.8) / room[0], h * 0.74), how: { room, most: 1000 } };
    }
    if (words) {
      const own = (word: string) => Math.min(wide / sizeOf([word]).W, h * (floor ? floor * 0.84 : 0.7));
      const all = words.map(own);
      const unit = Math.min(...all);
      const room: Size = [wide / unit, Math.max(...all) / unit];
      return { lines: [text], unit, how: { room, scale: own(text) / unit, most: clamp(w * 1.3, 700, 1300) } };
    }
    return { ...linesFor(text, wide, h * (left ? 0.8 : 0.7)), how: { most: left ? 1300 : 1000, left } };
  }

  const gone = () => slot.removeAttribute("data-drawn");

  async function say(text: string, flow = true) {
    wanted = text;
    const [w, h] = (size = [slot.clientWidth, slot.clientHeight]);
    if (!w || !h) return;
    if (!(await fontReady(text))) return;
    glass ??= createGlass(canvas, thick ? { gone, thick } : { gone });
    if (!glass) return;
    pace ??= createPace(glass, canvas);
    glass.dark = dark ? 1 : 0;
    const { lines, how, ...best } = plan(text, size);
    if (!(await glass.say(lines, { ...how, flow: flow && !calm && !!shown }))) return;
    shown = text;
    unit = best.unit;
    aside = left ? size[0] / 2 - parseFloat(getComputedStyle(slot).paddingLeft) - (sizeOf(lines).W * unit) / 2 : 0;
    foot = ((how.room?.[1] ?? 0) / 2) * unit;
    // A long word swings out of its own picture sooner than a single letter does.
    hold.reach = [clamp(84 - ((sizeOf(lines).W * unit) / h) * 18, 30, 68), 18];
    pace.fit();
    until = performance.now() + DRIFT * 1000;
    wake();
    // A few can wait on the graphics chip. More would take too much of its memory.
    if (words && words.length < 5) glass.keep(words.map((word) => plan(word, size)));
  }

  /** The floor in front of the glass, with the glass upside down in it. Small, so it comes out soft. */
  function reflect() {
    if (!mirror || !floor) return;
    const pen = mirror.getContext("2d")!;
    const small = Math.min(1, 460 / canvas.width);
    const from = canvas.height * floor;
    const deep = canvas.height - from;
    const [w, h] = [Math.round(canvas.width * small), Math.round(deep * small)];
    if (mirror.width !== w || mirror.height !== h) [mirror.width, mirror.height] = [w, h];
    pen.setTransform(1, 0, 0, -1, 0, h);
    pen.globalCompositeOperation = "copy";
    pen.drawImage(canvas, 0, from - deep, canvas.width, deep, 0, 0, w, h);
  }

  followPointer();
  const stop = addMover((dt, now) => {
    if (!glass?.ready || !pace) return false;
    const box = slot.getBoundingClientRect();
    if (box.bottom < -40 || box.top > innerHeight + 40) return false;

    const live = !calm && (hasMouse() || pointer.held);
    const middle = (box.top + box.height / 2 - innerHeight / 2) / innerHeight;
    const x = live ? pointer.x : 0;
    const y = live ? pointer.y : clamp(middle, -0.6, 0.6) * (calm ? 0 : 1.4);
    lean.x = mix(lean.x, x, ease(dt, 5));
    lean.y = mix(lean.y, y, ease(dt, 5));
    const up = box.top < innerHeight * 0.8 || rise > 0.5 ? 1 : 0.02;
    rise = calm ? 1 : Math.abs(up - rise) < 0.002 ? up : mix(rise, up, ease(dt, 3.4));

    facing = calm || Math.abs(face - facing) < 0.02 ? face : mix(facing, face, ease(dt, 3.6));
    const leaning = Math.abs(lean.x - x) + Math.abs(lean.y - y) > 0.002;
    const turning = hold.step(dt);
    if (!rang && rise > 0.9) rang = now + 350;
    // Two short rings that start hard and die away.
    const since = calm ? RING : (now - rang) / 1000;
    const ringing = rang > 0 && since < RING;
    const beat = since % 0.62;
    const shake = ringing && since > 0 ? Math.sin(since * 118) * Math.max(0, 1 - beat / 0.46) : 0;
    const stirred = leaning || turning || rise !== up || facing !== face || glass.changing || ringing;
    if (stirred) until = now + DRIFT * 1000;
    const drifting = until > now && !calm;

    // Turned by hand, a word throws its light much further, so there's less of it, and none at the edges.
    glass.soft = Math.min(1, (Math.abs(hold.x) + Math.abs(hold.y)) / 24);
    glass.shade = 1 - glass.soft * 0.4;
    glass.eye = 1500;
    glass.rise = rise;
    glass.light = [lean.x * 0.9 - 0.1 + shake * 0.16, lean.y * 0.7];
    glass.sheet = new DOMMatrix().translate(0, 0, -(glass.thick * rise + 0.1) * unit);
    glass.matrix = new DOMMatrix()
      .translate(-aside, floor ? slot.clientHeight * (floor - 0.5) - foot : dark ? 0 : -slot.clientHeight * 0.045, 0)
      .rotate(
        -lean.y * tip - hold.y,
        lean.x * tip * 1.5 + facing + clamp(middle, -0.9, 0.9) * (shown.length > 2 ? Math.min(turn, 9) : turn) + hold.x,
        shake * 0.9,
      )
      .scale(unit, unit, unit);
    pace.fit();
    glass.draw(drifting ? dt : 0);
    reflect();
    slot.dataset.drawn = "";
    const more = stirred || drifting;
    if (!pace.felt(now, more)) glass.giveUp();
    return more;
  });

  // A new size means new lines and a new unit. Phones resize the page when their address bar hides,
  // so only a real change counts.
  const resized = new ResizeObserver(() => {
    if (!wanted || (slot.clientWidth === size[0] && Math.abs(slot.clientHeight - size[1]) < 2)) return;
    say(wanted, false);
  });
  resized.observe(slot);

  const bell = rings ? slot.closest("a") : null;
  const ring = () => {
    if (!rang || performance.now() - rang < RING * 1000) return;
    rang = performance.now();
    wake();
  };
  bell?.addEventListener("pointerenter", ring);
  bell?.addEventListener("focus", ring);

  return {
    say,
    /** Turns it to face another way, in degrees. */
    face(way: number) {
      face = way;
      if (!shown) facing = way;
      wake();
    },
    remove() {
      stop();
      hold.remove();
      resized.disconnect();
      bell?.removeEventListener("pointerenter", ring);
      bell?.removeEventListener("focus", ring);
      glass?.remove();
      glass = null;
      gone();
    },
  };
}
