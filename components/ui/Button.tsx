import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "black" | "outline" | "outline-white";

/* Flat fills, square-ish corners. Hover inverts, so the change is plain without any movement. */
const variants: Record<Variant, string> = {
  primary: "bg-tape text-black hover:bg-black hover:text-white",
  /** For yellow panels. */
  black: "bg-black text-white hover:bg-white hover:text-black",
  outline: "text-black shadow-[inset_0_0_0_2px_#000] hover:bg-black hover:text-white",
  "outline-white": "text-white shadow-[inset_0_0_0_2px_#fff] hover:bg-white hover:text-black",
};

const sizes = {
  md: "min-h-12 px-5 text-[1rem]",
  lg: "min-h-14 px-6 text-[1.0625rem]",
};

export function buttonClass(variant: Variant = "primary", size: keyof typeof sizes = "lg", className = "") {
  return `inline-flex items-center justify-center gap-2.5 rounded-sm py-2.5 text-center leading-tight font-semibold transition-colors duration-150 ${sizes[size]} ${variants[variant]} ${className}`;
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: keyof typeof sizes;
  className?: string;
};

export default function Button({ href, children, variant, size, className }: ButtonProps) {
  const classes = buttonClass(variant, size, className);
  return href.startsWith("/") ? (
    <Link href={href} className={classes}>
      {children}
    </Link>
  ) : (
    <a href={href} className={classes}>
      {children}
    </a>
  );
}
