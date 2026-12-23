/**
 * Draws the Front Range at night from the air: the lights of every town, the highways between them,
 * and names spelled out in lights over the towns. lib/flight/run.ts decides where the eye goes.
 * Browser only.
 */
import { fit, isSoftware, prepare, type Program } from "@/lib/gl";
import { dice } from "@/lib/lights";
import { foothills, highway, patches, roads, type Spot, towns } from "./map";
import {
  groundFragment,
  groundVertex,
  lampFragment,
  lampVertex,
  nightFragment,
  nightVertex,
  roadFragment,
  roadVertex,
  sparkVertex,
} from "./shader";

/** Where you're flying, in miles, and which way you look. */
export type Eye = {
  x: number;
  up: number;
  z: number;
  /** Which way: 0 is south, and more is toward the west. In radians, like the two below. */
  turn: number;
  /** How far down you look, and how far the plane leans over. */
  tip: number;
  roll: number;
  /** Half of how much you see up and down, one mile away. */
  open: number;
  /** Slides the picture over without turning, from -1 to 1 across and up. */
  shift: [across: number, up: number];
};

export type Three = [number, number, number];

/** What an eye comes to: where a point lands on the screen, and the way each part of the screen looks. */
export function aim({ x, up, z, turn, tip, roll, open, shift: [hx, hy] }: Eye, wide: number) {
  const [c, s, ct, st, cr, sr] = [turn, tip, roll].flatMap((angle) => [Math.cos(angle), Math.sin(angle)]);
  const ahead: Three = [-s * ct, -st, c * ct];
  const flat: Three = [-c, 0, -s];
  const over: Three = [
    flat[1] * ahead[2] - flat[2] * ahead[1],
    flat[2] * ahead[0] - flat[0] * ahead[2],
    flat[0] * ahead[1] - flat[1] * ahead[0],
  ];
  const right = flat.map((part, i) => part * cr + over[i] * sr) as Three;
  const above = over.map((part, i) => part * cr - flat[i] * sr) as Three;
  const [ox, oy] = [open * wide, open];
  const rows = [
    right.map((part, i) => part / ox + ahead[i] * hx),
    above.map((part, i) => part / oy + ahead[i] * hy),
    ahead,
    ahead,
  ];
  const here = [x, up, z];
  const ends = rows.map((row, i) => -row.reduce((sum, part, k) => sum + part * here[k], 0) - (i === 2 ? 0.1 : 0));
  return {
    matrix: [0, 1, 2, 3].flatMap((column) => rows.map((row, i) => (column < 3 ? row[column] : ends[i]))),
    across: right.map((part) => part * ox) as Three,
    above: above.map((part) => part * oy) as Three,
    ahead: ahead.map((part, i) => part - right[i] * ox * hx - above[i] * oy * hy) as Three,
  };
}

/* ---------- The ground ---------- */
const [WEST, EAST, NORTH, SOUTH] = [-26, 44, -14, 142];
const [ACROSS, DOWN] = [EAST - WEST + 1, SOUTH - NORTH + 1];

/** Every square mile that has a town on it: its corner, and how built-up each of its four corners is. */
function miles() {
  const busy = new Float32Array(ACROSS * DOWN);
  for (const [[x, z], reach, thick] of patches) {
    const far = reach * 1.2;
    for (let j = Math.ceil(z - far); j <= z + far; j++) {
      for (let i = Math.ceil(x - far); i <= x + far; i++) {
        const at = (j - NORTH) * ACROSS + i - WEST;
        if (i < WEST || i > EAST || j < NORTH || j > SOUTH) continue;
        const out = Math.hypot(i - x, j - z) / far;
        const here = thick * Math.min(1, Math.max(0, (1 - out) * 2.1));
        busy[at] = 1 - (1 - busy[at]) * (1 - here);
      }
    }
  }
  const roll = dice(52);
  for (let i = 0; i < busy.length; i++) busy[i] *= 0.62 + roll() * 0.38;
  const found: number[] = [];
  for (let j = 0; j < DOWN - 1; j++) {
    for (let i = 0; i < ACROSS - 1; i++) {
      const at = j * ACROSS + i;
      const corners = [busy[at], busy[at + 1], busy[at + ACROSS], busy[at + ACROSS + 1]];
      if (Math.max(...corners) > 0.04) found.push(i + WEST, j + NORTH, ...corners);
    }
  }
  return new Float32Array(found);
}

