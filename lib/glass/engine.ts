/**
 * Draws glass letters. One drawing context and one program serve every piece of glass on a page,
 * because preparing the program is the slow part. They live on the page's main canvas (the one marked
 * data-glass-main, or else the first piece's own), which shows its own glass directly. The other
 * pieces are drawn there too while it's out of view, and copied to where they belong.
 *
 * Browser only, and never needed to read the page: every piece of glass stands in front of the same
 * letters in plain blue, so load this after the page is up (see lib/glass/stand.ts and opening.ts).
 */
import { startChip } from "@/lib/chip";
import { fragment, vertex } from "./shader";
import { type ShapeJob, solve } from "./shape";

/** How tall a capital letter is, as a share of the font size, in the typeface the glass is made of. */
export const CAP = 0.729;
/** Half the depth of the glass, in capital-letter heights. */
export const THICK = 0.21;
/** Space between lines and between letters, in capital-letter heights. */
const GAP = 0.12;
const TIGHT = -0.01;
/** Room around the letters for their shadow and glow. */
const MARGIN = 0.42;

export type Size = [width: number, height: number];

/** A drawn word: its size in pixels, how many go into a capital height, and how far its ink reaches. */
type Shape = { W: number; H: number; k: number; size: Size; reach: Size };

/* ---- Letters ---- */

let pad: CanvasRenderingContext2D | null = null;
let family = "";

function ink() {
  pad ??= document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
  family ||= getComputedStyle(document.documentElement).getPropertyValue("--font-wide") || "sans-serif";
  return pad;
}

const face = (size: number) => `900 ${size}px ${family}`;

/** Waits for the typeface, so nothing is drawn in a stand-in. False if it can't be had. */
export async function fontReady(text: string) {
  ink();
  // The typeface alone: asking for the ones behind it as well fails wherever they aren't installed.
  const [own] = family.split(",");
  try {
    return (await document.fonts.load(`900 200px ${own}`, text)).length > 0;
  } catch {
    return false;
  }
}

/** How much room some lines of text need, in capital-letter heights. */
export function sizeOf(lines: string[]) {
  const pen = ink();
  pen.font = face(300);
  const wide = lines.map(
    (line) =>
      [...line].reduce((sum, letter) => sum + pen.measureText(letter).width + TIGHT * 300, -TIGHT * 300) / (300 * CAP),
  );
  return { wide, W: Math.max(...wide), H: lines.length + GAP * (lines.length - 1) };
}

/**
 * The way of breaking some words into up to three lines that makes the letters as large as they can be in
 * a box. When two ways are as good, the narrower one wins.
 */
export function linesFor(text: string, w: number, h: number) {
  const words = text.trim().split(/\s+/);
  const options = [[words.join(" ")]];
  for (let i = 1; i < words.length; i++) {
    options.push([words.slice(0, i).join(" "), words.slice(i).join(" ")]);
    for (let j = i + 1; j < words.length; j++) {
      options.push([words.slice(0, i).join(" "), words.slice(i, j).join(" "), words.slice(j).join(" ")]);
    }
  }
  return options
    .map((lines) => {
      const { W, H } = sizeOf(lines);
      return { lines, W, unit: Math.min(w / W, h / H) };
    })
    .reduce((best, option) =>
      option.unit > best.unit || (option.unit === best.unit && option.W < best.W) ? option : best,
    );
}

export type How = {
  /** The most pixels the shape can be across or down. */
  most?: number;
  /** The space to fill, in capital heights, so words of different widths can melt into each other. */
  room?: Size;
  /** How big the letters are in that space. They stand on its floor. */
  scale?: number;
  /** Lines start together at the left. */
  left?: boolean;
};

