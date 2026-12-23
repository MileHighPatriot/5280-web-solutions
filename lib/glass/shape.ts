/**
 * Turns a picture of some letters into a solid shape. Every point gets three numbers: how far it is
 * from the nearest edge, how far the surface swells there (the shape a drop of water takes inside
 * that outline), and a soft copy of the letters for their shadow. All of them in letter heights.
 */

export type ShapeJob = {
  /** How much of each pixel the letters cover, from 0 to 1. */
  mask: Float32Array;
  W: number;
  H: number;
  /** Pixels in the height of a capital letter. */
  k: number;
};

/** Exact squared distances in two passes (Felzenszwalb and Huttenlocher). */
function distances(grid: Float64Array, W: number, H: number) {
  const n = Math.max(W, H);
  const f = new Float64Array(n);
  const v = new Int32Array(n);
  const z = new Float64Array(n + 1);
  const line = (at: number, step: number, length: number) => {
    for (let i = 0; i < length; i++) f[i] = grid[at + i * step];
    v[0] = 0;
    z[0] = -1e20;
    z[1] = 1e20;
    for (let q = 1, k = 0; q < length; q++) {
      let s;
      do {
        const r = v[k];
        s = (f[q] - f[r] + q * q - r * r) / (q - r) / 2;
      } while (s <= z[k] && --k > -1);
      k++;
      v[k] = q;
      z[k] = s;
      z[k + 1] = 1e20;
    }
    for (let q = 0, k = 0; q < length; q++) {
      while (z[k + 1] < q) k++;
      const r = v[k];
      grid[at + q * step] = f[r] + (q - r) * (q - r);
    }
  };
  for (let x = 0; x < W; x++) line(x, W, H);
  for (let y = 0; y < H; y++) line(y * W, 1, W);
}

/** The swell, squared. Solved on a coarse grid first and then refined, so it's quick and has no creases. */
function swell(mask: Float32Array, W: number, H: number) {
  const levels: [Float32Array, number, number][] = [[mask, W, H]];
  for (;;) {
    const [m, w, h] = levels[levels.length - 1];
    if (w <= 48 || h <= 16) break;
    const w2 = w >> 1;
    const h2 = h >> 1;
    const half = new Float32Array(w2 * h2);
    for (let y = 0; y < h2; y++) {
      for (let x = 0; x < w2; x++) {
        const i = y * 2 * w + x * 2;
        half[y * w2 + x] = (m[i] + m[i + 1] + m[i + w] + m[i + w + 1]) / 4;
      }
    }
    levels.push([half, w2, h2]);
  }

  let u = new Float32Array(0);
  let pw = 0;
  let ph = 0;
  for (let l = levels.length - 1; l >= 0; l--) {
    const [m, w, h] = levels[l];
    const next = new Float32Array(w * h);
    if (pw) {
      for (let y = 0; y < h; y++) {
        const fy = Math.min(ph - 1.001, Math.max(0, (y - 0.5) / 2));
        const y0 = fy | 0;
        const ty = fy - y0;
        for (let x = 0; x < w; x++) {
          const fx = Math.min(pw - 1.001, Math.max(0, (x - 0.5) / 2));
          const x0 = fx | 0;
          const tx = fx - x0;
          const i = y0 * pw + x0;
          const above = u[i] * (1 - tx) + u[i + 1] * tx;
          const below = u[i + pw] * (1 - tx) + u[i + pw + 1] * tx;
          next[y * w + x] = 4 * (above * (1 - ty) + below * ty);
        }
      }
    }
    const turns = l === levels.length - 1 ? 80 : l === 0 ? 12 : 24;
    const over = l === 0 ? 1.45 : 1.7;
    for (let t = 0; t < turns; t++) {
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1 + ((y + t) & 1), i = y * w + x; x < w - 1; x += 2, i += 2) {
          const c = m[i];
          if (c < 0.02) {
            next[i] = 0;
            continue;
          }
          const goal = (next[i - 1] + next[i + 1] + next[i - w] + next[i + w] + 4) / (4 + (6 * (1 - c)) / c);
          next[i] += (goal - next[i]) * over;
          if (next[i] < 0) next[i] = 0;
        }
      }
    }
    u = next;
    pw = w;
    ph = h;
  }
  return u;
}

/** A soft copy of the letters, small, for the shadow under them. */
function blur(mask: Float32Array, W: number, H: number, k: number, f: number) {
  const w = Math.ceil(W / f);
  const h = Math.ceil(H / f);
  const reach = Math.max(1, Math.round((0.085 * k) / f));
  let soft = new Float32Array(w * h);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) soft[((y / f) | 0) * w + ((x / f) | 0)] += mask[y * W + x] / (f * f);
  }
  for (let pass = 0; pass < 6; pass++) {
    const across = pass % 2 === 0;
    const next = new Float32Array(w * h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let sum = 0;
        for (let j = -reach; j <= reach; j++) {
          const X = across ? x + j : x;
          const Y = across ? y : y + j;
          if (X >= 0 && Y >= 0 && X < w && Y < h) sum += soft[Y * w + X];
        }
        next[y * w + x] = sum / (reach * 2 + 1);
      }
    }
    soft = next;
  }
  return { soft, w, h };
}

export function solve({ mask, W, H, k }: ShapeJob) {
  const N = W * H;
  const outside = new Float64Array(N);
  const inside = new Float64Array(N);
  for (let i = 0; i < N; i++) {
    const c = mask[i];
    const d = 0.5 - c;
    outside[i] = c === 0 ? 1e12 : d > 0 ? d * d : 0;
    inside[i] = c === 1 ? 1e12 : d < 0 ? d * d : 0;
  }
  distances(outside, W, H);
  distances(inside, W, H);
  const high = swell(mask, W, H);
  const f = 6;
  const { soft, w, h } = blur(mask, W, H, k, f);

  const map = new Float32Array(N * 4);
  for (let y = 0; y < H; y++) {
    const fy = Math.min(h - 1.001, Math.max(0, y / f - 0.5));
    const y0 = fy | 0;
    const ty = fy - y0;
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      const fx = Math.min(w - 1.001, Math.max(0, x / f - 0.5));
      const x0 = fx | 0;
      const tx = fx - x0;
      const j = y0 * w + x0;
      const above = soft[j] * (1 - tx) + soft[j + 1] * tx;
      const below = soft[j + w] * (1 - tx) + soft[j + w + 1] * tx;
      map[i * 4] = (Math.sqrt(inside[i]) - Math.sqrt(outside[i])) / k;
      map[i * 4 + 1] = high[i] / (k * k);
      map[i * 4 + 2] = above * (1 - ty) + below * ty;
    }
  }
  return map;
}
