import { type Color, fit, prepare, shared } from "@/lib/gl";
import { mix } from "@/lib/motion";

/**
 * A backyard pavilion in 3D, for the table of samples on the services page: posts, beams, rafters and a
 * metal roof over a stone pad. It's drawn with the graphics chip, so it can be turned all the way around
 * and its roof can change color. Sizes are in feet. The light stays where it is while the pavilion turns.
 */

export const roofs: { name: string; color: Color }[] = [
  { name: "Charcoal", color: [0.034, 0.038, 0.047] },
  { name: "Green", color: [0.022, 0.1, 0.066] },
  { name: "Rust", color: [0.27, 0.058, 0.022] },
];

/** Set by the buttons beside it: which roof is on it, and how fast it was just asked to turn, in degrees a second. */
export const choice = { roof: 0, push: 0 };

type Spot = [x: number, y: number, z: number];
const WOOD = 0;
const STONE = 1;
const ROOF = 2;
const STEEL = 3;

/** Every corner as x, y, z, then which way its side faces, then what it's made of. */
const SIZE = 7;

/** Three corners at a time for a box, tipped by `tilt` around the line that runs across ("x") or away ("y"). */
function box(into: number[], [w, d, h]: Spot, [x, y, z]: Spot, what: number, tilt = 0, around: "x" | "y" = "x") {
  const [c, s] = [Math.cos(tilt), Math.sin(tilt)];
  const turned = ([a, b, e]: Spot): Spot =>
    around === "x" ? [a, b * c - e * s, b * s + e * c] : [a * c + e * s, b, e * c - a * s];
  for (const axis of [0, 1, 2]) {
    for (const side of [-1, 1]) {
      const face: Spot = [0, 0, 0];
      face[axis] = side;
      const normal = turned(face);
      const [i, j] = [(axis + 1) % 3, (axis + 2) % 3];
      const corners = [
        [-1, -1],
        [side, -side],
        [1, 1],
        [-1, -1],
        [1, 1],
        [-side, side],
      ].map(([p, q]) => {
        const corner: Spot = [0, 0, 0];
        corner[axis] = side;
        corner[i] = p;
        corner[j] = q;
        return turned([(corner[0] * w) / 2, (corner[1] * d) / 2, (corner[2] * h) / 2]);
      });
      for (const [a, b, e] of corners) into.push(a + x, b + y, e + z, ...normal, what);
    }
  }
}

function build() {
  const all: number[] = [];
  const add = (size: Spot, at: Spot, what: number, tilt?: number, around?: "x" | "y") =>
    box(all, size, at, what, tilt, around);
  const both = [-1, 1];

  add([15.4, 13, 0.55], [0, 0, 0.275], STONE);
  add([6, 1.7, 0.28], [0, -7.3, 0.14], STONE);

  const [px, py] = [5.3, 4.2];
  for (const sx of both) {
    for (const sy of both) {
      add([0.95, 0.95, 0.3], [sx * px, sy * py, 0.7], STEEL);
      add([0.62, 0.62, 7.6], [sx * px, sy * py, 4.6], WOOD);
      // The braces that keep it square, along the front and along the side.
      add([0.36, 0.4, 2.7], [sx * (px - 0.95), sy * py, 7.05], WOOD, -sx * (Math.PI / 4), "y");
      add([0.4, 0.36, 2.7], [sx * px, sy * (py - 0.95), 7.05], WOOD, sy * (Math.PI / 4), "x");
    }
  }
  for (const sy of both) add([12.9, 0.55, 0.85], [0, sy * py, 8.45], WOOD);
  for (const x of [-px, px]) {
    add([0.5, 9.6, 0.75], [x, 0, 8.4], WOOD);
    add([0.45, 0.45, 2.1], [x, 0, 9.8], WOOD);
  }
  add([0.42, 8.4, 0.6], [0, 0, 8.4], WOOD);
  add([13.6, 0.34, 0.75], [0, 0, 11.05], WOOD);

  // The roof: rafters, two sheets of metal, and the seams that stand up on them.
  const [reach, rise] = [5.75, 2.9];
  const slope = Math.atan2(rise, reach);
  const long = Math.hypot(reach, rise);
  for (const sy of both) {
    const tilt = -sy * slope;
    const on = (up: number): [number, number] => [
      (sy * reach) / 2 + sy * Math.sin(slope) * up,
      11.35 - rise / 2 + Math.cos(slope) * up,
    ];
    for (let i = 0; i < 6; i++) {
      const [y, z] = on(-0.3);
      add([0.3, long - 0.2, 0.55], [-6.2 + i * 2.48, y, z], WOOD, tilt);
    }
    {
      const [y, z] = on(0.08);
      add([14, long, 0.16], [0, y, z], ROOF, tilt);
    }
    for (let i = 0; i < 11; i++) {
      const [y, z] = on(0.22);
      add([0.09, long, 0.16], [-6.9 + i * 1.38, y, z], ROOF, tilt);
    }
    add([14.1, 0.8, 0.1], [0, sy * 0.33, 11.52 - 0.16], ROOF, tilt);
  }

  // A table and two benches, so it has a size.
  add([5.2, 1.9, 0.2], [0, 0.2, 3.05], WOOD);
  for (const x of [-1.9, 1.9]) add([0.3, 1.3, 2.4], [x, 0.2, 1.75], WOOD);
  for (const sy of both) {
    add([5.2, 0.75, 0.18], [0, 0.2 + sy * 1.85, 1.98], WOOD);
    for (const x of [-1.9, 1.9]) add([0.3, 0.55, 1.35], [x, 0.2 + sy * 1.85, 1.22], WOOD);
  }
  return new Float32Array(all);
}