function drawLetters(lines: string[], { most = 1300, room, scale = 1, left = false }: How) {
  const { wide, W: w, H: h } = sizeOf(lines);
  const [w0, h0] = room ?? [w, h];
  const size: Size = [w0 + MARGIN * 2, h0 + MARGIN * 2];
  const k = Math.min(most / size[0], most / size[1]);
  const W = Math.round(size[0] * k);
  const H = Math.round(size[1] * k);
  const pen = ink();
  pen.canvas.width = W;
  pen.canvas.height = H;
  const tall = k * scale;
  pen.font = face(tall / CAP);
  pen.fillStyle = "#fff";
  lines.forEach((line, i) => {
    let x = (W - (left ? w : wide[i]) * tall) / 2;
    const y = (H + h0 * k) / 2 - (h - 1 - i * (1 + GAP)) * tall;
    for (const letter of line) {
      pen.fillText(letter, x, y);
      x += pen.measureText(letter).width + (TIGHT / CAP) * tall;
    }
  });
  const { data } = pen.getImageData(0, 0, W, H);
  const mask = new Float32Array(W * H);
  // A dollar sign and a comma go past the capitals, so look for where the ink ends.
  let [across, down] = [0, 0];
  for (let y = 0, i = 0; y < H; y++) {
    for (let x = 0; x < W; x++, i++) {
      if (!(mask[i] = data[i * 4 + 3] / 255)) continue;
      across = Math.max(across, Math.abs(x + 0.5 - W / 2));
      down = Math.max(down, Math.abs(y + 0.5 - H / 2));
    }
  }
  const shape: Shape = { W, H, k, size: [W / k, H / k], reach: [(across * 2) / k + 0.06, (down * 2) / k + 0.06] };
  return { mask, shape };
}

/* ---- The heavy part happens in a worker. If the browser won't allow one, it happens here. ---- */

let worker: Worker | null | undefined;
let workerReady = false;
let nextJob = 1;
const waiting = new Map<number, { job: ShapeJob; done: (map: Float32Array) => void }>();

function withoutWorker() {
  worker = null;
  for (const { job, done } of waiting.values()) done(solve(job));
  waiting.clear();
}

function solved(job: ShapeJob) {
  if (worker === undefined) {
    try {
      worker = new Worker(new URL("./shape.worker.ts", import.meta.url), { type: "module" });
      worker.onmessage = ({ data }: MessageEvent<{ ready?: true; id: number; map: Float32Array }>) => {
        if (data.ready) {
          workerReady = true;
          return;
        }
        waiting.get(data.id)?.done(data.map);
        waiting.delete(data.id);
      };
      worker.onerror = withoutWorker;
    } catch {
      worker = null;
    }
  }
  const helper = worker;
  if (!helper) return Promise.resolve(solve(job));
  return new Promise<Float32Array>((done) => {
    const id = nextJob++;
    waiting.set(id, { job, done });
    helper.postMessage({ ...job, id });
    setTimeout(() => waiting.has(id) && !workerReady && withoutWorker(), 4000);
  });
}

/** A finished shape: on its way to the graphics chip, or there already. */
type Cut = { shape: Shape; map: Float32Array | WebGLTexture };

/** Draws some words and works out their shape. */
async function cut(lines: string[], how: How) {
  const { mask, shape } = drawLetters(lines, how);
  return { shape, map: await solved({ mask, W: shape.W, H: shape.H, k: shape.k }) };
}

/* ---- The shared context ---- */

type Shop = {
  canvas: HTMLCanvasElement;
  gl: WebGL2RenderingContext;
  program: WebGLProgram;
  at: Record<string, WebGLUniformLocation | null>;
  /** Whether the program turned out all right, once it's ready. */
  built: Promise<boolean>;
  lost: boolean;
  /** For glass with nothing written behind it. */
  blank: WebGLTexture;
  /** Whichever piece was drawn last. */
  last: Glass | null;
  /** The piece that lives on this canvas itself. */
  front: Glass | null;
  pieces: Set<() => void>;
};

/** null where 3D isn't available. */
let shop: Shop | null | undefined;
let tooSlow = false;

