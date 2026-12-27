import type { Color, View } from "@/lib/gl";
import imageLoader from "@/lib/image-loader";
import { createPace } from "@/lib/glass/pace";
import {
  addMover,
  clamp,
  ease,
  followPointer,
  hasMouse,
  isCalm,
  isSmall,
  isStacked,
  mix,
  pointer,
  smooth,
  wake,
} from "@/lib/motion";
import { along, readingLine } from "@/lib/stage";
import { createSkyline, type Tower } from "./draw";

/**
 * The street of websites on the work page (components/work/Skyline.tsx). One number runs it: `at`,
 * from 0 at the page's heading, through 1 for the first project, to one past the last, which is the
 * visitor's plot. It follows whichever words are being read. The eye flies to that site's tower, the
 * tower comes down to meet it, and its page goes by as you read on. Until there are enough sites to
 * fill the street, blank pages stand dark on the plots that are left. With no sites at all, the
 * visitor's is the only one that's lit.
 */

/** A picture of a whole page, and its size. */
export type Page = { src: string; width: number; height: number };
export type Site = { slug: string; room: string; computer: Page; phone: Page };

const DEG = Math.PI / 180;
/** How wide a phone's page is next to a computer's. */
const SLIM = 24.375 / 80;
/** How much of a page shows when you get to it. */
const START = 1.02;
/** Seconds for the street to come up when the page opens. */
const OPENING = 2.2;
/** How tall the visitor's own stands among the blank ones, before you get to it. */
const OWN = 2.35;
/** How bright the others are while you're reading about one. */
const DIM = 0.1;

const NIGHT: Color = [0.15, 0.19, 0.34];
const OURS: Color = [0.1, 0.17, 0.52];

const color = (hex: string): Color => {
  const n = parseInt(hex.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255].map((part) => part / 255) as Color;
};

/** The street runs back into the room and to the left, and nothing on it lines up exactly. */
const plot = (i: number) => ({
  x: -0.98 * i,
  z: -1.35 * i + (i % 2 ? -0.22 : 0.22),
  turn: (-9 + ((i % 3) - 1) * 5) * DEG,
});

/** The plots, and how tall a blank page stands on each. */
const PLOTS = [3.1, 2.5, 3.2, 3.7, 2.8, 3.3, 2.4, 3.6, 3, 3.4];

/** A page with nothing on it yet: just where the menu, the headline, the picture and the rest would go. */
function outline(i: number, tall: number) {
  const canvas = document.createElement("canvas");
  const [w, h] = [384, Math.round(384 * tall)];
  Object.assign(canvas, { width: w, height: h });
  const pen = canvas.getContext("2d")!;
  const glass = pen.createLinearGradient(0, 0, 0, h);
  glass.addColorStop(0, "#28305a");
  glass.addColorStop(0.5, "#1b2140");
  glass.addColorStop(1, "#14182b");
  pen.fillStyle = glass;
  pen.fillRect(0, 0, w, h);
  pen.fillStyle = "rgb(150 172 255 / 0.17)";
  const bar = (x: number, y: number, wide: number, high: number, round = 5) => {
    pen.beginPath();
    pen.roundRect(x, y, wide, high, round);
    pen.fill();
  };
  bar(24, 22, 74, 13);
  for (const x of [238, 278, 318]) bar(x, 24, 28, 9);
  // Four ways to start a page.
  const [words, art]: [[number, number, number], [number, number, number, number]] = (
    [
      [
        [24, 78, 176],
        [222, 74, 138, 170],
      ],
      [
        [24, 270, 300],
        [24, 66, 336, 176],
      ],
      [
        [186, 84, 174],
        [24, 74, 138, 176],
      ],
      [
        [24, 76, 260],
        [24, 214, 336, 150],
      ],
    ] as [[number, number, number], [number, number, number, number]][]
  )[i % 4];
  const [x, y, wide] = words;
  bar(x, y, wide, 25);
  bar(x, y + 37, wide * 0.72, 25);
  bar(x, y + 82, 78, 24, 12);
  bar(...art, 9);
  // Then rows of whatever comes next, down to the bottom.
  for (let [row, top] = [i, Math.max(y + 142, art[1] + art[3] + 48)]; top < h - 90; row++) {
    if (row % 3 === 0) {
      for (const left of [24, 142, 260]) bar(left, top, 100, 92, 8);
      top += 138;
    } else if (row % 3 === 1) {
      bar(24, top, 190, 18);
      for (const [k, long] of [336, 306, 324, 210].entries()) bar(24, top + 36 + k * 18, long, 7);
      top += 142;
    } else {
      bar(24, top, 160, 118, 8);
      bar(206, top + 8, 130, 16);
      for (const [k, long] of [154, 140, 92].entries()) bar(206, top + 40 + k * 18, long, 7);
      top += 166;
    }
  }
  return canvas;
}

