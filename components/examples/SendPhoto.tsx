"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { buttonClass } from "@/components/ui/Button";
import { isCalm } from "@/lib/motion";

/** Not sent yet, on its way, and on the website. */
type Step = "draft" | "going" | "up";

const patio = { src: "/examples/patio.webp", width: 1500, height: 1000 };

/**
 * An edit by email, done as you watch. Send it, and the photo comes out of the email and lands at the top
 * of the landscaper's website, on a phone. Then the email turns over to the answer. Nothing is really
 * sent. Styles: app/styles/samples.css.
 */
export default function SendPhoto() {
  const [step, setStep] = useState<Step>("draft");
  const root = useRef<HTMLDivElement>(null);
  const fly = useRef<HTMLDivElement>(null);
  const flight = useRef<Animation | null>(null);

  useEffect(() => () => flight.current?.cancel(), []);

  function press() {
    if (step === "going") return;
    if (step === "up") return setStep("draft");
    if (isCalm()) return setStep("up");
    const stage = root.current!.getBoundingClientRect();
    const from = root.current!.querySelector(".send-files img")!.getBoundingClientRect();
    const slot = root.current!.querySelector(".send-new")!.getBoundingClientRect();
    const photo = fly.current!;
    // It's as big as it will be when it lands, and starts out small enough to be the one in the email.
    const width = slot.width;
    const height = width / 1.5;
    Object.assign(photo.style, { width: `${width}px`, left: `${slot.left - stage.left}px`, top: `${slot.top - stage.top}px` });
    const [dx, dy] = [from.left + from.width / 2 - (slot.left + width / 2), from.top + from.height / 2 - (slot.top + height / 2)];
    const small = from.width / width;
    setStep("going");
    flight.current = photo.animate(
      [
        { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${small})`, easing: "cubic-bezier(0.3, 0, 0.6, 1)" },
        {
          transform: `translate3d(${dx * 0.5}px, ${dy * 0.5 - 50}px, 9rem) rotateY(${dx < -60 ? 26 : 0}deg) rotateX(${dx < -60 ? 0 : -24}deg) rotateZ(5deg) scale(${(small + 1) / 2})`,
          easing: "cubic-bezier(0.3, 0, 0.15, 1)",
          offset: 0.48,
        },
        { transform: "none" },
      ],
      { duration: 1000, delay: 120, fill: "backwards" },
    );
    flight.current.onfinish = () => setStep("up");
  }

  return (
    <div ref={root} className="send" data-step={step}>
      <div className="send-mail">
        <div className="send-card">
          <div className="slab" aria-hidden={step === "up" || undefined}>
            <p className="font-semibold">You, by email</p>
            <p className="mt-1">
              Finished the patio in back. Photos attached. Can you put it on the site and use the one with the two
              chairs?
            </p>
            <ul className="send-files">
              <li>
                <Image {...patio} alt="The patio, with two white chairs" sizes="12rem" />
              </li>
              <li>
                <Image {...patio} alt="The flagstones, close up" sizes="28rem" />
              </li>
            </ul>
          </div>
          <div className="slab" aria-hidden={step !== "up" || undefined}>
            <p className="font-semibold">Us, once it&rsquo;s done</p>
            <p className="mt-1">
              It&rsquo;s up. I cropped the photo so the plants show on phones, and wrote a line about the stone and the
              town. Tell me if anything&rsquo;s off.
            </p>
          </div>
        </div>
        <button
          type="button"
          className={buttonClass(step === "up" ? "outline" : "primary", "md")}
          aria-disabled={step === "going" || undefined}
          onClick={press}
        >
          {step === "draft" ? "Send it" : step === "going" ? "Sending" : "Start over"}
        </button>
        <p className="type-small mt-4 text-quiet">Just for show. No email goes anywhere.</p>
      </div>
      <div className="send-phone">
        <div>
          <p className="send-name">Bluestem Lawn &amp; Garden</p>
          <p className="type-3">Finished yards</p>
          <div className="send-new" aria-hidden={step !== "up" || undefined}>
            <div>
              <Image {...patio} alt="A flagstone patio with two white chairs in front of a house" sizes="20rem" />
              <p className="type-4">Flagstone patio for two</p>
              <p className="text-quiet">Low-water planting, Denver</p>
            </div>
          </div>
          <Image
            src="/live/landscaping.jpg"
            alt="A house with a curving path, clipped trees and low shrubs"
            width={1300}
            height={1182}
            sizes="20rem"
          />
          <p className="type-4">New path and planting</p>
          <p className="text-quiet">Front yard, Wash Park</p>
        </div>
      </div>
      <div ref={fly} className="send-fly" aria-hidden="true">
        <Image {...patio} alt="" sizes="20rem" />
      </div>
      <p role="status" className="sr-only">
        {step === "up" ? "The photo is on the website, and there’s an answer to your email." : ""}
      </p>
    </div>
  );
}
