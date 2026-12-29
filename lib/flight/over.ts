import { createPace } from "@/lib/glass/pace";
import {
  addMover,
  clamp,
  ease,
  followPointer,
  hasMouse,
  isCalm,
  isSideways,
  isSmall,
  mix,
  pointer,
  smooth,
  wake,
} from "@/lib/motion";
import { createTurn } from "@/lib/turn";
import { around } from "./around";
import { createFlight, type Eye } from "./draw";
import { type Box, type Flyer, fromStreets, lift, regroup } from "./lift";
import { towns } from "./map";
import { approaches } from "./run";
import { createTags } from "./tags";

/**
 * One city at night, on its own page (components/areas/CityTop.tsx): its lights come on, some of them
 * take off and spell something over it, and they change places when it changes. Scrolling flies you closer,
 * and dragging flies you around it.
 */

const DEG = Math.PI / 180;
/** Seconds for the lights to come on, until the first ones take off, and for them to get into place. */
const OPENING = 2;
const HOLD = 0.7;
const FORMING = 2.4;
const COASTING = 3.5;

export async function runCity(root: HTMLElement, city: string, first: string, gone: () => void) {
  const stage = root.querySelector<HTMLElement>(".city-stage")!;
  const canvas = stage.querySelector("canvas")!;
  const [sky, ground] = [".city-sky", ".city-ground"].map((part) => root.querySelector<HTMLElement>(part)!);
  const covers = [...root.querySelectorAll<HTMLElement>(".city-words, .city-field, .city-turner")];
  const tags = createTags(stage);
  const calm = isCalm();

  const flight = await createFlight(canvas, gone);
  if (!flight || !root.isConnected) {
    flight?.remove();
    if (root.isConnected) gone();
    return null;
  }
  const pace = createPace(flight, canvas);

  let [w, h] = [1, 1];
  let small = false;
  let name: Box = { left: 0, top: 0, width: 1, height: 1 };
  let taken: Box[] = [];
  let rest: Eye;
  let text = first;
  let flyers: Flyer[] = [];
  let lights: ReturnType<typeof flight.group> | null = null;
  /** The size the lights had before this change, or nothing if they're still in the streets. */
  let before: number | undefined;
  /** When they started forming, and how far along they are. */
  let since: number | null = null;
  let formed = 0;

  function measure() {
    const box = stage.getBoundingClientRect();
    const within = (it: HTMLElement): Box => {
      const { left, top, width, height } = it.getBoundingClientRect();
      return { left: left - box.left, top: top - box.top, width, height };
    };
    [w, h] = [box.width, box.height];
    // On a phone on its side the words come after, like on one held upright.
    small = isSmall() || isSideways();
    name = within(sky);
    taken = [name, ...covers.map(within)];
    const { turn, back } = approaches[city];
    const [x, z] = towns[city];
    const tip = 4 * DEG;
    // As much to see up and down as on the areas page, whatever the shape of the picture.
    const open = (small ? 0.52 : 0.46) * clamp(h / innerHeight, 0.5, 1.2);
    const horizon = 1 - (within(ground).top / h) * 2;
    rest = {
      x: x + Math.sin(turn * DEG) * back,
      up: 1,
      z: z - Math.cos(turn * DEG) * back,
      turn: turn * DEG,
      tip,
      roll: 0,
      open,
      shift: [small ? 0 : 0.24, horizon - Math.tan(tip) / open],
    };
    tags.measure();
  }

  const compose = () => lift(text, towns[city], name, rest, [w, h], small ? "left" : "center");

  function show(next: Flyer[]) {
    lights?.drop();
    flyers = next;
    lights = flight!.group(flyers.map(({ spark }) => spark));
  }

  /** Everything where it belongs, straight away: to begin with, and when the window changes size. */
  function settle() {
    show(fromStreets(compose()));
    before = undefined;
  }

  let born = 0;
  let driven = 3;
  let coasting = COASTING;
  let closer = 0;
  const lean = { x: 0, y: 0 };
  const hold = createTurn(stage, { most: [62, 13], pull: 0.15, root });

  function draw(now: number) {
    pace.refit();
    const age = (now - born) / 1000;
    const on =
      calm || age > OPENING * 1.8
        ? 400
        : rest.z - 2 + 70 * clamp(age / OPENING) ** 1.8 + Math.max(0, age - OPENING) * 200;
    const eye: Eye = { ...rest, shift: [...rest.shift] };
    const nearer = closer * 2.6;
    eye.x -= Math.sin(rest.turn) * nearer;
    eye.z += Math.cos(rest.turn) * nearer;
    around(eye, approaches[city].back - nearer, hold.x, hold.y);
    eye.turn += lean.x * 2.2 * DEG;
    eye.x -= lean.x * 0.12 * Math.cos(eye.turn);
    eye.up -= lean.y * 0.05;
    flight!.draw(eye, { on, driven, names: lights ? [{ lights, gone: formed, before }] : [] });
    tags.place(eye, [w, h], { on, taken, without: [city] });
  }

  const stop = addMover((dt, now) => {
    const box = stage.getBoundingClientRect();
    if (box.bottom < -40 || box.top > innerHeight + 40) return false;
    const goal = calm ? 0 : clamp(scrollY / h, 0, 1.2);
    const moving = Math.abs(goal - closer) > 0.0005;
    closer = moving ? mix(closer, goal, ease(dt, 6)) : goal;
    const live = !calm && hasMouse();
    const [toX, toY] = live ? [pointer.x, pointer.y] : [0, 0];
    lean.x = mix(lean.x, toX, ease(dt, 3));
    lean.y = mix(lean.y, toY, ease(dt, 3));
    const leaning = Math.abs(lean.x - toX) + Math.abs(lean.y - toY) > 0.004;
    const turning = hold.step(dt);
    if (since === null && now - born > (OPENING * 0.4 + HOLD) * 1000) since = now;
    formed = calm ? 1 : since === null ? 0 : smooth(0, 1, (now - since) / 1000 / FORMING);
    const forming = !calm && formed < 1;
    const opening = !calm && now - born < OPENING * 1900;
    coasting = moving || turning || forming || opening ? COASTING : Math.max(0, coasting - dt);
    if (!calm) driven += dt * smooth(0, 1, coasting / COASTING);
    draw(now);
    const more = moving || leaning || turning || forming || opening || (!calm && coasting > 0);
    if (!pace.felt(now, more)) gone();
    return more;
  });

  const family = getComputedStyle(document.documentElement).getPropertyValue("--font-text").split(",")[0];
  await document.fonts.load(`650 100px ${family}`).catch(() => {});
  const resized = new ResizeObserver(() => {
    measure();
    pace.fit();
    settle();
    wake();
  });
  measure();
  pace.fit();
  settle();
  resized.observe(stage);
  followPointer();
  born = performance.now();
  root.dataset.running = "";
  wake();

  return {
    /** Has the lights spell something else. */
    spell(next: string) {
      if (next === text) return;
      text = next;
      if (calm || !formed) settle();
      else {
        const size = flyers.reduce((most, { spark }) => Math.max(most, spark[7]), 0);
        show(regroup(flyers, formed, compose(), rest.turn));
        before = size;
        since = performance.now();
        formed = 0;
      }
      wake();
    },
    remove() {
      stop();
      hold.remove();
      resized.disconnect();
      flight.remove();
      delete root.dataset.running;
    },
  };
}
