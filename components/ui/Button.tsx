import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "ink" | "outline";

/** The main thing to do is blue by day and white against the sky. The rest take the colour of the room. Styles: parts.css. */
const variants: Record<Variant, string> = {
  primary: "btn-primary",
  ink: "btn-ink",
  outline: "btn-outline",
};

const sizes = {
  md: "min-h-11 px-5 text-[0.9375rem]",
  lg: "min-h-14 px-7 text-[1.0625rem]",
};

export function buttonClass(variant: Variant = "primary", size: keyof typeof sizes = "lg", className = "") {
  return `btn inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full py-2.5 text-center leading-tight font-semibold ${sizes[size]} ${variants[variant]} ${className}`;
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
