import type { ReactNode } from "react";
import Keep from "@/components/ui/Keep";

type Step = { title?: string; body: ReactNode };

/** Things that happen in order, one under the other. */
export default function Steps({ steps, className = "" }: { steps: Step[]; className?: string }) {
  return (
    <ol className={`drawn grid ${className}`}>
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
