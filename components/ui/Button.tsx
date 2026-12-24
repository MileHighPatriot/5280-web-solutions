import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "ink" | "outline";

/** Blue is for the main thing to do. `outline` takes the colour of whichever room it's in. */
const variants: Record<Variant, string> = {
  primary: "bg-blue text-white hover:bg-blue-deep",
  ink: "bg-ink text-paper hover:bg-blue",
  outline: "text-strong shadow-[inset_0_0_0_1.5px_var(--tone-strong)] hover:bg-strong hover:text-ground",
};

const sizes = {
  md: "min-h-11 px-5 text-[0.9375rem]",
  lg: "min-h-14 px-7 text-[1.0625rem]",
};

export function buttonClass(variant: Variant = "primary", size: keyof typeof sizes = "lg", className = "") {
  return `inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full py-2.5 text-center leading-tight font-semibold transition-colors duration-150 ${sizes[size]} ${variants[variant]} ${className}`;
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
