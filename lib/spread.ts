import { addMover, clamp, ease, followPointer, isCalm, mix, pointer, smooth, wake } from "@/lib/motion";
import { choice, pavilion } from "@/lib/pavilion";
import { along, readingLine } from "@/lib/stage";

/** How the table is seen: tipped back, then turned. In degrees. */
const TIP = 50;
const TURN = -24;
/** How far up the 3D model is seen from: on the table, and once it's picked up. */
const HIGH = [90 - TIP, 21];
/**
 * Whatever is lying on the table sits just clear of its own shadow, which is flat on the table. At the
 * same height Safari can put the shadow on top. The model's picture is tipped up to face you, so it
 * has to come forward further to keep its bottom edge out of the shadow.
 */
const CLEAR = { flat: 1.2, model: 10 };

/**
 * Moves the view over the table of samples on the services page (components/services/Spread.tsx) to
 * whatever is being read about, and lifts it up to face the reader. The 3D model can be turned by hand.
 */
export function runSpread(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>(".spread-stage")!;
  const table = stage.querySelector<HTMLElement>(".spread-table")!;
  // One row for each service. Each has its prices in a list of its own, so any `li` won't do.
  const rows = [...root.querySelectorAll<HTMLElement>(".spread-list section > ul > li")];
  const things = [...table.querySelectorAll<HTMLElement>(".thing")].map((el) => {
    const read = (name: string) => parseFloat(el.style.getPropertyValue(name));
    const stands = el.hasAttribute("data-stands");
    const model = el.hasAttribute("data-model");
    const h = read("--h");
    return {
      el,
      body: el.querySelector<HTMLElement>(".thing-body")!,
      stands,
      model,
      x: read("--x"),
      y: read("--y"),
      /** How far off the table its middle is: at rest, and while it's being read about. */
      rest: stands ? h * 0.5 : model ? h * 0.25 : CLEAR.flat,
      high: h * (stands || model ? 0.5 : 0.38) + (stands ? 9 : 5),
      turn: read("--turn"),
    };
  });
  const last = things.length - 1;
  const solid = things.findIndex(({ model }) => model);
  const calm = isCalm();

  let u = 8;
  let at = -1;
  const lean = { x: 0, y: 0 };
  /** The 3D model: how far it's turned, how fast it's still turning, and where the hand on it is. */
  const spin = { turn: 0, speed: 0, held: null as number | null };
  let model: Awaited<ReturnType<typeof pavilion>> = null;
  /** Whether it's the one being read about. */
  const isUp = () => Math.abs(at - solid) < 0.4;

  /** Puts everything where it belongs. Returns whether the model is still changing color. */
  function place(dt: number) {
    const i = clamp(Math.floor(at), 0, last - 1);
    const t = smooth(0.16, 0.84, at - i);
    const [from, to] = [things[i], things[i + 1]];
    // Pull back a little on the way from one to the next.
    const back = Math.sin(t * Math.PI) * -16;
    const x = mix(from.x, to.x, t);
    const y = mix(from.y, to.y, t);
    // Whatever is up in the air stays in the middle of the view.
    const high = from.high * (1 - t) ** 2 + to.high * t * t;
    const turn = (value: number) => `${value.toFixed(2)}deg`;
    table.style.transform = `translate3d(0, ${(high * Math.sin((TIP * Math.PI) / 180) * u).toFixed(1)}px, ${(back * u).toFixed(1)}px) rotateX(${turn(TIP - lean.y * 4)}) rotateZ(${turn(TURN + lean.x * 5)}) translate3d(${(-x * u).toFixed(1)}px, ${(-y * u).toFixed(1)}px, 0)`;

    things.forEach((thing, k) => {
      const up = k === i ? 1 - t : k === i + 1 ? t : 0;
      thing.el.style.setProperty("--up", up.toFixed(3));
      thing.el.toggleAttribute("data-on", up > 0.6);
      const facing = (-TURN - thing.turn) * (thing.stands || thing.model ? 1 : up);
      const rise = `translateZ(${(mix(thing.rest, thing.high, up) * u).toFixed(1)}px) rotateZ(${turn(facing)})`;
      thing.body.style.transform = thing.model
        ? `${rise} rotateX(${turn(-TIP)}) translateZ(${((1 - up) * CLEAR.model * u).toFixed(1)}px)`
        : thing.stands
          ? `${rise} rotateX(${turn(mix(-90, -TIP - 13, up))})`
          : `${rise} rotateX(${turn(-(TIP - 6) * up)}) rotateY(${turn(-17 * up)})`;
    });
    if (!model || Math.abs(at - solid) > 2) return false;
    // It's a flat picture that always faces you, drawn from wherever the table is seen from.
    const { el, turn: rests } = things[solid];
    el.style.setProperty("--spin", turn(spin.turn));
    const up = clamp(1 - Math.abs(at - solid));
    return model.draw(
      TURN + rests + lean.x * 5 + spin.turn,
      mix(HIGH[0], HIGH[1], smooth(0.16, 0.84, up)) + lean.y * 4,
      el.offsetWidth,
      el.offsetHeight,
      dt,
    );
  }

  function fit() {
    u = Math.min(stage.clientWidth, stage.clientHeight * 1.04) / 80;
    stage.style.setProperty("--u", `${u.toFixed(3)}px`);
  }

  const stop = addMover((dt) => {
    const box = stage.getBoundingClientRect();
    if (box.bottom < -40 || box.top > innerHeight + 40) return false;
    const { beside, line } = readingLine(stage);
    const read = along(
      rows.map((row) => {
        const { top, height } = row.getBoundingClientRect();
        return top + (beside ? height / 2 : Math.min(height / 2, 120)) - line;
      }),
    );
    const goal = calm ? Math.round(read) : read;
    at = calm || at < 0 || Math.abs(goal - at) < 0.001 ? goal : mix(at, goal, ease(dt, 6));
    const x = calm ? 0 : pointer.x;
    const y = calm ? 0 : pointer.y;
    lean.x = mix(lean.x, x, ease(dt, 5));
    lean.y = mix(lean.y, y, ease(dt, 5));
    spin.speed += choice.push;
    choice.push = 0;
    if (spin.held === null) {
      spin.turn += spin.speed * dt;
      spin.speed *= Math.exp(-dt * 2.2);
      if (Math.abs(spin.speed) < 1) spin.speed = 0;
    }
    stage.toggleAttribute("data-turns", model !== null && isUp());
    const changing = place(dt);
    return changing || at !== goal || spin.speed !== 0 || Math.abs(lean.x - x) + Math.abs(lean.y - y) > 0.002;
  });

  const taken = new AbortController();
  const listen = { signal: taken.signal };
  stage.addEventListener(
    "pointerdown",
    (event) => {
      if (!model || !isUp()) return;
      spin.held = event.clientX;
      spin.speed = 0;
      stage.setPointerCapture(event.pointerId);
    },
    listen,
  );
  stage.addEventListener(
    "pointermove",
    (event) => {
      if (spin.held === null) return;
      const by = (event.clientX - spin.held) * (90 / (u * 26));
      spin.held = event.clientX;
      spin.turn += by;
      spin.speed = mix(spin.speed, by * 60, 0.35);
      wake();
    },
    listen,
  );
  for (const over of ["pointerup", "pointercancel"] as const) {
    stage.addEventListener(
      over,
      () => {
        spin.held = null;
        if (calm) spin.speed = 0;
        wake();
      },
      listen,
    );
  }

  const canvas = things[solid].body.querySelector("canvas")!;
  let gone = false;
  // The drawing starts once the table is close. Until then, and wherever it can't, there's a picture.
  const close = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      close.disconnect();
      pavilion(canvas).then((ready) => {
        if (gone) return ready?.stop();
        if (!ready) return;
        model = ready;
        root.toggleAttribute("data-live", true);
        canvas.addEventListener("webglcontextlost", () => {
          model = null;
          root.removeAttribute("data-live");
        });
        wake();
      });
    },
    { rootMargin: "100% 0px" },
  );
  close.observe(stage);

  const resized = new ResizeObserver(() => {
    fit();
    if (at >= 0) place(0);
    wake();
  });
  fit();
  resized.observe(stage);
  followPointer();

  return () => {
    gone = true;
    stop();
    close.disconnect();
    resized.disconnect();
    taken.abort();
    model?.stop();
    root.removeAttribute("data-live");
  };
}
