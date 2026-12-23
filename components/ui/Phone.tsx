import type { ReactNode } from "react";

/**
 * A phone with something on its screen. `className` can turn it (phone-turned), cut its top half off
 * (phone-cut), or set its width ([--phone:27rem]). Styles: app/styles/parts.css.
 */
export default function Phone({
  children,
  caption,
  className = "",
}: {
  children: ReactNode;
  caption?: ReactNode;
  className?: string;
}) {
  return (
    <figure className={`phone ${className}`}>
      <div className="phone-body">
        <div className="phone-screen">{children}</div>
      </div>
      {caption ? <figcaption className="type-small mt-7 text-quiet">{caption}</figcaption> : null}
    </figure>
  );
}