/** The visitor's own: solid blue, with their name on it, or the number it would be, or just "Yours". */
function blank(label: string) {
  const canvas = document.createElement("canvas");
  Object.assign(canvas, { width: 640, height: 2240 });
  const pen = canvas.getContext("2d")!;
  const fill = pen.createLinearGradient(0, 0, 640, 2240);
  for (const [at, tone] of ["#4a6bff", "#2b50ff", "#1a3ce0"].entries()) fill.addColorStop(at / 2, tone);
  pen.fillStyle = fill;
  pen.fillRect(0, 0, 640, 2240);
  const family = getComputedStyle(document.documentElement).getPropertyValue("--font-wide") || "sans-serif";
  const words = label.split(/\s+/);
  const wide = (size: number) => {
    pen.font = `900 ${size}px ${family}`;
    return Math.max(...words.map((word) => pen.measureText(word).width));
  };
  const size = Math.min(330, (330 * 536) / wide(330), 520 / words.length);
  wide(size);
  pen.fillStyle = "#fff";
  pen.textBaseline = "top";
  words.forEach((word, i) => pen.fillText(word, 50, 70 + i * size * 0.98));
  return canvas;
}

export async function runSkyline(root: HTMLElement, sites: Site[], gone: () => void) {
  const stage = root.querySelector<HTMLElement>(".sky-stage")!;
  const canvas = stage.querySelector("canvas")!;
  const blocks = [...root.querySelectorAll<HTMLElement>("[data-stop]")];
  const calm = isCalm();
  const last = sites.length + 1;
  const bare = !sites.length;
  // The nearest plot is half out of the picture, so nothing goes on it until the street is full.
  const front = sites.length < PLOTS.length - 1 ? 1 : 0;
  const free = front + sites.length;
  const ours = bare ? free + 1 : free;

  const sky = await createSkyline(canvas, gone);
  if (!sky || !root.isConnected) {
    sky?.remove();
    if (root.isConnected) gone();
    return null;
  }
  const pace = createPace(sky, canvas);

  /* ---- The towers ---- */
  const tower = (page: Page, wide: number, i: number): Tower => ({
    ...plot(i),
    wide,
    deep: wide * 0.17,
    tall: (wide * page.height) / page.width,
    up: 0,
    lit: 1,
    page: null,
    close: null,
    clear: 0,
  });
  const wides = [
    ...sites.map((site, i) => tower(site.computer, 1, front + i)),
    tower({ src: "", width: 640, height: 2240 }, 1, ours),
  ];
  const blanks = PLOTS.flatMap((tall, i) =>
    i < free || i === ours
      ? []
      : [{ ...tower({ src: "", width: 1, height: tall }, 1, i), page: sky.hold(outline(i, tall)) }],
  );
  const slims = sites.map((site, i) => {
    const slim = tower(site.phone, SLIM, front + i);
    const [c, s] = [Math.cos(slim.turn), Math.sin(slim.turn)];
    // In front of the wide one, off its right-hand corner as you see it from the left.
    const [right, out] = [0.51, 0.36];
    return {
      ...slim,
      x: slim.x + right * c + out * s,
      z: slim.z - right * s + out * c,
      turn: slim.turn - 6 * DEG,
      deep: 0.045,
    };
  });
  const rooms = [NIGHT, ...sites.map((site) => color(site.room)), OURS];

  /** Pictures are fetched once each, small ones for everything and sharp ones for what's close. */
  let over = false;
  const asked = new Map<Tower, Partial<Record<"page" | "close", Promise<void>>>>();
  function get(it: Tower, slot: "page" | "close", page: Page, width: number) {
    const slots = asked.get(it) ?? {};
    asked.set(it, slots);
    return (slots[slot] ??= (async () => {
      try {
        const image = await createImageBitmap(await (await fetch(imageLoader({ src: page.src, width }))).blob());
        if (over) return;
        it[slot] = sky!.hold(image);
        image.close();
        wake();
      } catch {
        // Offline, or a picture this browser can't open. The tower stays dark, and the words are all there.
      }
    })());
  }

  function letGo(it: Tower, slot: "page" | "close") {
    if (!it[slot]) return;
    sky!.drop(it[slot]);
    it[slot] = null;
    delete asked.get(it)![slot];
  }

  function fetchNear() {
    const sharp = isSmall() ? 640 : stage.clientHeight * 0.67 * Math.min(devicePixelRatio, 2);
    const slender = isSmall() || sky!.longest < 5900 ? 256 : 440;
    sites.forEach(({ computer, phone }, i) => {
      const away = Math.abs(at - 1 - i);
      if (away < 1.3 && (at > 0.12 || eager)) {
        get(wides[i], "close", computer, sharp);
        get(slims[i], "page", phone, slender);
      } else if (away > 2.6) {
        letGo(wides[i], "close");
        letGo(slims[i], "page");
      }
    });
  }

  /* ---- Where the eye goes ---- */
  let at = -1;
  let born: number | null = null;
  let eager = false;
  /** 0 to look at the computer's page, 1 to look at the phone's. */
  let held = 0;
  let wanted = 0;
  /** Which tower is being pointed at from the list of names, and how much each one answers to that. */
  let picked = -1;
  const answers = wides.map(() => 0);
  const lean = { x: 0, y: 0 };

  function reading() {
    const { beside, line } = readingLine(stage);
    return along(
      blocks.map((block, i) => {
        const { top, height } = block.getBoundingClientRect();
        if (!i) return root.getBoundingClientRect().top;
        if (beside || !isStacked()) return top + height / 2 - (isStacked() ? line : innerHeight / 2);
        // However tall the screen, you've only just arrived when a link lands you on one.
        return top + Math.max(Math.min(height / 2, 190), line - lands) - line;
      }),
    );
  }

  /** Where the eye starts from. */
  const first = { x: -1.66, y: 0.42, z: 3.05, turn: 9 * DEG, open: 0.5 };
  /** The far end of the street from there: how far to the left for each step ahead. */
  const end = Math.min(
    ...[...wides.slice(0, -1), ...blanks].map((it) => {
      const half = it.wide / 2;
      const [x, z] = [it.x - half * Math.cos(it.turn) - first.x, it.z + half * Math.sin(it.turn) - first.z];
      const [c, s] = [Math.cos(first.turn), Math.sin(first.turn)];
      return (c * x - s * z) / -(s * x + c * z);
    }),
  );
  /** Where the words on the first screen end, in pixels from the left. */
  let words = 0;
  /** Where a link puts the top of a project's words, in pixels down the screen. */
  let lands = 0;
  function measure() {
    lands =
      parseFloat(getComputedStyle(blocks[1]).scrollMarginTop) +
      parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
    const top = root.getBoundingClientRect().top;
    const range = document.createRange();
    words = 0;
    for (const it of root.querySelectorAll(".sky-top :is(p, a), .sky-names a")) {
      range.selectNodeContents(it);
      const box = range.getBoundingClientRect();
      if (box.top - top < stage.clientHeight) words = Math.max(words, box.right);
    }
  }
  /** How far right to put the street, so it starts clear of those words however narrow or tall the window is. */
  const aside = (w: number, h: number) => Math.max(0.17, ((words + 24) / w) * 2 - 1 - (end * h) / (first.open * w));

  function pose(k: number, w: number, h: number): View {
    const small = isStacked();
    if (!k) {
      return small
        ? { x: -1.42, y: 0.4, z: 2.5, turn: 7 * DEG, open: 0.63, shift: [0.16, -0.46] }
        : { ...first, shift: [aside(w, h), -0.34] };
    }
    const it = wides[k - 1];
    const slim = slims[k - 1] ?? it;
    const phone = k === last ? 0 : held;
    const [c, s] = [Math.cos(it.turn), Math.sin(it.turn)];
    const open = 0.39;
    // How big a page width is on screen, and so how far back to stand.
    const near = small ? Math.min(w * 0.58, h * 0.6) : Math.min(w * 0.42, h * 0.68);
    const close = small ? Math.min(w * 1.7, h * 1.55) : Math.min(w * 0.7, h * 1.05);
    const back = h / (2 * open * mix(near, close, phone));
    const middle = small ? 0.1 : 0.12;
    const x = mix(it.x + c * (k === last ? 0 : middle), slim.x, phone);
    const z = mix(it.z - s * (k === last ? 0 : middle), slim.z, phone);
    const turn = it.turn - (small ? 20 : 25) * DEG + phone * 4 * DEG;
    const y = mix(0.55, 0.42, phone);
    // Stands its foot a fifth of the way up the picture.
    const foot = (small ? -0.5 : -0.62) + y / (back * open);
    return {
      x: x + Math.sin(turn) * back,
      y,
      z: z + Math.cos(turn) * back,
      turn,
      open,
      shift: [small ? -0.06 : 0.36, foot],
    };
  }

  /** The eye for any moment: it rests at each stop, then goes to the next in one move. */
  function eye(w: number, h: number): View {
    const i = clamp(Math.floor(at), 0, last - 1);
    const t = i ? smooth(isStacked() ? 0.36 : 0.28, 0.74, at - i) : smooth(0.06, 0.74, at);
    const [from, to] = [pose(i, w, h), pose(i + 1, w, h)];
    const view = { ...from };
    for (const key of ["x", "y", "z", "turn", "open"] as const) view[key] = mix(from[key], to[key], t);
    view.shift = [mix(from.shift[0], to.shift[0], t), mix(from.shift[1], to.shift[1], t)];
    // It swings out a little on the way past.
    const out = Math.sin(t * Math.PI) * (i ? 0.3 : 0);
    view.x -= out;
    view.z += out * 0.6;
    view.x += lean.x * 0.1;
    view.y += -lean.y * 0.06 + (1 - open()) * 0.5;
    view.z += (1 - open()) * 1.6;
    view.turn += lean.x * 0.9 * DEG;
    return view;
  }

  /** How far the opening has got. */
  const open = () => {
    if (calm) return 1;
    if (born === null) return 0;
    const t = clamp((performance.now() - born) / 1000 / OPENING);
    return 1 - (1 - t) ** 4;
  };

  function place() {
    const seen = born === null ? 0 : (performance.now() - born) / 1000;
    // A page starts to go by once its words are there to read: beside it, or a little later underneath.
    const [from, to] = isStacked() ? [0.02, 0.44] : [-0.2, 0.34];
    const read = (off: number) => (calm ? 0 : clamp((off - from) / (to - from)));
    wides.forEach((it, i) => {
      const off = at - 1 - i;
      const own = i === sites.length;
      const here = 1 - smooth(0.46, 0.92, Math.abs(off));
      const rise = calm ? 1 : 1 - (1 - clamp((seen - i * 0.07) / 1.5)) ** 4;
      const standing = it.tall * 0.95;
      const going = own ? START : mix(Math.min(START, standing), Math.min(standing, 3.1), read(off));
      // It comes down to meet you, its page goes by, and then it stands at its full height behind you.
      it.up =
        (off < 0 ? mix(standing, going, smooth(-0.8, -0.34, off)) : mix(going, standing, smooth(0.36, 0.8, off))) *
        rise;
      if (own) {
        it.up = blanks.length ? mix(OWN, START, smooth(-0.8, -0.34, off)) * rise : START * smooth(-1, -0.5, off);
      }
      const others = mix(1, DIM, smooth(0.15, 0.6, at));
      const chosen = bare || picked < 0 || at > 0.5 ? 1 : mix(0.28, 1, answers[i]);
      it.lit =
        Math.max(others, here) * mix(1, 0.1, held * here) * chosen * (calm ? 1 : clamp((seen - 0.15 - i * 0.09) / 0.5));
      it.clear = it.close ? clamp(it.clear + 0.08) : 0;
    });
    blanks.forEach((it, i) => {
      it.up = it.tall * 0.95 * (calm ? 1 : 1 - (1 - clamp((seen - 0.25 - i * 0.07) / 1.5)) ** 4);
      it.lit = 0.62 * mix(1, DIM, smooth(0.15, 0.6, at)) * (calm ? 1 : clamp((seen - 0.4 - i * 0.09) / 0.5));
    });
    slims.forEach((it, i) => {
      const off = at - 1 - i;
      const here = 1 - smooth(0.36, 0.66, Math.abs(off));
      const tall = Math.min(it.tall, wides[i].tall * 1.1);
      // Up close only so much of it fits, and the top of the page is what has to show.
      const top = mix(0.86, isStacked() ? 0.5 : 0.66, held);
      it.up = mix(top, Math.min(tall * 0.95, 3.1), read(off)) * here;
      it.lit = here * mix(0.92, 1, held);
    });
  }

  measure();
  let view = pose(0, stage.clientWidth, stage.clientHeight);

  /** Which site is at a point on the screen, or -1. */
  function under(x: number, y: number) {
    const box = stage.getBoundingClientRect();
    const [c, s] = [Math.cos(view.turn), Math.sin(view.turn)];
    const across = (((x - box.left) / box.width) * 2 - 1 - view.shift[0]) * view.open * (box.width / box.height);
    const up = (1 - ((y - box.top) / box.height) * 2 - view.shift[1]) * view.open;
    const [dx, dz] = [c * across - s, -s * across - c];
    let [found, nearest] = [-1, Infinity];
    [...wides, ...slims].forEach((it, i) => {
      const [tc, ts] = [Math.cos(it.turn), Math.sin(it.turn)];
      const t = ((it.x - view.x) * ts + (it.z - view.z) * tc) / (dx * ts + dz * tc);
      const high = view.y + up * t;
      const along = (view.x + dx * t - it.x) * tc - (view.z + dz * t - it.z) * ts;
      if (t < 0 || t > nearest || Math.abs(along) > it.wide / 2 || high < 0 || high > it.up) return;
      nearest = t;
      found = i % wides.length;
    });
    return found;
  }

  function draw() {
    const [w, h] = [stage.clientWidth, stage.clientHeight];
    pace.fit();
    place();
    const i = clamp(Math.floor(at), 0, last - 1);
    const t = smooth(0.2, 0.8, at - i);
    const light = rooms[i].map((part, k) => mix(part, rooms[i + 1][k], t)) as Color;
    const away = (k: number): [number, number] => (k ? [wides[k - 1].x - 0.9, wides[k - 1].z - 2.4] : [-4, -9]);
    const [a, b] = [away(i), away(i + 1)];
    view = eye(w, h);
    sky!.draw([...wides, ...slims, ...blanks], view, light, [mix(a[0], b[0], t), mix(a[1], b[1], t)]);
  }

  const stop = addMover((dt, now) => {
    const box = root.getBoundingClientRect();
    if (box.bottom < -40 || box.top > innerHeight + 40) return false;
    const goal = calm ? Math.round(reading()) : reading();
    at = calm || at < 0 || Math.abs(goal - at) < 0.0004 ? goal : mix(at, goal, ease(dt, 6));
    held = calm || Math.abs(wanted - held) < 0.002 ? wanted : mix(held, wanted, ease(dt, 5));
    const live = !calm && hasMouse();
    lean.x = mix(lean.x, live ? pointer.x : 0, ease(dt, 4));
    lean.y = mix(lean.y, live ? pointer.y : 0, ease(dt, 4));
    let answering = false;
    answers.forEach((now, i) => {
      const to = i === picked ? 1 : 0;
      answers[i] = calm || Math.abs(to - now) < 0.01 ? to : mix(now, to, ease(dt, 9));
      answering ||= answers[i] !== to;
    });
    if (at > 0.02) eager = true;
    fetchNear();
    root.dataset.at = at > last - 0.5 ? "end" : String(Math.round(at));
    draw();
    const opening = born !== null && performance.now() - born < (OPENING + 0.9) * 1000 && !calm;
    const settling = wides.some(({ close, clear }) => close && clear < 1);
    const moving = Math.abs(lean.x - (live ? pointer.x : 0)) + Math.abs(lean.y - (live ? pointer.y : 0)) > 0.003;
    const more = at !== goal || held !== wanted || answering || opening || settling || moving;
    if (!pace.felt(now, more)) gone();
    return more;
  });

  const resized = new ResizeObserver(() => {
    measure();
    wake();
  });
  resized.observe(stage);
  followPointer();

  // All of them small to begin with, nearest first. The street comes up once the first few are in.
  const small = sites.map((site, i) => get(wides[i], "page", site.computer, 256));
  Promise.all(small.slice(0, 4)).then(() => {
    if (over) return;
    born = performance.now();
    root.dataset.running = "";
    wake();
    setTimeout(() => {
      eager = true;
      wake();
    }, 1400);
  });

  return {
    under,
    /** Look at the pages on a phone instead of a computer. */
    phone(on: boolean) {
      wanted = on ? 1 : 0;
      wake();
    },
    /** Put a light on one tower, or on all of them again with -1. */
    point(i: number) {
      picked = i;
      wake();
    },
    /** What the visitor's plot says. */
    name(label: string) {
      const mine = wides[sites.length];
      sky.drop(mine.page);
      mine.page = sky.hold(blank(label));
      wake();
    },
    remove() {
      over = true;
      stop();
      resized.disconnect();
      sky.remove();
      delete root.dataset.running;
      delete root.dataset.at;
    },
  };
}
