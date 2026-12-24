import type { ReactNode } from "react";
import Keep from "@/components/ui/Keep";
import { curly } from "@/lib/text";

type Step = { title?: string; body: ReactNode };

/** Things that happen in order, one under the other. */
export default function Steps({ steps, className = "" }: { steps: Step[]; className?: string }) {
  return (
    <ol className={`grid ${className}`}>
      {steps.map((step, index) => (
        <li key={index} className="flex gap-5 border-t border-rule py-5">
          <span aria-hidden="true" className="type-num w-[1.1em] shrink-0 text-[1.75rem] leading-[1.1] text-accent">
            {index + 1}
          </span>
          <div className="pt-0.5">
            {step.title ? <h3 className="type-4">{step.title}</h3> : null}
            <p className={step.title ? "mt-1 text-quiet" : ""}>
              <Keep>{step.body}</Keep>
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

const across: Record<number, string> = { 3: "lg:grid-cols-3", 4: "sm:grid-cols-2 xl:grid-cols-4" };

/** The same, side by side with big numbers, for a section of its own. */
export function BigSteps({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <ol className={`grid gap-x-[clamp(1.75rem,4vw,4.5rem)] gap-y-10 ${across[steps.length] ?? ""}`}>
      {steps.map((step, index) => (
        <li key={step.title} className="flex gap-5 border-t border-rule pt-6 lg:block">
          <span
            aria-hidden="true"
            className="type-num block w-[0.9em] shrink-0 text-[clamp(3rem,5.4vw,5.5rem)] leading-[0.85] text-accent"
          >
            {index + 1}
          </span>
          <div className="lg:mt-6">
            <h3 className="type-3">
              <Keep>{step.title}</Keep>
            </h3>
            <p className="type-body mt-2.5 max-w-[48ch] text-quiet">
              <Keep>{curly(step.body)}</Keep>
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
