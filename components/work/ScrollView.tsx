"use client";

import { type ReactNode, useSyncExternalStore } from "react";
import { useMedia } from "@/lib/media";

const never = () => () => {};

/**
 * A window onto a page taller than itself. Usually the page moves inside it as you scroll. With
 * reduced motion, or in a browser that can't do that, the window scrolls on its own instead, and
 * then the keyboard has to be able to reach it. The same two conditions are in app/styles/work.css.
 */
export default function ScrollView({
  label,
  role = "group",
  children,
}: {
  label: string;
  role?: "group" | "img";
  children: ReactNode;
}) {
  const still = useMedia("(prefers-reduced-motion: reduce)");
  const moves = useSyncExternalStore(
    never,
    () => CSS.supports("animation-timeline: view()"),
    () => true,
  );
  return (
    <div className="show-view" role={role} aria-label={label} tabIndex={still || !moves ? 0 : undefined}>
      {children}
    </div>
  );
}