const vertex = `#version 300 es
layout(location = 0) in vec3 spot;
layout(location = 1) in vec3 faces;
layout(location = 2) in float what;
uniform mat4 view;
out vec3 at, normal;
flat out int kind;
void main() {
  at = spot;
  normal = faces;
  kind = int(what + .5);
  gl_Position = view * vec4(spot, 1.);
}`;

const fragment = `#version 300 es
precision highp float;
in vec3 at, normal;
flat in int kind;
uniform vec3 sun, eye, roof;
out vec4 color;
${shared}
/* How much of the sun gets past the roof to a point under it, with a softer edge the further down it lands. */
float past(vec3 p) {
  if (p.z > 8.9) return 1.;
  vec2 q = p.xy + sun.xy / sun.z * (10. - p.z);
  float soft = .25 + (10. - p.z) * .05;
  vec2 in2 = smoothstep(-soft, soft, vec2(7., 5.7) - abs(q));
  return 1. - in2.x * in2.y;
}

float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }

void main() {
  vec3 n = normalize(normal);
  vec3 look = normalize(eye - at);
  vec3 base;
  float shine = 0.;
  if (kind == ${WOOD}) {
    /* Grain runs the long way, near enough. */
    float line = abs(n.z) > .5 ? at.y * 5. : (abs(n.x) > .5 ? at.y : at.x) * 5. + at.z * .6;
    base = mix(vec3(.4, .2, .095), vec3(.52, .28, .135), .5 + .5 * sin(line * 3. + sin(at.x * .7 + at.z) * 2.));
  } else if (kind == ${STONE}) {
    vec2 cell = at.xy / vec2(2.2, 1.6);
    cell.x += mod(floor(cell.y), 2.) * .5;
    vec2 edge = abs(fract(cell) - .5);
    float joint = abs(n.z) > .5 ? smoothstep(.455, .49, max(edge.x, edge.y * 1.0)) : 0.;
    base = mix(vec3(.36, .35, .33) * (.86 + .28 * hash(floor(cell))), vec3(.13, .125, .12), joint * .8);
  } else if (kind == ${ROOF}) {
    base = roof;
    shine = 1.;
  } else {
    base = vec3(.03, .033, .04);
    shine = .4;
  }
  float lit = max(0., dot(n, sun)) * past(at);
  /* Light from the sky above and off the ground below, less of it deep under the roof. */
  float under = kind == ${ROOF} ? 1. : 1. - .5 * smoothstep(9.6, 6., at.z) * smoothstep(8.4, 3., length(at.xy * vec2(.86, 1.)));
  vec3 sky = mix(vec3(.23, .19, .16), vec3(.34, .39, .52), .5 + .5 * n.z) * under;
  vec3 light = base * (sky + vec3(1.62, 1.46, 1.24) * lit);
  vec3 half2 = normalize(sun + look);
  light += shine * vec3(1., .95, .9) * (pow(max(0., dot(n, half2)), 42.) * .55 * past(at) + pow(1. - max(0., dot(n, look)), 4.) * .16);
  color = vec4(pow(light / (1. + light * .28), vec3(1. / 2.2)) + (grain(gl_FragCoord.xy) - .5) / 255., 1.);
}`;

