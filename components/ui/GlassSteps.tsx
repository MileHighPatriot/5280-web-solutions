"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import GlassWord from "@/components/glass/GlassWord";
import Keep from "@/components/ui/Keep";
import { addMover, clamp } from "@/lib/motion";
import { curly } from "@/lib/text";

/**
 * Things that happen in order, with one big glass number that melts from each into the next as you
 * scroll. The words are all in the page the whole time. With less motion, on a short screen, or
 * without scroll animations, they're side by side with plain numbers. Styles: app/styles/moments.css.
 */
export default function GlassSteps({
  id,
  title,
  steps,
}: {
  id: string;
  title: string;
  steps: { title: string; body: string }[];
}) {
  const scene = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);
  const count = steps.length;

  useEffect(() => {
    const el = scene.current!;
    return addMover(() => {
      const box = el.getBoundingClientRect();
      const far = box.height - innerHeight;
      if (far > 0) setAt(Math.round(clamp((-box.top / far) * count - 0.5, 0, count - 1)));
      return false;
    });
  }, [count]);

  return (
    <section ref={scene} aria-labelledby={id} className="steps" style={{ "--count": count } as CSSProperties}>
      <div className="steps-pin wrap">
        <h2 id={id} className="type-1">
          {title}
        </h2>
        <GlassWord
          text={String(at + 1)}
          letters={steps.map((_, i) => i + 1).join("")}
          face={-14}
          className="steps-glass"
        />
        <ol className="drawn">
          {steps.map((step, i) => (
            <li key={step.title} style={{ "--n": i } as CSSProperties}>
              <span aria-hidden="true" className="type-num">
                {i + 1}
              </span>
              <h3 className="type-3">
                <Keep>{step.title}</Keep>
              </h3>
              <p className="type-body text-quiet">
                <Keep>{curly(step.body)}</Keep>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
