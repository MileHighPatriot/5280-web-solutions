/** One light in a word: across and up from the middle of it. */
export type Dot = [across: number, up: number];

/** Pixels in the height of the letters while they're worked out, and the space between two lights. */
const SIZE = 150;
const GAP = 9;

const canvas = () => document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;

/** Every way to put some words on at most this many lines. */
function ways(words: string[], lines: number): string[][] {
  if (lines === 1 || words.length < 2) return [[words.join(" ")]];
  const rest = words
    .slice(1)
    .flatMap((_, i) => ways(words.slice(i + 1), lines - 1).map((after) => [words.slice(0, i + 1).join(" "), ...after]));
  return [[words.join(" ")], ...rest];
}

/**
 * Spells something in lights, as a drone show does: evenly along the inside of each letter's edge, and
 * then along the next line in. It's as big as fits in `wide` by `tall`, and comes back in the same units,
 * with how far apart the lights are.
 */
export function spell(
  text: string,
  wide: number,
  tall: number,
  align: "left" | "center" = "center",
): { dots: Dot[]; gap: number } {
  const pen = canvas();
  const family = getComputedStyle(document.documentElement).getPropertyValue("--font-text") || "sans-serif";
  const font = `650 ${SIZE}px ${family}`;
  pen.font = font;
  const across = (line: string) => pen.measureText(line).width;
  const lead = SIZE * 0.98;

  // The lines that let the letters be biggest.
  let lines = [text];
  let scale = 0;
  for (const way of ways(text.split(" "), 3)) {
    const fits = Math.min(wide / Math.max(...way.map(across)), tall / (way.length * lead));
    if (fits > scale) [lines, scale] = [way, fits];
  }

  const [W, H] = [Math.ceil(Math.max(...lines.map(across))) + 8, Math.ceil(lines.length * lead + SIZE * 0.35)];
  Object.assign(pen.canvas, { width: W, height: H });
  pen.font = font;
  pen.textAlign = align;
  pen.fillStyle = "#fff";
  lines.forEach((line, i) => pen.fillText(line, align === "left" ? 4 : W / 2, SIZE * 0.86 + i * lead));
  const { data } = pen.getImageData(0, 0, W, H);

  // How far each pixel is from the outside, near enough: one pass each way.
  const deep = new Float32Array(W * H);
  const step = (i: number, ...near: [number, number][]) => {
    for (const [from, far] of near) deep[i] = Math.min(deep[i], deep[i + from] + far);
  };
  const [side, corner] = [1, Math.SQRT2];
  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      const i = y * W + x;
      if (data[i * 4 + 3] < 128) continue;
      deep[i] = 1e6;
      step(i, [-1, side], [-W, side], [-W - 1, corner], [1 - W, corner]);
    }
  }
  for (let y = H - 2; y > 0; y--) {
    for (let x = W - 2; x > 0; x--) step(y * W + x, [1, side], [W, side], [W + 1, corner], [W - 1, corner]);
  }

  // Walk each line, and put a light wherever there's room for one.
  const cells = Math.ceil(W / GAP) + 2;
  const taken = new Map<number, Dot[]>();
  const dots: Dot[] = [];
  const room = (x: number, y: number) => {
    const at = Math.floor(y / GAP) * cells + Math.floor(x / GAP);
    for (const row of [-cells, 0, cells]) {
      for (const column of [-1, 0, 1]) {
        for (const [a, b] of taken.get(at + row + column) ?? []) {
          if ((a - x) ** 2 + (b - y) ** 2 < (GAP * 0.93) ** 2) return false;
        }
      }
    }
    if (!taken.has(at)) taken.set(at, []);
    taken.get(at)!.push([x, y]);
    return true;
  };
  for (const inset of [0.42, 1.36, 2.3].map((k) => k * GAP)) {
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        if (Math.abs(deep[y * W + x] - inset) < 0.75 && room(x, y)) dots.push([x, y]);
      }
    }
  }
  const middle = SIZE * 0.5 + (lines.length - 1) * lead * 0.5;
  const from = align === "left" ? wide / scale / 2 + 4 : W / 2;
  return { dots: dots.map(([x, y]) => [(x - from) * scale, (middle - y) * scale]), gap: GAP * scale };
}
