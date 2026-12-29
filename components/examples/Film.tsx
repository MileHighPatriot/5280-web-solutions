"use client";

import { useEffect, useRef, useState } from "react";
import TurnButtons from "@/components/stage/TurnButtons";
import { asset } from "@/lib/asset";
import { addMover, clamp, ease, hasMouse, isCalm, mix, wake } from "@/lib/motion";
import { curly } from "@/lib/text";
import { createTurn } from "@/lib/turn";

/** The two cuts of the driveway video. They have the same shots at the same times. */
const cuts = [
  { cut: "wide", caption: "Wide, for a website or YouTube", width: 1280, height: 720 },
  { cut: "tall", caption: "Tall, for phones", width: 720, height: 1280 },
];
/** Seconds. */
const LONG = 21.36;
/** Pictures on the strip, all on one sheet, this many across: public/examples/film.webp. */
const FRAMES = 22;
const ACROSS = 6;
/** Blank ones between the end of it and the start. */
const BLANK = 3;
/** The strip runs over a drum. How much of the way round one picture is, in degrees. */
const EACH = 360 / (FRAMES + BLANK);
/** The control counts in fortieths of a second. */
const FINE = 40;
/** A shot's words fade in at the start of it. The buttons stop once they're there. */
const WORDS = 0.7;

/**
 * The two cuts of a project video, with the wide one's film under it. Pull the film and both videos go to
 * that moment, or let them play and it runs along. Anything on the page with `data-shot` plays from that
 * many seconds in. Without scripts they're two ordinary videos. Styles: app/styles/samples.css.
 */
