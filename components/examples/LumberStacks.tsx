"use client";

import { type CSSProperties, useEffect, useRef } from "react";
import TurnButtons from "@/components/stage/TurnButtons";
import { asset } from "@/lib/asset";
import { turnByHand } from "@/lib/turn";

/** One line of a quote, as a layer of the stack. */
export type Layer = {
  name: string;
  /** Thin sheets, the skids it all sits on, or boards. */
  kind: "boards" | "sheets" | "skids";
  /** What they quoted for it, and what was left out, in dollars. */
  quoted: number;
  missing: number;
  /** They priced a different product. */
  other: boolean;
};

export type Stack = { name: string; total: string; layers: Layer[] };

/** A layer is never so thin that it can't be seen, whatever it costs. */
const THIN = 0.03;

/**
 * The three quotes as three stacks of lumber, a layer for each line, as thick as it costs. What a supplier
 * left out is a gap, until the quotes are made equal and it's filled. They turn together, by hand. The table
 * under them says all of it in words. Styles: app/styles/tools.css.
 */
export default function LumberStacks({
  stacks,
  equal,
  picked,
}: {
  stacks: Stack[];
  equal: boolean;
  /** The line that's pulled out of the stacks. */
  picked: number | null;
}) {
  const root = useRef<HTMLDivElement>(null);
  const most = Math.max(...stacks.map(({ layers }) => layers.reduce((sum, it) => sum + it.quoted + it.missing, 0)));

  useEffect(() => {
    const el = root.current!;
    const stop = turnByHand(el, { handle: el.querySelector<HTMLElement>(".lum-yard")!, most: [34, 10], pull: 0.24 });
    for (const face of ["ends", "side", "top"]) {
      el.style.setProperty(`--${face}`, `url("${asset(`/examples/stack/${face}.webp`)}")`);
    }
    return stop;
  }, []);

  return (
    <div ref={root} className="lum night" data-equal={equal || undefined}>
      <div className="lum-yard" aria-hidden="true">
        {stacks.map(({ name, total, layers }, i) => {
          let up = 0;
          // From the ground up, so the first line in the table is on top.
          const pieces = layers
            .map((layer, line) => ({ ...layer, line }))
            .reverse()
            .flatMap(({ line, kind, quoted, missing, other }) =>
              [
                { cost: quoted, gone: false },
                { cost: missing, gone: true },
              ].flatMap(({ cost, gone }) => {
                if (!cost) return [];
                const tall = Math.max(cost / most, THIN);
                const piece = { line, kind, gone, other, tall, up };
                up += tall;
                return [piece];
              }),
            );
          return (
            <div key={name} className="lum-spot" style={{ "--i": i } as CSSProperties}>
              <p>
                <b>{name}</b>
                {total}
              </p>
              <div className="lum-stack">
                <i />
                {pieces.map(({ line, kind, gone, other, tall, up: at }, n) => (
                  <div
                    key={`${line}${gone}`}
                    className="lum-layer"
                    data-kind={kind}
                    data-gone={gone || undefined}
                    data-other={other || undefined}
                    data-out={picked === line || undefined}
                    data-top={n === pieces.length - 1 || undefined}
                    style={{ "--h": tall.toFixed(4), "--y": at.toFixed(4), "--n": n } as CSSProperties}
                  >
                    {gone ? (
                      <div className="lum-ghost">
                        <i />
                        <i />
                        <i />
                        <i />
                      </div>
                    ) : null}
                    <div>
                      <i />
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div className="lum-say">
        <p>Pick a line below and it slides out of all three stacks.</p>
        <TurnButtons what="Turn the stacks" />
      </div>
    </div>
  );
}
