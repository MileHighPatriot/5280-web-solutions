"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { liveFonts } from "@/components/live/fonts";
import LiveSite, { presetFor } from "@/components/live/LiveSite";
import Sides from "@/components/stage/Sides";
import { CloseIcon, PhoneIcon } from "@/components/ui/icons";
import { leanWithMouse } from "@/lib/lean";
import { isCalm } from "@/lib/motion";
import { turnByHand } from "@/lib/turn";

type Call = "quiet" | "ringing" | "answered";

const say: Record<Call, string> = {
  quiet: "Go ahead, tap the orange button. It’s pretend, so nobody gets called.",
  ringing: "That’s your phone ringing. Pick it up.",
  answered: "You’re talking to a customer. It took them one tap.",
};

/** The made-up company on your customer's phone. */
const company = presetFor("hvac").example;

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
 * Two phones: a customer's, with a made-up company's site on it, and yours, dark on the table at 2 AM.
 * Tap the call button on theirs and yours gets up and rings. It shows that once by itself. The call
 * is pretend. Dragging turns them both. Styles: app/styles/phones.css.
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
  useEffect(() => turnByHand(stage.current!, { most: [38, 0], not: "button" }), []);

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
              <div
                className="tap-site lv-screen"
                role="img"
                aria-label={`The website of ${company}, a made-up company`}
              >
                <LiveSite type="hvac" name="" town="Aurora" />
              </div>
              <div className={`call-bar ${liveFonts.hvac}`} data-live="hvac">
                <p>It&rsquo;s 2 AM. We&rsquo;re up.</p>
                <button
                  type="button"
                  className="tap-main"
                  data-pressed={finger || undefined}
                  tabIndex={call === "quiet" ? 0 : -1}
                  aria-label={`Call now: ${company}. The call is pretend.`}
                  onClick={() => change("ringing")}
                >
                  <PhoneIcon />
                  Call now
                </button>
              </div>
              {/* The site's other call button does the same thing, and two of those are one too many for a keyboard. */}
              <button
                type="button"
                className="tap-spot"
                tabIndex={-1}
                aria-hidden="true"
                onClick={() => change("ringing")}
              />
              <span className="tap-finger" data-down={finger || undefined} aria-hidden="true" />
              <div className="tap-calling" aria-hidden="true">
                <p>
                  <b>{company}</b>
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
        <p className="type-small text-quiet">On the phone: {company}, a company we made up</p>
        <noscript>
          <style>{".tap-say{display:none}"}</style>
        </noscript>
      </figcaption>
    </figure>
  );
}