function open(canvas: HTMLCanvasElement): Shop | null {
  const gl = startChip(canvas, {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
  });
  if (!gl) return null;

  const program = gl.createProgram();
  // Lets the browser prepare the program in the background, and say when it's done.
  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  for (const [type, text] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, text);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, "p");
  gl.linkProgram(program);

  const blank = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, blank);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 1, 1, 0, gl.RED, gl.UNSIGNED_BYTE, new Uint8Array(1));
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);

  const made: Shop = {
    canvas,
    gl,
    program,
    blank,
    at: {},
    lost: false,
    last: null,
    front: null,
    pieces: new Set(),
    built: new Promise((done) => {
      const look = () => {
        if (parallel && !gl.isContextLost() && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
          setTimeout(look, 25);
          return;
        }
        const fine = !!gl.getProgramParameter(program, gl.LINK_STATUS);
        const count = fine ? gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) : 0;
        for (let i = 0; i < count; i++) {
          const { name } = gl.getActiveUniform(program, i)!;
          made.at[name] = gl.getUniformLocation(program, name);
        }
        done(fine);
      };
      setTimeout(look);
    }),
  };

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  canvas.addEventListener("webglcontextlost", () => {
    made.lost = true;
    for (const gone of made.pieces) gone();
  });
  return made;
}

/** The context to draw a piece with, opened on the best canvas there is. */
function shopFor(canvas: HTMLCanvasElement) {
  const main = document.querySelector<HTMLCanvasElement>("canvas[data-glass-main]");
  const best = main ?? canvas;
  // Left over from a page the visitor has moved on from, with nothing using it any more.
  const stale = shop && shop.canvas !== best && !shop.pieces.size && (main || shop.lost || !shop.canvas.isConnected);
  if (shop === undefined || stale) {
    shop?.gl.getExtension("WEBGL_lose_context")?.loseContext();
    shop = open(best);
  }
  return shop && !shop.lost ? shop : null;
}

/* ---- A piece of glass ---- */

const nameOf = (lines: string[], how: How) => JSON.stringify([lines, how]);

type Options = {
  /** Half the depth of the letters, and how soon they round off, in capital heights. */
  thick?: number;
  bevel?: number;
  /** How much red, green and blue the glass keeps to itself. */
  tint?: [number, number, number];
  /** Called if 3D stops being available. */
  gone: () => void;
};

export class Glass {
  /** In the dark studio rather than on the page. 0 to 1. */
  dark = 0;
  /** Where the light has moved to. */
  light: Size = [0, 0];
  /** How far up out of the page it has come. 0 to 1. */
  rise = 1;
  /** Below this line on the sheet there are words, so the shadow is gone by then. */
  clear = 1e5;
  /** How much of their shadow and glow there is, and how much of that is gone by the edge of the canvas. */
  shade = 1;
  soft = 0;
  /** Where the letters are, and the sheet they stand over, in page pixels from the canvas's middle. */
  matrix = new DOMMatrix();
  sheet = new DOMMatrix();
  half: Size = [1e4, 1e4];
  /**
   * For the letters that show how they're made (lib/glass/making.ts): how much is glass yet, how much has
   * its color, and how much of what's written on the wall behind them shows.
   */
  making: { glass: number; color: number; page: number } | null = null;
  /** How far away the viewer is. */
  eye = 1800;
  readonly thick: number;

