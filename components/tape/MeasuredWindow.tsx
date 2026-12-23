import type { CSSProperties, ReactNode } from "react";
import { Blade, Case, Hook } from "@/components/tape/Tape";

/** Screen sizes in inches of tape, at 16px to the inch: 390, 768, 1024 and 1280px. */
export const PHONE = 24.375;
export const DESKTOP = 80;
export const devices = [
  { at: PHONE, name: "Phone" },
  { at: 48, name: "Tablet" },
  { at: 64, name: "Laptop" },
  { at: DESKTOP, name: "Desktop" },
];

export const deviceAt = (inches: number) => devices.findLast((device) => inches >= device.at - 0.05) ?? devices[0];

/**
 * A browser window standing on a tape measure that reads how wide it is. `inches` sets the width;
 * leave it out and the stylesheet decides (see .stage in app/styles/stage.css). Goes inside an
 * element with the class `stage`.
 */
export default function MeasuredWindow({
  domain,
  label,
  inches,
  slider,
  children,
}: {
  domain: string;
  /** What a screen reader should say the window shows. */
  label: string;
  inches?: number;
  /** A range input to lay over the tape, if visitors can pull it. */
  slider?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="stage-pull" style={inches === undefined ? undefined : ({ "--len": inches } as CSSProperties)}>
      <div className="stage-window" role="img" aria-label={label}>
        <div className="window-bar" aria-hidden="true">
          <span>{domain}</span>
        </div>
        <div className="stage-screen lv-screen">{children}</div>
      </div>
      {slider}
      <StageTape />
    </div>
  );
}

/** The tape itself. Give it a span to read that off instead: where it starts and how wide it is, in inches. */
export function StageTape({ span }: { span?: { at: number; wide: number } }) {
  return (
    <div className="stage-tape" aria-hidden="true">
      <Hook />
      <Blade max={DESKTOP} />
      {span ? <span className="stage-span" style={{ "--at": span.at, "--wide": span.wide } as CSSProperties} /> : null}
      <Case>
        {span ? (
          <span className="stage-reading">{span.wide} in</span>
        ) : (
          <span className="stage-device">
            {devices.map((device) => (
              <span key={device.name}>{device.name}</span>
            ))}
          </span>
        )}
        <span className="stage-brand">5280</span>
      </Case>
    </div>
  );
}