/** How it's looked at: from this far off, and this much of it up and down. */
const AWAY = 46;
const OPEN = 0.216;
const MIDDLE = 5;

/** Which ways are right, up and toward the reader, seen from `high` degrees up with the pavilion turned `turn`, and what the chip needs. */
function camera(turn: number, high: number, wide: number) {
  const rad = Math.PI / 180;
  const [ct, st, ch, sh] = [Math.cos(turn * rad), Math.sin(turn * rad), Math.cos(high * rad), Math.sin(high * rad)];
  const right = [ct, st, 0];
  const up = [-sh * st, sh * ct, ch];
  const back = [ch * st, -ch * ct, sh];
  const eye = [back[0] * AWAY, back[1] * AWAY, MIDDLE + back[2] * AWAY];
  const row = (way: number[]) => [...way, -(way[0] * eye[0] + way[1] * eye[1] + way[2] * eye[2])];
  const [r, u, b] = [row(right), row(up), row(back)];
  const [near, far] = [AWAY - 18, AWAY + 18];
  const matrix = [0, 1, 2, 3].flatMap((i) => [
    r[i] / (OPEN * wide),
    u[i] / OPEN,
    (-b[i] * (far + near) - (i === 3 ? 2 * far * near : 0)) / (far - near),
    -b[i],
  ]);
  return { matrix, eye, right, up, back };
}

/** Starts it on a canvas. Resolves with a way to draw it, or null if this device can't. */
export async function pavilion(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
  if (!gl) return null;
  const ready = await prepare(gl, [[vertex, fragment]]);
  if (!ready) return null;
  const [{ program, at }] = ready;
  const corners = build();
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, corners, gl.STATIC_DRAW);
  [3, 3, 1].forEach((many, i) => {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, many, gl.FLOAT, false, SIZE * 4, [0, 3, 6][i] * 4);
  });
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  gl.clearColor(0, 0, 0, 0);
  const now = [...roofs[choice.roof].color] as Color;

  return {
    /** `width` and `height` are the canvas's size on the page. Returns whether the roof is still changing color. */
    draw(turn: number, high: number, width: number, height: number, dt = 1) {
      fit(canvas, width, height, Math.min(2, devicePixelRatio * 1.15));
      gl.viewport(0, 0, canvas.width, canvas.height);
      const { matrix, eye, right, up, back } = camera(turn, high, width / height);
      const to = roofs[choice.roof].color;
      const t = Math.min(1, dt * 7);
      now.forEach((value, i) => (now[i] = Math.abs(to[i] - value) < 0.0015 ? to[i] : mix(value, to[i], t)));
      gl.uniformMatrix4fv(at.view, false, matrix);
      gl.uniform3fv(at.eye, eye);
      gl.uniform3fv(at.roof, now);
      // Up and to the left of whoever's looking, whichever way it's turned.
      const sun = [0, 1, 2].map((i) => -0.62 * right[i] + 0.36 * up[i] + 0.5 * back[i] + (i === 2 ? 0.55 : 0));
      const long = Math.hypot(...sun);
      gl.uniform3fv(
        at.sun,
        sun.map((value) => value / long),
      );
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, corners.length / SIZE);
      return now.some((value, i) => value !== to[i]);
    },
    stop: () => gl.getExtension("WEBGL_lose_context")?.loseContext(),
  };
}
