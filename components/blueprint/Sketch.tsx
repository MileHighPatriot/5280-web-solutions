import type { ReactNode } from "react";
import LivePoster from "@/components/live/LivePoster";
import type { Block, BlueprintPreset } from "@/data/blueprint";
import { curly } from "@/lib/text";

/** Where a photo goes. */
const Photo = ({ children, className = "" }: { children?: ReactNode; className?: string }) => (
  <span className={`bp-photo ${className}`}>{children ? <span>{children}</span> : null}</span>
);
const Line = ({ w = 100 }: { w?: number }) => <span className="bp-line" style={{ width: `${w}%` }} />;
const Box = ({ children, solid = false }: { children?: ReactNode; solid?: boolean }) => (
  <span className="bp-box" data-solid={solid || undefined}>
    {children}
  </span>
);
const times = <T,>(count: number, draw: (i: number) => T) => Array.from({ length: count }, (_, i) => draw(i));

/** A small line drawing of what goes in a section. The words around it say what it is. */
export default function Sketch({ block }: { block: Block }): ReactNode {
  const { items = [], rows = [], button } = block;
  switch (block.variant) {
    case "rows":
      return (
        <span className="bp-rows">
          {rows.map(([label, value]) => (
            <span key={label}>
              <span>{label}</span>
              <span>{value === "✓" ? "Yes" : value}</span>
            </span>
          ))}
        </span>
      );
    case "cards":
      return (
        <span className="bp-even">
          {items.map((item) => (
            <Box key={item}>{item}</Box>
          ))}
        </span>
      );
    case "media":
      return <Photo className="bp-wide">{button ?? "Video"}</Photo>;
    case "bars":
      return (
        <span className="bp-lines">
          <Line />
          <Line w={82} />
          <Line w={61} />
        </span>
      );
    case "chips":
    case "slots":
      return (
        <span className="bp-flow">
          {items.map((item, i) => (
            <Box key={item} solid={i === 1}>
              {item}
            </Box>
          ))}
        </span>
      );
    case "form":
      return (
        <span className="bp-form-line">
          {items.map((item) => (
            <Box key={item}>{item}</Box>
          ))}
          <Box solid>{button}</Box>
        </span>
      );
    case "email":
      return (
        <span className="bp-form-line">
          <Box>Email</Box>
          <Box solid>Join</Box>
        </span>
      );
    case "gallery":
    case "social":
      return (
        <span className="bp-even">
          {times(4, (i) => (
            <Photo key={i} className="bp-tall" />
          ))}
        </span>
      );
    case "map":
      return (
        <span className="bp-map">
          <svg viewBox="0 0 160 36" preserveAspectRatio="none">
            <path d="M0 25h160M38 0v36M118 0v36M0 9h38M118 14h42M66 36 96 0" />
          </svg>
          <svg viewBox="0 0 14 20" className="bp-map-pin">
            <path d="M7 19S1 12 1 7a6 6 0 1 1 12 0c0 5-6 12-6 12Z" />
          </svg>
        </span>
      );
    case "quotes":
      return (
        <span className="bp-lines">
          <svg viewBox="0 0 110 20" className="bp-stars">
            {times(5, (i) => (
              <path
                key={i}
                transform={`translate(${i * 22} 0)`}
                d="m10 2 2.4 5.3 5.8.6-4.3 3.9 1.2 5.7L10 14.6l-5.1 2.9 1.2-5.7L1.8 7.9l5.8-.6Z"
              />
            ))}
          </svg>
          <Line />
          <Line w={68} />
        </span>
      );
    case "faq":
      return (
        <span className="bp-rows">
          {times(2, (i) => (
            <span key={i}>
              <span>Question</span>
              <span>+</span>
            </span>
          ))}
        </span>
      );
    case "team":
      return (
        <span className="bp-even bp-faces">
          {times(3, (i) => (
            <span key={i}>
              <span className="bp-face" />
              <Line w={64} />
            </span>
          ))}
        </span>
      );
    case "callout":
    case "banner":
      return (
        <span className="bp-flow">
          <Box solid>{button}</Box>
        </span>
      );
    case "products":
      return (
        <span className="bp-even">
          {times(3, (i) => (
            <span key={i} className="bp-lines">
              <Photo className="bp-tall" />
              <Line w={72} />
            </span>
          ))}
        </span>
      );
    case "stats":
      return (
        <span className="bp-flow bp-stats">
          {rows.map(([value, label]) => (
            <span key={label}>
              <b>{value}</b> {label}
            </span>
          ))}
        </span>
      );
    case "steps":
      return (
        <span className="bp-steps">
          {items.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </span>
      );
    case "logos":
      return (
        <span className="bp-even">
          {items.map((item, i) => (
            <Box key={i}>{item}</Box>
          ))}
        </span>
      );
    case "compare":
      return (
        <span className="bp-even bp-joined">
          <Photo className="bp-wide">Before</Photo>
          <Photo className="bp-wide">After</Photo>
        </span>
      );
    case "chat":
      return (
        <span className="bp-lines bp-talk">
          <Box>Are you open Saturday?</Box>
          <Box solid>We are!</Box>
        </span>
      );
    case "calendar":
      return (
        <span className="bp-days">
          {times(14, (i) => (
            <span key={i} data-solid={i === 3 || i === 9 || undefined} />
          ))}
        </span>
      );
    case "split":
      return (
        <span className="bp-even">
          <Photo className="bp-wide" />
          <span className="bp-lines">
            <Line />
            <Line w={82} />
            <Line w={55} />
          </span>
        </span>
      );
  }
}

/** The parts every plan has: the menu, the first screen, and the footer. */
export function MenuDrawing({ name, preset }: { name: string; preset: BlueprintPreset }) {
  return (
    <span className="bp-menu">
      <b>{name}</b>
      <span className="bp-menu-links">
        {preset.nav.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </span>
      <Box solid>{preset.ctas[0]}</Box>
    </span>
  );
}

export function HeroDrawing({ preset, town }: { preset: BlueprintPreset; town: string }) {
  return (
    <span className="bp-hero">
      <span className="bp-hero-words">
        <span className="bp-headline">{curly(preset.headline.replace("{town}", town))}</span>
        <span className="bp-flow">
          <Box solid>{preset.ctas[0]}</Box>
          <Box>{curly(preset.ctas[1])}</Box>
        </span>
      </span>
      <span className="bp-photo bp-hero-photo" data-live={preset.slug}>
        <LivePoster type={preset.slug} />
      </span>
    </span>
  );
}

export const FooterDrawing = () => <span className="bp-footer">Footer: hours, contact, and social links</span>;
