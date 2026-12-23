"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import LiveSite, { presetFor, siteDomain } from "@/components/live/LiveSite";
import MeasuredWindow, { DESKTOP, PHONE } from "@/components/tape/MeasuredWindow";
import { aNoun } from "@/data/blueprint";
import { useVisitor } from "@/lib/visitor";

const steps = [
  {
    key: "plan",
    title: "Plan",
    body: "We map the page around what your customers come looking for: what you do, where you work, and how to reach you.",
  },
  {
    key: "design",
    title: "Design",
    body: "Your colors, your type, your tone. Drawn from scratch for your business, not poured into a template.",
  },
  {
    key: "build",
    title: "Build",
    body: "Real words, real photos, and buttons that call, text, or book.",
  },
  {
    key: "phone",
    title: "Phone-first",
    body: "Then we tune it for the phone in your customer’s hand, so it loads fast even on a weak signal.",
  },
];

/**
 * How a site comes together, told by one that does. The steps are ordinary text that scrolls; the
 * window beside them sticks, and shows whichever stage is being read: the plan as a blueprint,
 * then color and type, then the finished page, then the tape runs back in to phone size. It's the
 * same site as the hero, so it carries whatever name and business the visitor picked up there.
 */
export default function BuildStory() {
  const visitor = useVisitor();
  const preset = presetFor(visitor.type);
  const shown = visitor.name.trim() || preset.example;
  const [step, setStep] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = [...(list.current?.children ?? [])];
    // Whichever step crosses the reading line, a little below the middle of the screen, is current.
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((e) => e.isIntersecting);
        if (entry) setStep(items.indexOf(entry.target));
      },
      { rootMargin: "-60% 0px -39% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const current = steps[step];

  return (
    <section aria-labelledby="build-story" className="story on-chalk">
      <div className="wrap story-grid">
        <h2 id="build-story" className="type-1 story-title">
          Watch a site get built.
        </h2>
        <div className="story-stage">
          <div className="stage" data-build={current.key}>
            <MeasuredWindow
              domain={siteDomain(shown)}
              label={`${current.title}: how ${aNoun(preset)} website looks at this stage`}
              inches={current.key === "phone" ? PHONE : DESKTOP}
            >
              <LiveSite type={preset.slug} name={visitor.name} town={visitor.town} />
            </MeasuredWindow>
          </div>
        </div>
        <ol ref={list} className="story-steps">
          {steps.map((item, i) => (
            <li key={item.key} aria-current={i === step ? "step" : undefined}>
              <h3 className="type-2">
                <span className="story-num">{i + 1}</span>
                {item.title}
              </h3>
              <p className="type-lede mt-3 max-w-[32ch]">{item.body}</p>
            </li>
          ))}
        </ol>
        <p className="type-lede story-end">
          Curious what your site would need?{" "}
          <Link href="/blueprint/" className="link-plain font-semibold">
            Try the 10-second website blueprint
          </Link>
        </p>
      </div>
    </section>
  );
}
