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
    "flex h-11 w-11 items-center justify-center text-black transition-colors duration-150 hover:bg-tape disabled:opacity-35 disabled:hover:bg-transparent";
  return (
    <span
      role="group"
      aria-label={label}
      className="inline-flex items-stretch rounded-sm shadow-[inset_0_0_0_2px_#000]"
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
        className="type-num flex min-w-11 items-center justify-center text-[1.65rem] leading-none text-black"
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
