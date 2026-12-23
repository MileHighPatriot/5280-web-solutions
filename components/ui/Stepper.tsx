"use client";

import { MinusIcon, PlusIcon } from "@/components/ui/icons";

/** A number with a button either side. */
export default function Stepper({
  label,
  value,
  min,
  max,
  onChange,
}: {
  /** What's being counted, for screen readers: "Pages". */
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}) {
  const button =
    "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-strong transition-colors duration-150 hover:bg-blue hover:text-white disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-strong";
  return (
    <span
      role="group"
      aria-label={label}
      className="inline-flex items-stretch rounded-full shadow-[inset_0_0_0_1.5px_var(--tone-strong)]"
    >
      <button
        type="button"
        className={button}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        aria-label={`Fewer ${label.toLowerCase()}`}
      >
        <MinusIcon />
      </button>
      <output
        aria-live="polite"
        className="flex min-w-9 items-center justify-center text-[1.25rem] font-semibold text-strong tabular-nums"
      >
        {value}
      </output>
      <button
        type="button"
        className={button}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        aria-label={`More ${label.toLowerCase()}`}
      >
        <PlusIcon />
      </button>
    </span>
  );
}
