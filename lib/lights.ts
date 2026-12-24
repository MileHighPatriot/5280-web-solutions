/** One light seen from above: where it is in miles (east, south), how bright (0–1), and how warm (0–1). */
export type Light = (x: number, y: number, bright: number, warm: number) => void;

/** The same "random" numbers every time, so a town looks the same on every visit. */
export function dice(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** How busy each half-mile block of the town is, from one corner to the next. */
function blocks(roll: () => number) {
  const known = new Map<string, number>();
  const corner = (x: number, y: number) => {
    const key = `${x},${y}`;
    if (!known.has(key)) known.set(key, roll());
    return known.get(key)!;
  };
  return (x: number, y: number) => {
    const [i, j] = [Math.floor(x), Math.floor(y)];
    const [u, v] = [x - i, y - j].map((t) => t * t * (3 - 2 * t));
    const top = corner(i, j) * (1 - u) + corner(i + 1, j) * u;
    const low = corner(i, j + 1) * (1 - u) + corner(i + 1, j + 1) * u;
    return top * (1 - v) + low * v;
  };
}

/**
 * The lights of a made-up town laid out the way towns along the Front Range are: a big road every
 * mile, a smaller one between, and side streets eight to the mile. `far` is how far out it reaches,
 * in miles, and `thin` leaves lights out (2 keeps about half).
 */
export function townLights(light: Light, { far, seed, thin = 1 }: { far: number; seed: number; thin?: number }) {
  const roll = dice(seed);
  const busy = blocks(roll);
  const street = (at: number, gap: number, bright: number, chance: number, warm: number) => {
    for (const across of [true, false]) {
      for (let along = -far; along < far; along += gap * thin) {
        const spot = along + (roll() - 0.5) * gap * 0.5;
        const drift = at + (roll() - 0.5) * 0.012;
        const [x, y] = across ? [spot, drift] : [drift, spot];
        const out = Math.hypot(x, y) / far;
        if (out > 1) continue;
        const here = busy(x * 1.3 + 40, y * 1.3 + 40) * (1.15 - out * out * out);
        if (roll() > chance * here * 1.75) continue;
        light(x, y, bright * (0.55 + roll() * 0.45) * (1.1 - out * 0.5), warm * (0.7 + roll() * 0.3));
      }
    }
  };
  for (let i = -Math.ceil(far * 8); i <= far * 8; i++) {
    const at = i / 8;
    if (i % 8 === 0) street(at, 0.034, 1, 1.5, 0.75);
    else if (i % 4 === 0) street(at, 0.055, 0.7, 1, 0.85);
    else street(at, 0.085, 0.34, 0.75, 1);
  }
}

/** A soft round light to stamp down, warm or white. */
function glow(color: string) {
  const stamp = document.createElement("canvas");
  stamp.width = stamp.height = 32;
  const pen = stamp.getContext("2d")!;
  const fade = pen.createRadialGradient(16, 16, 0, 16, 16, 16);
  fade.addColorStop(0, `rgb(${color})`);
  fade.addColorStop(0.18, `rgb(${color} / 0.75)`);
  fade.addColorStop(0.45, `rgb(${color} / 0.16)`);
  fade.addColorStop(1, `rgb(${color} / 0)`);
  pen.fillStyle = fade;
  pen.fillRect(0, 0, 32, 32);
  return stamp;
}

/** Draws a town at night, `across` miles from edge to edge, with a highway through it. */
export function drawTown(canvas: HTMLCanvasElement, across: number, seed: number) {
  const pen = canvas.getContext("2d");
  if (!pen) return;
  const size = canvas.width;
  const mile = size / across;
  const warm = glow("255 196 132");
  const white = glow("236 240 255");
  pen.clearRect(0, 0, size, size);
  pen.globalCompositeOperation = "lighter";

  // Faint streets under the lights, so they read as a grid.
  pen.strokeStyle = "rgb(150 162 200 / 0.13)";
  for (let i = 0; i <= across * 4; i++) {
    const at = (i / 4) * mile;
    pen.lineWidth = i % 4 === 2 ? size / 420 : size / 1100;
    pen.beginPath();
    pen.moveTo(at, 0);
    pen.lineTo(at, size);
    pen.moveTo(0, at);
    pen.lineTo(size, at);
    pen.stroke();
  }

  townLights(
    (x, y, bright, warmth) => {
      const wide = size * (0.0035 + bright * 0.0085);
      pen.globalAlpha = Math.min(1, bright * 1.15);
      pen.drawImage(warmth > 0.72 ? warm : white, size / 2 + (x + 0) * mile - wide / 2, size / 2 + y * mile - wide / 2, wide, wide);
    },
    { far: across * 0.56, seed },
  );

  // The highway.
  pen.globalAlpha = 1;
  const road = new Path2D(
    `M${size * 0.4} ${-size * 0.02}C${size * 0.38} ${size * 0.26} ${size * 0.6} ${size * 0.36} ${size * 0.57} ${size * 0.6}S${size * 0.43} ${size * 0.84} ${size * 0.45} ${size * 1.02}`,
  );
  for (const [wide, color] of [
    [0.03, "rgb(43 80 255 / 0.18)"],
    [0.014, "rgb(60 95 255 / 0.55)"],
    [0.004, "rgb(200 212 255 / 0.9)"],
  ] as const) {
    pen.lineWidth = size * wide;
    pen.strokeStyle = color;
    pen.stroke(road);
  }
}