  /** Two shapes for words as they come up, and the ones kept ready for when they're needed. */
  private readonly spare: [WebGLTexture, WebGLTexture];
  private readonly kept = new Map<string, { shape: Shape; map: WebGLTexture }>();
  /** The shape it's melting from, and the one it's becoming. */
  private from: WebGLTexture;
  private to: WebGLTexture;
  private readonly flat: CanvasRenderingContext2D | null;
  /** What's written on the wall, and how large the wall is in page pixels. */
  private page: WebGLTexture | null = null;
  private span: Size = [1, 1];
  private shape: Shape | null = null;
  /** How far the word it's melting from reached. */
  private before: Size = [0, 0];
  /** What to melt into once it's done with this one. */
  private next: Cut | null = null;
  private time = 0;
  private change = 1;
  private latest = 0;
  private w = 0;
  private h = 0;
  private ratio = 1;
  private removed = false;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly shop: Shop,
    private readonly options: Required<Options>,
  ) {
    this.thick = options.thick;
    this.spare = [shop.gl.createTexture(), shop.gl.createTexture()];
    [this.from, this.to] = this.spare;
    this.flat = canvas === shop.canvas ? null : canvas.getContext("2d");
    if (!this.flat) shop.front = this;
    shop.pieces.add(options.gone);
  }

  get ready() {
    return !!this.shape && !this.shop.lost && !this.removed;
  }

  get changing() {
    return this.change < 1 || !!this.next;
  }

  /**
   * Spells something. With `flow`, the old word melts into the new one if both fill the same space.
   * Resolves to false if something else was asked for in the meantime, or it couldn't be done.
   */
  async say(lines: string[], { flow = false, ...how }: How & { flow?: boolean } = {}) {
    const mine = ++this.latest;
    const made = this.kept.get(nameOf(lines, how)) ?? (await cut(lines, how));
    if (!(await this.shop.built) || this.shop.lost || this.removed || mine !== this.latest) return false;
    this.become(made, flow && !!this.shape);
    return true;
  }

  private become(made: Cut, melts: boolean) {
    const { change, shape } = this;
    // More than halfway to another word: finish that first, or it would jump.
    if (melts && change >= 0.5 && change < 1) {
      this.next = made;
      return;
    }
    this.next = null;
    if (!melts || change === 1) {
      this.from = this.to;
      this.before = shape?.reach ?? [0, 0];
      this.change = melts ? 0 : 1;
    }
    if (made.map instanceof Float32Array) {
      this.to = this.spare.find((map) => map !== this.from)!;
      this.put(this.to, made.shape, made.map);
    } else {
      this.to = made.map;
    }
    this.shape = made.shape;
  }

  /** Works out some words ahead of time, so changing to them later is instant. Lets go of any others it kept. */
  async keep(words: { lines: string[]; how: How }[]) {
    const names = words.map(({ lines, how }) => nameOf(lines, how));
    for (const [name, { map }] of this.kept) {
      if (names.includes(name) || map === this.from || map === this.to) continue;
      this.shop.gl.deleteTexture(map);
      this.kept.delete(name);
    }
    for (const [i, { lines, how }] of words.entries()) {
      if (this.kept.has(names[i])) continue;
      const { shape, map } = await cut(lines, how);
      if (this.shop.lost || this.removed) return;
      const texture = this.shop.gl.createTexture();
      this.put(texture, shape, map);
      this.kept.set(names[i], { shape, map: texture });
    }
  }

  /** Puts some writing on the wall: white on black, as large as it should be in page pixels. */
  write(writing: HTMLCanvasElement, span: Size) {
    const { gl } = this.shop;
    if (this.shop.lost || this.removed) return;
    this.page ??= gl.createTexture();
    this.span = span;
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, this.page);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, writing);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  /** The size to draw at, in page pixels, and how many real pixels go into each. */
  resize(w: number, h: number, ratio: number) {
    this.w = w;
    this.h = h;
    this.ratio = ratio;
  }

  draw(dt = 0) {
    const { w, h, ratio, shop, options, flat } = this;
    if (!this.ready || !w || !h) return;
    const { gl, at, canvas: big } = shop;
    const wide = Math.round(w * ratio);
    const tall = Math.round(h * ratio);
    if (flat ? big.width < wide || big.height < tall : big.width !== wide || big.height !== tall) {
      big.width = flat ? Math.max(big.width, wide) : wide;
      big.height = flat ? Math.max(big.height, tall) : tall;
    }
    if (shop.last !== this) {
      shop.last = this;
      big.style.visibility = flat ? "hidden" : "visible";
    }
    this.time += dt;
    if (this.change < 1) this.change = Math.min(1, this.change + dt * 1.5);
    else if (this.next) this.become(this.next, true);

    const shape = this.shape!;
    const m = this.matrix;
    const unit = Math.hypot(m.m11, m.m12, m.m13);
    const back = m.inverse();
    const seat = back.multiply(this.sheet);
    const long = Math.hypot(seat.m31, seat.m32, seat.m33);
    const [nx, ny, nz] = [seat.m31 / long, seat.m32 / long, seat.m33 / long];
    const melt = this.change * this.change * (3 - 2 * this.change);

    gl.viewport(0, 0, wide, tall);
    gl.useProgram(shop.program);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.from);
    gl.uniform1i(at.a, 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.to);
    gl.uniform1i(at.b, 1);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, this.page ?? shop.blank);
    gl.uniform1i(at.page, 2);
    const { glass, color, page } = this.making ?? { glass: 1, color: 1, page: 0 };
    gl.uniform4f(at.making, glass, color, page, this.making ? 1 : 0);
    gl.uniformMatrix4fv(at.wall, false, seat.inverse().toFloat32Array());
    gl.uniform2f(at.span, ...this.span);
    gl.uniformMatrix4fv(at.pane, false, this.sheet.inverse().toFloat32Array());
    gl.uniformMatrix4fv(at.seat, false, seat.toFloat32Array());
    gl.uniform2f(at.half_, ...this.half);
    gl.uniform4f(at.floor_, nx, ny, nz, -(nx * seat.m41 + ny * seat.m42 + nz * seat.m43));
    gl.uniformMatrix4fv(at.back, false, back.toFloat32Array());
    gl.uniformMatrix3fv(
      at.turn,
      false,
      [m.m11, m.m12, m.m13, m.m21, m.m22, m.m23, m.m31, m.m32, m.m33].map((v) => v / unit),
    );
    gl.uniform2f(at.view, w, h);
    gl.uniform1f(at.eye, this.eye);
    gl.uniform1f(at.change, melt);
    gl.uniform2f(at.size, ...shape.size);
    const [across, down] = this.change < 1 ? this.before : [0, 0];
    gl.uniform2f(at.reach, Math.max(across, shape.reach[0]), Math.max(down, shape.reach[1]));
    gl.uniform1f(at.texel, 1 / shape.k);
    gl.uniform1f(at.px, 1 / (unit * ratio));
    gl.uniform1f(at.thick, options.thick);
    gl.uniform1f(at.bevel, options.bevel);
    gl.uniform3f(at.tint, ...options.tint);
    gl.uniform1f(at.rise, Math.max(0.02, this.rise));
    gl.uniform1f(at.shadow, this.shade);
    gl.uniform1f(at.soft, this.soft);
    gl.uniform1f(at.clear_, this.clear);
    gl.uniform1f(at.time, this.time);
    gl.uniform1f(at.dark, this.dark);
    gl.uniform2f(at.light, ...this.light);
    gl.uniform4i(at.most, 44, 20, 6, 5);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    if (!flat) return;
    const { canvas } = this;
    if (canvas.width !== wide || canvas.height !== tall) {
      canvas.width = wide;
      canvas.height = tall;
    }
    flat.globalCompositeOperation = "copy";
    flat.drawImage(big, 0, big.height - tall, wide, tall, 0, 0, wide, tall);
    // On a tall window both can be in view, so put back what this canvas was showing.
    const { top, bottom } = big.getBoundingClientRect();
    if (shop.front !== this && bottom > 0 && top < innerHeight) shop.front?.draw();
  }

  /** This device is too slow for it. The plain letters come back, here and on every other page. */
  giveUp() {
    tooSlow = true;
    this.shop.lost = true;
    for (const gone of this.shop.pieces) gone();
    this.shop.gl.getExtension("WEBGL_lose_context")?.loseContext();
  }

  /** Lets go of everything. The page this was on is gone. */
  remove() {
    if (this.removed) return;
    this.removed = true;
    const { gl, pieces, canvas } = this.shop;
    pieces.delete(this.options.gone);
    if (this.shop.front === this) this.shop.front = null;
    for (const map of [this.page, ...this.spare, ...[...this.kept.values()].map((word) => word.map)])
      gl.deleteTexture(map);
    if (!pieces.size) canvas.width = canvas.height = 1;
  }

  private put(texture: WebGLTexture, { W, H }: Shape, map: Float32Array) {
    const { gl } = this.shop;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, W, H, 0, gl.RGBA, gl.FLOAT, map);
    for (const [key, value] of [
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    ]) {
      gl.texParameteri(gl.TEXTURE_2D, key, value);
    }
  }
}

/** Glass letters on one canvas, or null where 3D isn't available, or this device can't keep up with it. */
export function createGlass(canvas: HTMLCanvasElement, options: Options) {
  const shop = tooSlow ? null : shopFor(canvas);
  return shop && new Glass(canvas, shop, { thick: THICK, bevel: 0.2, tint: [3.9, 2.5, 0.08], ...options });
}