export default function Film({ shots }: { shots: { at: number; words: string }[] }) {
  const [playing, setPlaying] = useState(false);
  /** For a screen reader, after a button's been pressed. */
  const [said, setSaid] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const press = useRef(() => {});

  useEffect(() => {
    const el = root.current!;
    const strip = el.querySelector<HTMLElement>(".film-strip")!;
    const drum = strip.querySelector<HTMLElement>(".film-drum")!;
    const videos = [...el.querySelectorAll("video")];
    const calm = isCalm();
    /** They're only next to each other on a wide screen. On a phone the other one's out of sight. */
    const both = matchMedia("(width >= 64rem)");
    /** The one that's setting the pace. */
    let lead = videos[0];
    /** Where the film is, in seconds. */
    let at = 0;
    /** Whether the film is being pulled, or still running from it, and the videos keep up. */
    let pulled = false;
    /** Where it'll stop, once it's been let go. */
    let heading = 0;
    /** Where a video still has to go, because it was busy. */
    const wanted = new Map<HTMLVideoElement, number>();
    const asked = new Set<HTMLVideoElement>();
    /** Being moved from here, not with its own controls. */
    const moved = new Set<HTMLVideoElement>();
    /** Playing for a moment and stopping again, unless it's been asked to go on. */
    const waking = new Set<HTMLVideoElement>();
    let going = false;
    drum.style.setProperty("--film", `url("${asset("/examples/film.webp")}")`);

    /** A video isn't fetched until somebody wants to see it move. */
    const fetch = (video: HTMLVideoElement) => {
      if (video.readyState || asked.has(video)) return;
      asked.add(video);
      video.preload = "auto";
      video.load();
      if (hasMouse()) return;
      // A phone may not draw it at all until it's played.
      waking.add(video);
      const stay = () => {
        waking.delete(video);
        if (!going) video.pause();
      };
      video.play().then(stay, stay);
    };
    const send = (video: HTMLVideoElement, to: number) => {
      fetch(video);
      if (!video.readyState || video.seeking) return void wanted.set(video, to);
      wanted.delete(video);
      if (Math.abs(video.currentTime - to) < 0.015) return;
      moved.add(video);
      video.currentTime = to;
    };
    const follower = () => (both.matches ? videos.find((video) => video !== lead) : undefined);
    const show = (to: number) => {
      send(lead, to);
      const other = follower();
      if (other) send(other, to);
    };
    const play = () => {
      going = true;
      pulled = false;
      const other = follower();
      for (const video of other ? [lead, other] : [lead]) video.play().catch(() => {});
    };
    const pause = () => {
      going = false;
      videos.forEach((video) => video.pause());
    };

    const hold = createTurn(strip, {
      root: el,
      every: 1,
      most: [1, 0],
      rests(n) {
        const end = -LONG * FINE;
        if (n > 0 || n < end) return hold.go(clamp(n, end, 0));
        heading = -n / FINE;
      },
      // The buttons go from shot to shot.
      flick(way) {
        // From where it's heading, if it's still on its way.
        const from = pulled ? heading : at;
        const now = Math.max(0, shots.findLastIndex((shot) => shot.at <= from));
        const stop = (i: number) => (i ? shots[i].at + WORDS : 0);
        // Back is the start of this one, until that's where it is.
        const to = clamp(way < 0 ? now + 1 : from - stop(now) > 0.6 ? now : now - 1, 0, shots.length - 1);
        pause();
        pulled = true;
        hold.go(Math.round(-stop(to) * FINE));
        setSaid(curly(shots[to].words));
      },
    });
    press.current = () => (lead.paused ? play() : pause());

    const measure = () => {
      hold.pull = (LONG / FRAMES / drum.offsetWidth) * FINE;
      wake();
    };
    const stop = addMover((dt) => {
      const more = hold.step(dt);
      if (hold.held && !pulled) {
        pause();
        pulled = true;
      }
      if (pulled) {
        at = -hold.x / FINE;
        show(clamp(at, 0, LONG));
      } else {
        // It runs with the video, and catches up when that's been moved with its own controls.
        const now = lead.readyState ? lead.currentTime : at;
        at = calm ? now : mix(at, now, ease(dt, 16));
        hold.drop(-at * FINE);
      }
      // Past either end it only gives a little.
      const over = at < 0 ? at * 0.3 : at > LONG ? LONG + (at - LONG) * 0.3 : at;
      drum.style.transform = `rotateY(${((0.5 - (over / LONG) * FRAMES) * EACH).toFixed(3)}deg)`;
      return more || hold.held || !lead.paused || lead.seeking || (!pulled && Math.abs(lead.currentTime - at) > 0.01);
    });

    const off = new AbortController();
    const { signal } = off;
    for (const video of videos) {
      video.addEventListener("play", () => {
        if (waking.has(video) && !going) return;
        // Whichever's pressed goes first, unless they were both started from here.
        if (videos.every((it) => it === video || it.paused)) lead = video;
        pulled = false;
        setPlaying(true);
        wake();
      }, { signal });
      video.addEventListener("pause", () => {
        if (videos.every((it) => it.paused)) setPlaying(false);
        // They stop on the same picture. By the time this arrives, another shot may have started them again.
        const other = follower();
        if (video === lead && video.paused && other?.readyState) {
          other.pause();
          send(other, lead.currentTime);
        }
      }, { signal });
      for (const kind of ["loadedmetadata", "seeked"] as const) {
        video.addEventListener(kind, () => {
          const to = wanted.get(video);
          if (to !== undefined) send(video, to);
          wake();
        }, { signal });
      }
      video.addEventListener("seeking", () => {
        if (!moved.delete(video)) {
          lead = video;
          pulled = false;
        }
        wake();
      }, { signal });
    }
    // A finger may only be on its way down the page, so that has to pull first.
    if (hasMouse()) strip.addEventListener("pointerdown", () => fetch(lead), { signal });
    document.addEventListener(
      "click",
      (event) => {
        const link = (event.target as Element).closest<HTMLElement>("[data-shot]");
        if (!link || event.metaKey || event.ctrlKey) return;
        pause();
        lead = videos[0];
        at = Number(link.dataset.shot);
        show(at);
        play();
      },
      { signal },
    );
    const resized = new ResizeObserver(measure);
    resized.observe(drum);
    measure();
    el.dataset.ready = "";
    return () => {
      off.abort();
      resized.disconnect();
      stop();
      hold.remove();
    };
  }, [shots]);

  const [wide, tall] = cuts.map(({ cut, caption, width, height }) => (
    <figure key={cut} className={`film-${cut}`}>
      <video
        controls
        muted
        playsInline
        preload="none"
        width={width}
        height={height}
        poster={asset(`/examples/video-${cut}.webp`)}
        src={asset(`/examples/driveway-${cut}.mp4`)}
        aria-label={`The ${cut} video. It has no sound, and its words are on the screen.`}
        className="ex-video"
      />
      <figcaption className="mt-4 text-quiet">{caption}</figcaption>
    </figure>
  ));
  return (
    <div ref={root} id="film" className="film wrap">
      {wide}
      <div className="film-run">
        <div className="film-strip" aria-hidden="true">
          <div className="film-drum">
            {Array.from({ length: FRAMES + BLANK }, (_, i) => (
              <span key={i} style={{ transform: `translateZ(calc(var(--r) * -1)) rotateY(${(i * EACH).toFixed(2)}deg) translateZ(var(--r))` }}>
                {i < FRAMES ? (
                  <i style={{ backgroundPosition: `${((i % ACROSS) / (ACROSS - 1)) * 100}% ${(Math.floor(i / ACROSS) / 3) * 100}%` }} />
                ) : null}
              </span>
            ))}
          </div>
          <i />
        </div>
        <TurnButtons what="Go through the video" hint="Pull the film" labels={["The shot before", "The next shot"]}>
          <button type="button" className="turner-main" onClick={() => press.current()}>
            {playing ? "Pause" : "Play it"}
          </button>
        </TurnButtons>
        <p role="status" className="sr-only">
          {said}
        </p>
      </div>
      {tall}
    </div>
  );
}
