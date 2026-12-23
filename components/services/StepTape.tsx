import type { CSSProperties } from "react";
import { Case, Hook } from "@/components/tape/Tape";
import { curly } from "@/lib/text";

/** Steps in order along a tape, ending where they do: with a live site. Stacks into a list on phones. */
export default function StepTape({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <div className="step-tape" style={{ "--steps": steps.length } as CSSProperties}>
      <div className="step-tape-pull" aria-hidden="true">
        <Hook />
        <div className="blade">
          <div className="blade-ticks ticks" />
          {steps.map((step, i) => (
            <b key={step.title} className="stud" style={{ "--n": i } as CSSProperties}>
              {i + 1}
            </b>
          ))}
        </div>
        <Case>
          <span className="text-[1.9rem] lg:text-[2.35rem]">Live</span>
        </Case>
      </div>
      <ol>
        {steps.map((step, i) => (
          <li key={step.title}>
            <span aria-hidden="true" className="step-tape-num type-num">
              {i + 1}
            </span>
            <h3 className="type-3">{step.title}</h3>
            <p className="mt-3 max-w-[48ch]">{curly(step.body)}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