/** One mile of street lights: where each is, how bright, and how often it's there. Well shuffled. */
function lamps() {
  const all: number[][] = [];
  const street = (at: number, gap: number, bright: number, chance: number) => {
    for (let along = gap / 2; along < 1; along += gap)
      all.push([at, along, bright, chance], [along, at, bright, chance]);
  };
  for (let i = 0; i < 8; i++) {
    if (!i) street(0, 0.034, 1, 1.5);
    else if (i === 4) street(0.5, 0.055, 0.7, 1);
    else street(i / 8, 0.085, 0.34, 0.8);
  }
  const roll = dice(5280);
  for (let i = all.length - 1; i > 0; i--) {
    const k = Math.floor(roll() * (i + 1));
    [all[i], all[k]] = [all[k], all[i]];
  }
  return new Float32Array(all.flat());
}

/* ---------- Roads ---------- */
/** A smooth line through some places, with a point every quarter mile or so and which way it's going there. */
function smoothed(points: Spot[]) {
  const line: [x: number, z: number, wayX: number, wayZ: number][] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b, c, d] = [
      points[Math.max(0, i - 1)],
      points[i],
      points[i + 1],
      points[Math.min(points.length - 1, i + 2)],
    ];
    const steps = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) * 4);
    // Long stretches and short ones meet without a kink.
    const apart = (p: Spot, q: Spot) => Math.hypot(q[0] - p[0], q[1] - p[1]) || 1e-3;
    const here = apart(b, c);
    const [before, after] = [here / (here + apart(a, b)), here / (here + apart(c, d))];
    for (let k = 0; k < steps + (i === points.length - 2 ? 1 : 0); k++) {
      const t = k / steps;
      const at = (n: 0 | 1) => {
        const [m1, m2] = [(c[n] - a[n]) * before, (d[n] - b[n]) * after];
        return (
          (2 * t ** 3 - 3 * t * t + 1) * b[n] +
          (t ** 3 - 2 * t * t + t) * m1 +
          (3 * t * t - 2 * t ** 3) * c[n] +
          (t ** 3 - t * t) * m2
        );
      };
      line.push([at(0), at(1), 0, 0]);
    }
  }
  line.forEach((point, i) => {
    const [p, q] = [line[Math.max(0, i - 1)], line[Math.min(line.length - 1, i + 1)]];
    const long = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
    point[2] = (q[0] - p[0]) / long;
    point[3] = (q[1] - p[1]) / long;
  });
  return line;
}

const strip = (line: ReturnType<typeof smoothed>) => line.flatMap((point) => [...point, -1, ...point, 1]);

/** What a set of moving lights is made of: from, wait, to, size, color, and one more number. */
export type Spark = [...from: Three, wait: number, ...to: Three, size: number, ...color: Three, more: number];

/** How big a street light is, in miles, before it takes off, and the color it turns up there. */
const STREET = 0.017;
export const LIT: Three = [0.86, 0.91, 1];

const HEAD: Three = [1, 0.95, 0.86];
const TAIL: Three = [1, 0.13, 0.08];

