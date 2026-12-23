"use client";

import { useOpenState } from "@/lib/hours";

/** "Open now, until 6pm", by Denver time. Takes no space until the browser knows. */
export default function OpenNow({ className = "" }: { className?: string }) {
  const state = useOpenState();
  if (!state) return null;
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span
        aria-hidden="true"
        className={`h-2.5 w-2.5 shrink-0 rounded-full ${state.open ? "bg-tape in-[.on-tape]:bg-black" : "shadow-[inset_0_0_0_2px_currentColor]"}`}
      />
      {state.label}
    </span>
  );
}
