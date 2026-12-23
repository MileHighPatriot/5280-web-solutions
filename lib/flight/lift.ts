import { dice } from "@/lib/lights";
import { clamp, mix, smooth } from "@/lib/motion";
import { aim, type Eye, LIT, type Spark, type Three } from "./draw";
import { spell } from "./letters";
import type { Spot } from "./map";

/** Part of the screen, in page pixels. */
export type Box = { left: number; top: number; width: number; height: number };

const nearest = (value: number) => Math.round(value * 8) / 8;

/**
 * Lights that leave a town's streets and spell something in the sky over it, as big as fits in a box
 * on the screen as `eye` sees it.
 */
export function lift(
  text: string,
  town: Spot,
  box: Box,
  eye: Eye,
  [w, h]: [width: number, height: number],
  align?: "left" | "center",
): Spark[] {
  const { matrix: m } = aim(eye, w / h);
  const [c, s] = [Math.cos(eye.turn), Math.sin(eye.turn)];
  const [x, z] = town;
  // How far away the town is, and so how many pixels there are to a mile over it.
  const far = m[3] * x + m[11] * z + m[15];
  const mile = h / (2 * eye.open * far);
  // The middle of the box, over the town: first how high, then how far across.
  const [atX, atY] = [((box.left + box.width / 2) / w) * 2 - 1, 1 - ((box.top + box.height / 2) / h) * 2];
  const up = (atY * far - (m[1] * x + m[9] * z + m[13])) / (m[5] - atY * m[7]);
  const deep = far + m[7] * up;
  const across = (atX * deep - (m[0] * x + m[4] * up + m[8] * z + m[12])) / (m[0] * -c + m[8] * -s);

  const roll = dice(text.length * 97 + text.charCodeAt(0));
  const { dots, gap } = spell(text, box.width / mile, box.height / mile, align);
  // Lights on the left of the name come from the left of the town, so they don't cross on the way up.
  dots.sort((a, b) => a[0] - b[0]);
  return dots.map(([a, b], i): Spark => {
    const order = i / dots.length;
    const side = (order + (roll() - 0.5) * 0.16 - 0.5) * 5.5;
    const back = (roll() - 0.5) * 4;
    const [fx, fz] = [x - c * side - s * back, z - s * side + c * back];
    const cool = roll() < 0.4;
    return [
      ...(roll() < 0.5 ? ([nearest(fx), 0, fz] as const) : ([fx, 0, nearest(fz)] as const)),
      roll() * 0.55 + order * 0.45,
      x - c * (a + across),
      up + b,
      z - s * (a + across),
      gap * 0.43,
      ...(cool ? ([0.8, 0.88, 1] as const) : ([1, 0.72, 0.42] as const)),
      roll(),
    ];
  });
}

/** Where one of them is by now. The same sums as sparkVertex in shader.ts. */
function whereabouts([x, up, z, wait, toX, toUp, toZ, , , , , loose]: Spark, gone: number): Three {
  const t = clamp(gone * 1.6 - wait * 0.6);
  const [rise, over] = [t * t * (3 - 2 * t), smooth(0.12, 1, t)];
  const drift = Math.sin(t * Math.PI) * 0.32;
  return [
    mix(x, toX, over) + Math.sin(loose * 40 + t * 5) * drift,
    mix(up, toUp, rise) + Math.cos(loose * 70 + t * 4) * 0.5 * drift,
    mix(z, toZ, over) + Math.cos(loose * 55 + t * 5) * drift,
  ];
}

/** A light, and the spot in the streets it goes back to. */
export type Flyer = { spark: Spark; home: Three };

export const fromStreets = (sparks: Spark[]): Flyer[] =>
  sparks.map((spark) => ({ spark, home: spark.slice(0, 3) as Three }));

/** Lights that are already up go straight from one name to the next. Spare ones go home, and missing ones come up. */
export function regroup(now: Flyer[], gone: number, next: Spark[], turn: number): Flyer[] {
  const [c, s] = [Math.cos(turn), Math.sin(turn)];
  const across = (it: Spark) => -(it[4] * c + it[6] * s);
  const old = [...now].sort((a, b) => across(a.spark) - across(b.spark));
  const goals = [...next].sort((a, b) => across(a) - across(b));
  const many = Math.max(old.length, goals.length);
  /** Spreads the shorter list evenly through the longer one, each thing once. */
  const pick = <It>(list: It[], i: number) => {
    const at = Math.floor((i * list.length) / many);
    return i && Math.floor(((i - 1) * list.length) / many) === at ? null : list[at];
  };
  return Array.from({ length: many }, (_, i): Flyer => {
    const [flyer, goal] = [pick(old, i), pick(goals, i)];
    const home = flyer?.home ?? (goal!.slice(0, 3) as Three);
    const start = flyer ? whereabouts(flyer.spark, gone) : home;
    const [end, size] = goal ? [goal.slice(4, 7) as Three, goal[7]] : [home, 0.012];
    const loose = (goal ?? flyer!.spark)[11];
    return { spark: [...start, ((loose * 7.3) % 1) * 0.7 + (i / many) * 0.3, ...end, size, ...LIT, loose], home };
  });
}