/** Cars on the highways: headlights one way and tail lights the other, thicker near Denver. */
function cars(lines: ReturnType<typeof smoothed>[]) {
  const roll = dice(25);
  const [, middle] = towns.Denver;
  return lines.flatMap((line, i) => {
    const main = !i;
    const found: Spark[] = [];
    for (const south of [true, false]) {
      for (const [x, z, wx, wz] of line) {
        const near = Math.exp(-(((z - middle) / 17) ** 2)) + 0.45 * Math.exp(-(((z - 121) / 9) ** 2));
        for (let k = 0; k < 2; k++) {
          if (roll() > (main ? 0.3 + near * 0.85 : 0.1 + near * 0.3)) continue;
          // They drive on the right.
          const way = south ? 1 : -1;
          const [ox, oz] = [-wz * way, wx * way].map((part) => part * (0.028 + (main ? roll() * 0.03 : 0)));
          const long = 0.9 + roll() * 0.5;
          const from: Three = [x + ox - wx * way * long, 0.004, z + oz - wz * way * long];
          const to: Three = [x + ox + wx * way * long, 0.004, z + oz + wz * way * long];
          const bright = (main ? 0.95 : 0.55) * (0.6 + roll() * 0.4);
          // Headlights come toward you when you look south, and tail lights go away.
          const color = (south ? TAIL : HEAD).map((part) => part * bright) as Three;
          found.push([...from, roll(), ...to, main ? 0.02 : 0.014, ...color, 0.05 + roll() * 0.03]);
        }
      }
    }
    return found;
  });
}

/** Lights that stay where they are: farms on the plains, a few cabins in the hills, and tall buildings downtown. */
function lonely() {
  const roll = dice(303);
  const found: Spark[] = [];
  const still = (x: number, up: number, z: number, size: number, color: Three) =>
    found.push([x, up, z, 0, x, up, z, size, ...color, 0]);
  const hills = (z: number) => {
    const i = Math.max(
      1,
      foothills.findIndex(([, south]) => south > z),
    );
    const [[ax, az], [bx, bz]] = [foothills[i - 1], foothills[i]];
    return ax + ((bx - ax) * (z - az)) / (bz - az);
  };
  for (let i = 0; i < 3600; i++) {
    const [x, z] = [WEST - 8 + roll() * 84, -26 + roll() * 172];
    if (x < hills(z) && roll() > 0.12) continue;
    const bright = 0.25 + roll() ** 3 * 0.75;
    still(x, 0, z, 0.013 + bright * 0.008, [bright, bright * (0.62 + roll() * 0.3), bright * (0.3 + roll() * 0.5)]);
  }
  // Downtown Denver's streets run at an angle to the rest. Then the tech center, and downtown in the Springs.
  for (const [[x, z], many, reach, tall, angle] of [
    [[towns.Denver[0] - 0.35, towns.Denver[1] - 0.55], 74, 0.62, 0.42, Math.PI / 4],
    [[5.4, 66.6], 26, 0.5, 0.12, 0],
    [[towns["Colorado Springs"][0] - 0.9, towns["Colorado Springs"][1] + 0.4], 22, 0.3, 0.1, 0],
  ] as [Spot, number, number, number, number][]) {
    for (let i = 0; i < many; i++) {
      const [a, b] = [roll() + roll() - 1, roll() + roll() - 1].map((part) => Math.round((part * reach) / 0.07) * 0.07);
      const [px, pz] = [x + a * Math.cos(angle) - b * Math.sin(angle), z + a * Math.sin(angle) + b * Math.cos(angle)];
      const top = tall * (0.25 + 0.75 * roll()) * Math.exp(-(a * a + b * b) / (reach * reach));
      for (let up = 0.012; up < top; up += 0.013) {
        for (const side of [-0.011, 0.011]) {
          if (roll() < 0.42) continue;
          const bright = 0.35 + roll() * 0.4;
          still(px + side, up, pz + (roll() - 0.5) * 0.02, 0.008, [bright, bright * 0.88, bright * 0.7]);
        }
      }
      if (top > tall * 0.45) still(px, top + 0.012, pz, 0.014, [1, 0.12, 0.08]);
    }
  }
  return found;
}

/** The towns big enough to light up the sky above them. */
const glows: [Spot, bright: number][] = [
  [towns["Fort Collins"], 0.45],
  [towns.Denver, 1],
  [towns["Colorado Springs"], 0.7],
];

