import type { ReactNode } from "react";

/** Things that happen in order. */
export default function Steps({
  steps,
  className = "",
}: {
  steps: { title?: string; body: ReactNode }[];
  className?: string;
}) {
  return (
    <ol className={`grid ${className}`}>
      {steps.map((step, index) => (
        <li key={index} className="flex gap-5 border-t border-rule py-5">
          <span aria-hidden="true" className="type-num w-[1.1em] shrink-0 text-[1.75rem] leading-[1.1] text-accent">
            {index + 1}
          </span>
          <div className="pt-0.5">
            {step.title ? <h3 className="type-4">{step.title}</h3> : null}
            <p className={step.title ? "mt-1 text-quiet" : ""}>{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
