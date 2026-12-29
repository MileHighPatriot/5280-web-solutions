import { createPace } from "@/lib/glass/pace";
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
import { along } from "@/lib/stage";
import { createTurn } from "@/lib/turn";
import { around } from "./around";
import { createFlight, type Eye } from "./draw";
import { type Box, lift } from "./lift";
import { towns } from "./map";
import { createTags } from "./tags";

/**
 * The night flight on the areas page (components/areas/Flight.tsx). One number runs it: `at`, from 0 at
 * the page's heading through 1 for the first city to the last one. You rest a mile up in front of each
 * city while its lights spell its name, then fly on to the next. Drag the picture to fly around whatever
 * is ahead.
 */

const DEG = Math.PI / 180;
/** Seconds for the lights to come on, from the north end to the south. */
const OPENING = 2.8;
/** Seconds the cars keep going after the page stops moving. */
const COASTING = 3.5;
const FEET = 5280;

/** How each city comes up: which way you face, how far back you stop, and how high you climb on the way there. */
export const approaches: Record<string, { turn: number; back: number; climb: number }> = {
  "Fort Collins": { turn: 0, back: 8.2, climb: 0 },
  Boulder: { turn: 42, back: 7.6, climb: 1.5 },
  Denver: { turn: -4, back: 6.6, climb: 0.7 },
  Lakewood: { turn: 54, back: 7, climb: 0.35 },
  Aurora: { turn: -54, back: 7.4, climb: 0.6 },
  "Colorado Springs": { turn: 3, back: 8.4, climb: 2.2 },
};

