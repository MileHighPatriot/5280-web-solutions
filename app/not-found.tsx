import type { Metadata } from "next";
import Button from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="lost on-chalk bg-chalk text-white">
      <div className="wrap lost-grid">
        <div className="lost-words">
          <h1 className="type-1 max-w-[9ch]">This page is above the tree line.</h1>
          <p className="type-lede mt-7 max-w-[36ch]">
            The page you&rsquo;re looking for has moved or never existed. Let&rsquo;s get you back to base camp.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/">Back to home</Button>
            <Button href="/pricing/" variant="outline-white">
              See pricing
            </Button>
          </div>
        </div>
        <Mountain />
      </div>
    </section>
  );
}

const ground = 740;
/** Where an elevation is drawn. Home is at 5,280 feet, on the ground; 12.5 feet to the unit. */
const at = (feet: number) => ground - (feet - 5280) * 0.08;
const treeLine = at(11500);

/** Spruces: where each one's trunk meets the slope, and how tall it is. */
const trees = [
  [40, 736, 74],
  [84, 740, 96],
  [128, 734, 62],
  [150, 668, 70],
  [196, 700, 92],
  [214, 588, 60],
  [250, 640, 80],
  [262, 520, 52],
  [306, 566, 70],
  [300, 724, 88],
  [322, 456, 46],
  [352, 640, 84],
  [364, 500, 58],
  [366, 392, 38],
  [404, 706, 78],
  [408, 424, 46],
  [420, 560, 68],
  [440, 340, 30],
  [462, 470, 52],
  [474, 640, 82],
  [486, 378, 36],
  [520, 540, 62],
  [530, 428, 44],
  [546, 716, 90],
  [566, 332, 28],
  [578, 610, 72],
  [586, 482, 50],
  [606, 392, 36],
];

/** The page you wanted, up past the last trees, and a tape run up the mountain to show how far. */
function Mountain() {
  return (
    <svg viewBox="0 0 760 740" aria-hidden="true" className="lost-scene">
      <path
        d="M0 740 176 566 262 470 330 402 428 246 498 122 560 196 640 262 760 420 960 512 1200 566 1700 640V740Z"
        className="lost-rock"
      />
      <path d="M498 122 560 196l22 18-26 26-18-24-22 34-24-30-26 28-14-14-22 28-14-16Z" fill="#fff" />
      {trees.map(([x, y, size]) => (
        <path
          key={`${x} ${y}`}
          d={`M${x} ${y - size}l${size * 0.26} ${size * 0.86}h${size * -0.2}v${size * 0.14}h${size * -0.12}v${size * -0.14}h${size * -0.2}Z`}
          className="lost-tree"
        />
      ))}

      <path d={`M0 ${treeLine}H640`} className="lost-line" />
      <text x="0" y={treeLine - 14}>
        Tree line
      </text>

      <g className="lost-page">
        <rect x="150" y="24" width="224" height="150" rx="10" />
        <path d="M150 54h224" />
        <text x="262" y="138" textAnchor="middle">
          404
        </text>
      </g>

      <g className="lost-blade">
        <path d={`M640 24h92V${ground}h-92Z`} fill="var(--color-tape)" />
        <path d="M634 16h104v10H634Z" fill="#b7b9b2" />
        {Array.from({ length: 87 }, (_, i) => 5300 + i * 100).map((feet) => {
          const long = feet % 500 === 0 ? 11 : 7;
          return <path key={feet} d={`M640 ${at(feet)}h${long}M732 ${at(feet)}h${-long}`} className="lost-tick" />;
        })}
        {[7, 8, 9, 10, 11, 12, 13].map((thousand) => (
          <text key={thousand} x="686" y={at(thousand * 1000) + 10} textAnchor="middle">
            {thousand},000
          </text>
        ))}
        <path d={`M640 ${treeLine - 17}h92v34h-92Z`} fill="var(--color-stud)" />
        <text x="686" y={treeLine + 10} textAnchor="middle" className="lost-stud">
          11,500
        </text>
      </g>

      <path d="M618 660q0-24 24-24h88q30 0 30 30v66q0 8-8 8H626q-8 0-8-8Z" />
      <path d="M628 664q0-18 18-18h80q24 0 24 24v48q0 6-6 6H634q-6 0-6-6Z" fill="var(--color-tape)" />
      <text x="689" y="682" textAnchor="middle" className="lost-home">
        Home
      </text>
      <text x="689" y="712" textAnchor="middle" className="lost-home">
        5,280 ft
      </text>
    </svg>
  );
}
