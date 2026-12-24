"use client";

import Image from "next/image";
import { type ReactNode, useEffect, useRef, useState } from "react";
import Sides from "@/components/stage/Sides";
import { CloseIcon, PhoneIcon } from "@/components/ui/icons";
import { leanWithMouse } from "@/lib/lean";
import { isCalm } from "@/lib/motion";

type Call = "quiet" | "ringing" | "answered";

const say: Record<Call, string> = {
  quiet: "Go ahead, tap the orange button. It’s pretend, so nobody gets called.",
  ringing: "That’s your phone ringing. Pick it up.",
  answered: "You’re talking to a customer. It took them one tap.",
};

/** The three places to call from on the concept's screen, in hundredths of it: left, top, width, height. */
const spots = [
  [5.3, 91.3, 65.8, 7.5],
  [5.3, 77.5, 89.4, 5.9],
  [56.3, 10.9, 23.4, 6],
] as const;

const clock = (seconds: number) => `0:${String(seconds).padStart(2, "0")}`;

function Round({
  label,
  go,
  onClick,
  children,
}: {
  label: string;
  go?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button type="button" className="tap-round" data-go={go || undefined} onClick={onClick}>
      <span>{children}</span>
      {label}
    </button>
  );
}

/**
 * Two phones: a customer's, with the Quality Air concept on it, and yours, dark on the table at 2 AM.
 * Tap the call button on theirs and yours gets up and rings. It shows that once by itself. The call
 * is pretend. Styles: app/styles/phones.css.
 */
export default function OneTap() {
  const stage = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const [call, setCall] = useState<Call>("quiet");
  const [finger, setFinger] = useState(false);
  const [seconds, setSeconds] = useState(0);

  function stopShowing() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setFinger(false);
  }

  function change(to: Call) {
    stopShowing();
    setSeconds(0);
    setCall(to);
  }

  useEffect(() => leanWithMouse(stage.current!), []);

  // Once the phones are in view, and if nobody has tapped, it shows what happens.
  useEffect(() => {
    if (isCalm()) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        timers.current = [
          window.setTimeout(() => setFinger(true), 1700),
          window.setTimeout(() => setCall((now) => (now === "quiet" ? "ringing" : now)), 2250),
          window.setTimeout(() => setFinger(false), 2700),
        ];
      },
      { threshold: 0.7 },
    );
    seen.observe(stage.current!);
    return () => {
      seen.disconnect();
      timers.current.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    if (call !== "answered") return;
    const counting = setInterval(() => setSeconds((now) => Math.min(59, now + 1)), 1000);
    return () => clearInterval(counting);
  }, [call]);

  return (
    <figure className="tap" data-call={call}>
      <div ref={stage} className="tap-stage">
        <div className="tap-phone tap-theirs">
          <div className="tap-body solid">
            <Sides />
            <div className="tap-screen">
              <Image
                src="/work/quality-air-mobile.jpg"
                width={780}
                height={1688}
                alt="Quality Air concept site on a phone, with a call bar pinned to the bottom of the screen"
                sizes="(min-width: 53.75rem) 330px, 56vw"
                loading="eager"
                fetchPriority="high"
              />
              {spots.map(([left, top, width, height], i) => (
                <button
                  key={top}
                  type="button"
                  className="tap-spot"
                  data-main={i === 0 || undefined}
                  data-pressed={(i === 0 && finger) || undefined}
                  // Three buttons that do the same thing are two too many for a keyboard.
                  tabIndex={i || call !== "quiet" ? -1 : 0}
                  aria-hidden={i > 0 || undefined}
                  aria-label="Tap to call Quality Air. The call is pretend."
                  style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
                  onClick={() => change("ringing")}
                />
              ))}
              <span className="tap-finger" data-down={finger || undefined} aria-hidden="true" />
              <div className="tap-calling" aria-hidden="true">
                <p>
                  <b>Quality Air</b>
                  {call === "answered" ? clock(seconds) : "Calling…"}
                </p>
                <span className="tap-end">
                  <PhoneIcon />
                </span>
              </div>
            </div>
          </div>
          <p className="tap-label">Your customer</p>
        </div>

        <div className="tap-phone tap-yours">
          <span className="tap-waves" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <div className="tap-body solid">
            <Sides />
            <div className="tap-screen">
              <p className="tap-clock" aria-hidden="true">
                2:07
              </p>
              <div className="tap-incoming" inert={call === "quiet"}>
                <p>
                  {call === "answered" ? clock(seconds) : "Incoming call"}
                  <b>(720) 555-0148</b>
                  Aurora, Colorado
                </p>
                <div className="tap-choices">
                  {call === "answered" ? (
                    <Round label="Hang up" onClick={() => change("quiet")}>
                      <PhoneIcon />
                    </Round>
                  ) : (
                    <>
                      <Round label="Decline" onClick={() => change("quiet")}>
                        <CloseIcon />
                      </Round>
                      <Round label="Answer" go onClick={() => change("answered")}>
                        <PhoneIcon />
                      </Round>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
          <p className="tap-label">You</p>
        </div>
      </div>
      <figcaption>
        <p className="tap-say" role="status">
          {say[call]}
        </p>
        <p className="type-small text-quiet">On the phone: Quality Air, a concept project</p>
        <noscript>
          <style>{".tap-say{display:none}"}</style>
        </noscript>
      </figcaption>
    </figure>
  );
}