export async function runFlight(root: HTMLElement, cities: { name: string; mile: number }[], gone: () => void) {
  const stage = root.querySelector<HTMLElement>(".fly-stage")!;
  const canvas = stage.querySelector("canvas")!;
  const blocks = [...root.querySelectorAll<HTMLElement>("[data-stop]")];
  const heading = root.querySelector<HTMLElement>(".fly-top")!;
  const words = [heading, ...root.querySelectorAll<HTMLElement>(".fly-words")];
  const tags = createTags(stage);
  const [mileText, upText] = [".fly-mile", ".fly-up"].map((part) => stage.querySelector(part)!);
  const where = stage.querySelector<HTMLElement>(".fly-where")!;
  const turner = stage.querySelector<HTMLElement>(".fly-turner")!;
  const calm = isCalm();
  const last = cities.length;

  const flight = await createFlight(canvas, gone);
  if (!flight || !root.isConnected) {
    flight?.remove();
    if (root.isConnected) gone();
    return null;
  }
  const pace = createPace(flight, canvas);

  /* ---- Where things go on the screen ---- */
  let [w, h] = [1, 1];
  let small = false;
  /** How far down the words stop. */
  let line = 0;
  let name: Box = { left: 0, top: 0, width: 1, height: 1 };
  let poses: Eye[] = [];
  let groups: (ReturnType<typeof flight.group> | null)[] = [];

  /** The bottom of a stop's words while they're in place, down from the top of the window. */
  function wordsEnd(k: number) {
    const from = k ? words[k].getBoundingClientRect().top - line : root.getBoundingClientRect().top;
    return words[k].querySelector("a:last-of-type:not(h3 a)")!.getBoundingClientRect().bottom - from;
  }

  function pose(k: number): Eye {
    const open = small ? 0.52 : 0.46;
    const tip = 4 * DEG;
    /** Shifts the picture so the ground ends this far up from the middle of the window, or just under the words. */
    const level = (tip: number, horizon: number) => {
      const under = 1 - ((wordsEnd(k) + (k ? -0.03 : 0.045) * h) / h) * 2;
      return Math.max(-0.6, Math.min(horizon, under)) - Math.tan(tip) / open;
    };
    if (!k) {
      return small
        ? { x: -1.5, up: 2.3, z: -9.5, turn: 1 * DEG, tip: 7 * DEG, roll: 0, open, shift: [0, level(7 * DEG, -0.06)] }
        : { x: -0.5, up: 2.4, z: -9.5, turn: 0, tip: 7 * DEG, roll: 0, open, shift: [0.1, level(7 * DEG, 0)] };
    }
    const { turn, back } = approaches[cities[k - 1].name];
    const [x, z] = towns[cities[k - 1].name];
    return {
      x: x + Math.sin(turn * DEG) * back,
      up: 1,
      z: z - Math.cos(turn * DEG) * back,
      turn: turn * DEG,
      tip,
      roll: 0,
      open,
      shift: [small ? 0 : 0.24, level(tip, small ? 0.03 : 0.08)],
    };
  }

  function measure() {
    [w, h] = [stage.clientWidth, stage.clientHeight];
    small = isStacked();
    line = parseFloat(getComputedStyle(words[1]).top) || 0;
    const { left, width } = heading.getBoundingClientRect();
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const top = parseFloat(getComputedStyle(root).getPropertyValue("--header")) * rem;
    const start = small ? left : Math.max(w * 0.375, words[1].getBoundingClientRect().right + 24);
    name = small
      ? { left: start, top: top + h * 0.018, width, height: h * 0.158 }
      : { left: start, top: top + h * 0.05, width: w - left - start, height: h * 0.31 };
    for (const [key, value] of Object.entries(name)) root.style.setProperty(`--name-${key}`, `${value.toFixed(1)}px`);
    poses = Array.from({ length: last + 1 }, (_, k) => pose(k));
    for (const group of groups) group?.drop();
    groups = cities.map(() => null);
    tags.measure();
  }

  /* ---- The flight ---- */
  let at = -1;
  let born: number | null = null;
  let driven = 3;
  let coasting = COASTING;
  const lean = { x: 0, y: 0 };
  const hold = createTurn(stage, { most: [62, 13], pull: 0.15, not: ".fly-turner" });
  /** How far ahead the middle of the picture is: the city, once you're there. */
  const ahead = [11, ...cities.map(({ name }) => approaches[name].back)];

  const reading = () =>
    along(blocks.map((block, i) => (i ? block.getBoundingClientRect().top - line : root.getBoundingClientRect().top)));

  /** You rest at each city, then go to the next in one move. */
  function eye(): Eye {
    const i = clamp(Math.floor(at), 0, last - 1);
    const t = i ? smooth(0.34, 0.96, at - i) : smooth(0, 0.92, at);
    const [from, to] = [poses[i], poses[i + 1]];
    const now = { ...from };
    for (const key of ["x", "up", "z", "turn", "tip", "open"] as const) now[key] = mix(from[key], to[key], t);
    now.shift = [mix(from.shift[0], to.shift[0], t), mix(from.shift[1], to.shift[1], t)];
    const { climb } = approaches[cities[i].name];
    const middle = Math.sin(t * Math.PI);
    // Higher on the long legs, looking down more, and leaning into the turns.
    now.up += climb * middle * middle;
    now.tip += climb * middle * 2.4 * DEG;
    now.roll = clamp((to.turn - from.turn) * 0.16, -0.16, 0.16) * middle * middle;
    return now;
  }

  /** How much of a city's name has been spelled. */
  const spelled = (k: number) => {
    const off = at - 1 - k;
    if (calm) return Math.abs(off) < 0.5 ? 1 : 0;
    return off < 0 ? smooth(k ? -0.34 : -0.5, -0.03, off) : 1 - smooth(0.3, 0.6, off);
  };

  /** How far south the lights are on. */
  function power() {
    if (calm) return 400;
    if (born === null) return -40;
    const t = (performance.now() - born) / 1000 / OPENING;
    return t > 1.6 ? 400 : -14 + 160 * clamp(t) ** 1.7 + Math.max(0, t - 1) * 120;
  }

  /** The tags, out of the way of the words and the lights. */
  function label(view: Eye, on: number) {
    const here = Math.round(at);
    const taken: Box[] = [];
    if (at < 0.6 || spelled(here - 1) > 0.2) {
      const { left, top, width, height } = words[here].getBoundingClientRect();
      const box = stage.getBoundingClientRect();
      taken.push({ left: left - box.left, top: top - box.top, width, height });
    }
    if (here && spelled(here - 1) > 0.1) taken.push(name);
    for (const { offsetLeft: left, offsetTop: top, offsetWidth: width, offsetHeight: height } of [where, turner])
      if (width) taken.push({ left, top, width, height });
    const inLights = cities.filter((_, k) => spelled(k) > 0.04).map((city) => city.name);
    tags.place(view, [w, h], { on, taken, without: inLights });
  }

  function draw() {
    pace.refit();
    const view = eye();
    const on = power();
    const nearest = Math.round(at) - 1;
    const names = [nearest - 1, nearest, nearest + 1].flatMap((k) => {
      if (!cities[k]) return [];
      const gone = spelled(k);
      // Worked out just before they're needed.
      if (Math.abs(at - 1 - k) < 0.62) {
        const { name: text } = cities[k];
        groups[k] ??= flight!.group(lift(text, towns[text], name, poses[k + 1], [w, h], small ? "left" : "center"));
      }
      return gone > 0 && groups[k] ? [{ lights: groups[k], gone }] : [];
    });
    const i = clamp(Math.floor(at), 0, last - 1);
    const miles = [cities[0].mile + 12, ...cities.map(({ mile }) => mile)];
    const mile = Math.round(mix(miles[i], miles[i + 1], i ? smooth(0.34, 0.96, at - i) : smooth(0, 0.92, at)));
    mileText.textContent = `I-25, mile ${mile}`;
    upText.textContent = `${(Math.round((view.up * FEET) / 10) * 10).toLocaleString("en-US")} feet up`;

    around(view, mix(ahead[i], ahead[i + 1], at - i), hold.x, hold.y);
    view.turn += lean.x * 2.2 * DEG;
    view.x -= lean.x * 0.12 * Math.cos(view.turn);
    view.tip += lean.y * 0.8 * DEG;
    view.shift[1] -= ((Math.tan(view.tip) - Math.tan(view.tip - lean.y * 0.8 * DEG)) / view.open) * 0.4;
    flight!.draw(view, { on, driven, names });
    label(view, on);
  }

  const stop = addMover((dt, now) => {
    const box = root.getBoundingClientRect();
    if (box.bottom < -40 || box.top > innerHeight + 40) return false;
    const goal = calm ? Math.round(reading()) : reading();
    const moving = Math.abs(goal - at) > 0.0004;
    // With less motion a picture stays how it was turned, until the next one.
    if (calm && moving) hold.go(0);
    at = calm || at < 0 || !moving ? goal : mix(at, goal, ease(dt, 5));
    const live = !calm && hasMouse();
    const [toX, toY] = live ? [pointer.x, pointer.y] : [0, 0];
    lean.x = mix(lean.x, toX, ease(dt, 3));
    lean.y = mix(lean.y, toY, ease(dt, 3));
    const leaning = Math.abs(lean.x - toX) + Math.abs(lean.y - toY) > 0.004;
    const turning = hold.step(dt);
    const opening = !calm && born !== null && now - born < OPENING * 1650;

    // The cars drive while you're moving, then coast to a stop.
    coasting = moving || turning || opening ? COASTING : Math.max(0, coasting - dt);
    if (!calm) driven += dt * smooth(0, 1, coasting / COASTING);

    // On a phone a city's words wait until they're in place, so you never read them over its lights.
    const early = small ? 0.03 : 0.16;
    blocks.forEach((block, i) => block.toggleAttribute("data-here", at - i > -early && at - i < (i ? 0.42 : 0.29)));
    draw();
    const more = moving || leaning || turning || opening || (!calm && coasting > 0);
    if (!pace.felt(now, more)) gone();
    return more;
  });

  /** Tabbing to a city's links flies you there, so the ring lands around its name. */
  const visit = ({ target }: FocusEvent) => {
    const it = target as HTMLElement;
    if (it.matches(":focus-visible"))
      it.closest(".fly-stop")?.scrollIntoView({ behavior: calm ? "instant" : "smooth" });
  };
  root.addEventListener("focusin", visit);

  const resized = new ResizeObserver(() => {
    measure();
    pace.fit();
    wake();
  });
  const family = getComputedStyle(document.documentElement).getPropertyValue("--font-text").split(",")[0];
  await document.fonts.load(`650 100px ${family}`).catch(() => {});
  measure();
  pace.fit();
  resized.observe(stage);
  followPointer();
  born = performance.now();
  root.dataset.running = "";
  wake();

  return {
    remove() {
      stop();
      hold.remove();
      root.removeEventListener("focusin", visit);
      resized.disconnect();
      flight.remove();
      delete root.dataset.running;
      for (const block of blocks) block.removeAttribute("data-here");
    },
  };
}
