import { useId } from "react";

/**
 * The moonlit-mountain pieces the whole site is dressed in, drawn in CSS and SVG so they stay
 * sharp, weigh almost nothing, and recolour with the theme tokens. All of them are decorative
 * (hidden from screen readers) and expect a `relative isolate overflow-hidden` parent.
 * The styles, and the motion that is switched off under reduced motion, live under "Scenery"
 * in app/globals.css.
 *
 * - Stars:    a night sky that thins out toward the horizon; a few stars twinkle
 * - Moon:     a pale gold disc with a halo that slowly breathes (size it with a text-* class)
 * - Mist:     soft bands drifting across the tree line
 * - Range:    a far ridge and a snow-capped peak, lit from the right where the moon sits
 * - Treeline: a row of pines along a section's bottom edge, in the next section's colour
 * - Lake:     still water with the moon's path of light rippling on it
 */

export function Stars({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`stars ${className}`} />;
}

export function Moon({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`moon ${className}`} />;
}

export function Mist({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`mist ${className}`} />;
}

/**
 * `className` sets the height and the colour, e.g. "h-14 bg-navy-ink". With `far`, a taller row
 * in pine green stands behind it, the way the forest in the hero photo catches the moonlight.
 */
export function Treeline({ className = "", far = false }: { className?: string; far?: boolean }) {
  return (
    <>
      {far ? (
        <div aria-hidden="true" className={`treeline treeline-far ${className} !bg-pine origin-bottom scale-y-[1.3]`} />
      ) : null}
      <div aria-hidden="true" className={`treeline ${className}`} />
    </>
  );
}

const FAR =
  "M0 262 L70 246 150 256 240 222 320 240 410 206 500 230 590 196 680 224 780 184 860 212 960 190 1060 216 1180 178 1280 204 1360 186 1440 200 V330 H0 Z";
const PEAK =
  "M560 330 L690 262 760 276 850 204 900 220 1040 44 1092 116 1132 100 1206 176 1262 154 1344 220 1440 244 V330 Z";

/**
 * The range keeps its proportions at every width instead of stretching: it is anchored to the
 * bottom right, where the peak is, and wider screens simply show more of the ridge to the left.
 */
export function Range({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 1440 330"
      aria-hidden="true"
      className={`pointer-events-none absolute right-0 bottom-0 h-auto w-[max(100%,40rem)] max-w-none sm:w-[max(100%,52rem)] ${className}`}
    >
      <defs>
        <linearGradient id={`${id}-far`} x1="0" y1="170" x2="0" y2="330" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1d3d5e" />
          <stop offset="1" stopColor="#0b2038" />
        </linearGradient>
        <linearGradient id={`${id}-peak`} x1="0" y1="40" x2="0" y2="330" gradientUnits="userSpaceOnUse">
          <stop stopColor="#365a80" />
          <stop offset="0.55" stopColor="#142d49" />
          <stop offset="1" stopColor="#081828" />
        </linearGradient>
      </defs>
      <path d={FAR} fill={`url(#${id}-far)`} opacity="0.75" />
      <path d={PEAK} fill={`url(#${id}-peak)`} />
      {/* Snow: bright on the moon side, blue in the shade. */}
      <path d="M1040 44 1092 116 1076 108 1064 146 1048 100 1036 138 1028 82Z" fill="#e9f0f8" opacity="0.92" />
      <path d="M1040 44 1028 82 1012 124 1002 104 982 140 1006 92Z" fill="#8eabca" opacity="0.5" />
      <path d="M1132 100 1166 136 1146 130 1136 152 1120 114Z" fill="#dbe6f2" opacity="0.7" />
      <path d="M850 204 872 211 862 226 848 216 836 232Z" fill="#a9c0d9" opacity="0.5" />
      <path d="M1262 154 1290 177 1270 176 1260 190 1250 166Z" fill="#c4d4e6" opacity="0.6" />
    </svg>
  );
}

/**
 * Water under the range. `moonAt` is a Tailwind position class for the path of light, matching
 * wherever the Moon sits above it (e.g. "right-[14%]").
 */
export function Lake({ className = "", moonAt = "right-[14%]" }: { className?: string; moonAt?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`lake pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden ${className}`}
    >
      <span className={`moonpath ${moonAt}`} />
    </div>
  );
}
