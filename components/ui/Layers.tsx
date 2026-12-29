import type { CSSProperties } from "react";

/**
 * A site as a stack of glass sheets, one for each thing that goes into it. They come down one at a
 * time as you scroll through the section it's in, which needs the class "laying". Decoration, so it's
 * hidden from screen readers. Styles: app/styles/moments.css.
 */
export default function Layers({ count, className = "" }: { count: number; className?: string }) {
  return (
    <div aria-hidden="true" className={`layers ${className}`} style={{ "--count": count } as CSSProperties}>
      {Array.from({ length: count }, (_, i) => (
        <i key={i} data-kind={i % 4} style={{ "--n": i } as CSSProperties} />
      ))}
    </div>
  );
}
