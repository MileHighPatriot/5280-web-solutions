import type { ReactNode } from "react";

/** Things that happen in order. Each number is printed the way a tape prints a stud mark. */
export default function Steps({
  steps,
  className = "",
}: {
  steps: { title?: string; body: ReactNode }[];
  className?: string;
}) {
  return (
    <ol className={`grid gap-6 ${className}`}>
      {steps.map((step, index) => (
        <li key={index} className="flex gap-4">
          <span
            aria-hidden="true"
            className="type-num mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center bg-stud text-[1.5rem] leading-none text-white"
          >
            {index + 1}
          </span>
          <div className="pt-1">
            {step.title ? <h3 className="type-4">{step.title}</h3> : null}
            <p className={step.title ? "mt-1" : ""}>{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