export async function createFlight(canvas: HTMLCanvasElement, gone: () => void) {
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    powerPreference: "high-performance",
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl || isSoftware(gl)) return null;
  const lost = () => gone();
  canvas.addEventListener("webglcontextlost", lost);

  const programs = await prepare(gl, [
    [nightVertex, nightFragment],
    [groundVertex, groundFragment],
    [lampVertex, lampFragment],
    [roadVertex, roadFragment],
    [sparkVertex, lampFragment],
  ]);
  if (!programs) return null;
  const [night, ground, lamp, way, spark] = programs;

  /** A list of points on the graphics chip. `parts` says how many numbers go to each input. */
  function shape(data: Float32Array | number[], parts: number[], first = 0) {
    const layout = gl!.createVertexArray();
    gl!.bindVertexArray(layout);
    const buffer = gl!.createBuffer()!;
    gl!.bindBuffer(gl!.ARRAY_BUFFER, buffer);
    const numbers = data instanceof Float32Array ? data : new Float32Array(data);
    gl!.bufferData(gl!.ARRAY_BUFFER, numbers, gl!.STATIC_DRAW);
    const each = parts.reduce((sum, part) => sum + part);
    parts.forEach((part, i) => {
      gl!.enableVertexAttribArray(first + i);
      const before = parts.slice(0, i).reduce((sum, more) => sum + more, 0);
      gl!.vertexAttribPointer(first + i, part, gl!.FLOAT, false, each * 4, before * 4);
    });
    return { layout, buffer, count: numbers.length / each };
  }

  const whole = shape([-1, -1, 3, -1, -1, 3], [2]);
  const all = miles();
  const template = shape(lamps(), [4]);
  // The miles you can see, again for every frame.
  const seen = new Float32Array(all.length);
  const seenBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, seenBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, seen.byteLength, gl.DYNAMIC_DRAW);
  const start = (from: number) => {
    gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 24, from * 24);
    gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 24, from * 24 + 8);
  };
  for (const input of [1, 2]) {
    gl.enableVertexAttribArray(input);
    gl.vertexAttribDivisor(input, 1);
  }
  start(0);

  const lines = [highway, ...roads].map(smoothed);
  const paths = lines.map((line) => shape(strip(line), [4, 1]));
  const still = shape(lonely().flat(), [4, 4, 4]);
  const traffic = shape(cars(lines).flat(), [4, 4, 4]);

  const { ONE, POINTS, TRIANGLE_STRIP } = gl;
  gl.disable(gl.DEPTH_TEST);
  gl.blendFunc(ONE, ONE);

  return {
    resize: (width: number, height: number, ratio: number) => fit(canvas, width, height, ratio),

    /** Lights that can go from one place to another together. */
    group(sparks: Spark[]) {
      const made = shape(sparks.flat(), [4, 4, 4]);
      return {
        ...made,
        drop() {
          gl.deleteBuffer(made.buffer);
          gl.deleteVertexArray(made.layout);
        },
      };
    },

    /**
     * `on` is how many miles south the power has reached, `driven` is for how long the cars have been
     * going, and `names` are the groups to draw with how far along each one is.
     */
    draw(eye: Eye, { on, driven, names }: { on: number; driven: number; names: Name[] }) {
      const wide = canvas.width / canvas.height;
      const { matrix, across, above, ahead } = aim(eye, wide);
      const ratio = canvas.width / (canvas.clientWidth || canvas.width);
      gl.viewport(0, 0, canvas.width, canvas.height);

      gl.disable(gl.BLEND);
      gl.useProgram(night.program);
      gl.uniform3f(night.at.across, ...across);
      gl.uniform3f(night.at.above, ...above);
      gl.uniform3f(night.at.ahead, ...ahead);
      gl.uniform3f(night.at.eye, eye.x, eye.up, eye.z);
      gl.uniform4fv(
        night.at.domes,
        glows.flatMap(([[x, z], bright]) => [x, z, bright, Math.min(1, Math.max(0, (on - z) / 12))]),
      );
      gl.bindVertexArray(whole.layout);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.enable(gl.BLEND);

      const pick = ({ program, at }: Program) => {
        gl.useProgram(program);
        gl.uniformMatrix4fv(at.view, false, matrix);
        gl.uniform3f(at.eye, eye.x, eye.up, eye.z);
        gl.uniform1f(at.unit, canvas.height / (2 * eye.open));
        gl.uniform1f(at.least, 1.15 * ratio);
        gl.uniform1f(at.on, on);
      };

      // Only the miles in front of you, nearest first, in groups that need fewer and fewer lights.
      const [fx, fz] = [-Math.sin(eye.turn), Math.cos(eye.turn)];
      const spread = eye.open * wide * (1 + Math.abs(eye.shift[0])) * 1.12;
      const groups: [upTo: number, start: number, count: number][] = [];
      let filled = 0;
      let from = 0;
      for (const upTo of [8, 16, 32, 1e3]) {
        const began = filled;
        for (let i = 0; i < all.length; i += 6) {
          const [dx, dz] = [all[i] + 0.5 - eye.x, all[i + 1] + 0.5 - eye.z];
          const ahead = dx * fx + dz * fz;
          const far = Math.hypot(dx, dz);
          if (far < from || far >= upTo || ahead < -1.5 || all[i + 1] > on) continue;
          if (Math.abs(dx * fz - dz * fx) > Math.max(0, ahead + eye.up) * spread + 1.6) continue;
          for (let k = 0; k < 6; k++) seen[filled * 6 + k] = all[i + k];
          filled++;
        }
        groups.push([from, began, filled - began]);
        from = upTo;
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, seenBuffer);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, seen, 0, filled * 6);

      gl.bindVertexArray(template.layout);
      gl.bindBuffer(gl.ARRAY_BUFFER, seenBuffer);
      start(0);
      pick(ground);
      gl.drawArraysInstanced(TRIANGLE_STRIP, 0, 4, filled);

      pick(way);
      gl.uniform2f(way.at.frame, canvas.width, canvas.height);
      paths.forEach(({ layout, count }, i) => {
        if (i) gl.uniform4f(way.at.look, 0.34, 0.26, 0.18, 0.035);
        else gl.uniform4f(way.at.look, 0.17, 0.31, 1, 0.09);
        gl.bindVertexArray(layout);
        gl.drawArrays(TRIANGLE_STRIP, 0, count);
      });

      pick(lamp);
      gl.uniform1f(lamp.at.count, template.count);
      gl.bindVertexArray(template.layout);
      gl.bindBuffer(gl.ARRAY_BUFFER, seenBuffer);
      for (const [near, began, count] of groups) {
        if (!count) continue;
        start(began);
        const most = Math.ceil(template.count * Math.min(1, Math.max(0.1, 8 / Math.max(near - 1, 0.1))));
        gl.drawArraysInstanced(POINTS, 0, most, count);
      }

      pick(spark);
      gl.uniform3f(spark.at.name, ...LIT);
      gl.uniform1f(spark.at.driven, -1);
      gl.uniform1f(spark.at.gone, 0);
      gl.uniform1f(spark.at.before, STREET);
      gl.bindVertexArray(still.layout);
      gl.drawArrays(POINTS, 0, still.count);
      for (const { lights, gone, before = STREET } of names) {
        gl.uniform1f(spark.at.gone, gone);
        gl.uniform1f(spark.at.before, before);
        gl.bindVertexArray(lights.layout);
        gl.drawArrays(POINTS, 0, lights.count);
      }
      gl.uniform1f(spark.at.driven, driven);
      gl.bindVertexArray(traffic.layout);
      gl.drawArrays(POINTS, 0, traffic.count);
    },

    remove() {
      canvas.removeEventListener("webglcontextlost", lost);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}

type Group = { layout: WebGLVertexArrayObject | null; count: number };
/** Lights on their way somewhere: how far along, and how big they are before they leave. */
type Name = { lights: Group; gone: number; before?: number };
export type Flight = NonNullable<Awaited<ReturnType<typeof createFlight>>>;
