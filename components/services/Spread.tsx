import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import ExampleLink from "@/components/examples/ExampleLink";
import Planned from "@/components/Planned";
import Chain from "@/components/services/Chain";
import { PavilionChoices, PavilionModel } from "@/components/services/Pavilion";
import SpreadStarter from "@/components/services/SpreadStarter";
import Sides from "@/components/stage/Sides";
import Keep from "@/components/ui/Keep";
import { lineBrief, linePays, linePrice, linesFor, priceSplit } from "@/data/pricing";
import { shown } from "@/data/samples";
import { otherServices, serviceGroups, type ServiceId } from "@/data/services";
import { curly } from "@/lib/text";

type Thing = {
  /** Where its middle is on the table, across and down, in hundredths of the stage. */
  at: [x: number, y: number];
  /** Across and down. */
  size: [w: number, h: number];
  /** How it's turned, in degrees. */
  turn: number;
  /** It stands on the table; the rest lie flat. */
  stands?: boolean;
  /** It's drawn in 3D, and can be turned by hand. */
  model?: boolean;
  art: ReactNode;
};

const Picture = ({ src, className = "object-cover" }: { src: string; className?: string }) => (
  <Image src={`/made/${src}`} alt="" fill sizes="(min-width: 54rem) 30rem, 60vw" className={className} />
);

/** One for each service in `otherServices` (data/services.ts), by its id. */
const things: Partial<Record<ServiceId, Thing>> = {
  estimators: {
    at: [0, 0],
    size: [54, 38],
    turn: -5,
    art: (
      <div className="thing-face bg-[#101114] p-[2.4%] [--deep:calc(var(--u)*1.6)] [--side:#3d414c]">
        <Sides />
        <div className="thing-screen rounded-[calc(var(--u)*0.7)]">
          <Picture src="estimator.webp" />
        </div>
      </div>
    ),
  },
  configurators: { at: [74, 2], size: [58, 47], turn: -8, model: true, art: <PavilionModel /> },
  "case-studies": {
    at: [138, 4],
    size: [40, 52],
    turn: -4,
    art: (
      <div className="thing-face [--deep:calc(var(--u)*0.6)] [--side:#a9bdec]">
        <Sides />
        <Picture src="profile.webp" />
      </div>
    ),
  },
  "marketing-packages": {
    at: [142, 80],
    size: [58, 46],
    turn: 4,
    art: (
      <>
        {[
          { src: "post.webp", x: 5, y: 0, w: 22, h: 27.5, turn: -4 },
          { src: "sales-sheet.webp", x: 30, y: 0, w: 27, h: 34.9, turn: 6 },
          { src: "case-study.webp", x: 0, y: 21, w: 39, h: 25, turn: -3 },
        ].map(({ src, x, y, w, h, turn }, i) => (
          <div
            key={src}
            className="thing-face [--deep:calc(var(--u)*0.6)] [--side:#a9a294]"
            style={{
              inset: `calc(var(--u) * ${y}) auto auto calc(var(--u) * ${x})`,
              width: `calc(var(--u) * ${w})`,
              height: `calc(var(--u) * ${h})`,
              transform: `translateZ(calc(var(--u) * ${i * 2.2})) rotateZ(${turn}deg)`,
            }}
          >
            <Sides />
            <Picture src={src} />
          </div>
        ))}
      </>
    ),
  },
  "lumber-comparison": {
    at: [72, 78],
    size: [54, 42],
    turn: -6,
    art: (
      <div className="thing-face [--deep:calc(var(--u)*0.5)] [--side:#cfc8b9]">
        <Sides />
        <Picture src="lumber.webp" />
      </div>
    ),
  },
  automation: { at: [0, 82], size: [62, 22], turn: 3, art: <Chain /> },
  "custom-software": {
    at: [4, 152],
    size: [60, 38],
    turn: 0,
    stands: true,
    art: (
      <div className="thing-face bg-[#101114] p-[1.6%] [--deep:calc(var(--u)*1.4)] [--side:#3d414c]">
        <Sides />
        <div className="thing-screen rounded-[calc(var(--u)*0.6)]">
          <Picture src="board.webp" />
        </div>
      </div>
    ),
  },
};

/**
 * Everything besides websites: seven services in a list, and a table with a sample of each. The view
 * moves over the table as you read down, and whatever you're reading about lifts up to face you.
 * Movement: lib/spread.ts. Styles: app/styles/spread.css.
 */
export default function Spread({ children, after }: { children: ReactNode; after: ReactNode }) {
  return (
    <div className="spread">
      <div className="spread-stage" aria-hidden="true">
        <div className="spread-table">
          {otherServices.map(({ id }) => {
            const { at, size, turn, stands, model, art } = things[id]!;
            return (
              <div
                key={id}
                className="thing"
                data-stands={stands}
                data-model={model}
                style={
                  {
                    "--x": at[0],
                    "--y": at[1],
                    "--w": size[0],
                    "--h": size[1],
                    "--turn": `${turn}deg`,
                  } as CSSProperties
                }
              >
                <div className="thing-shadow" />
                <div className="thing-body">{art}</div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="spread-list">
        {children}
        {serviceGroups.map((group) => (
          <section key={group.title} aria-labelledby={`${group.items[0].id}-group`}>
            <h3 id={`${group.items[0].id}-group`} className="type-lede text-quiet">
              {group.title}
            </h3>
            <ul>
              {group.items.map((service) => (
                <li key={service.id} id={service.id}>
                  <h4 className="type-2">{service.name}</h4>
                  <Planned when={service.status === "planned"} className="mt-2 block" />
                  <p className="type-body mt-4">{curly(service.body)}</p>
                  {service.scope ? <p className="type-body mt-3 text-quiet">{curly(service.scope)}</p> : null}
                  {service.product ? <p className="type-body mt-3">{curly(service.product.line)}</p> : null}
                  <ul className="type-body mt-4 grid gap-1">
                    {linesFor(service.id).map((line) => {
                      const both = line.min !== undefined && line.monthly;
                      return (
                        <li key={line.id}>
                          {line.name}:{" "}
                          <strong className="font-semibold">
                            <Keep>{both ? lineBrief(line) : priceSplit(line) || linePrice(line)}</Keep>
                          </strong>
                          {both ? "" : `${line.ends ? "," : ""} ${linePays(line)}`}
                          <Planned when={line.planned} className="ml-1.5" />
                        </li>
                      );
                    })}
                  </ul>
                  <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                    <Link href={`/contact/?plan=${service.id}#request`} className="link type-body font-semibold">
                      {service.status === "planned" ? "Ask about it" : "Get started"}
                      <span className="sr-only">: {service.name}</span>
                    </Link>
                    <ExampleLink of={service.id} className="type-body" />
                  </p>
                  {service.id === "configurators" ? <PavilionChoices /> : null}
                  <p className="type-small mt-3 text-quiet">
                    <Keep>{`Shown: ${shown[service.id]}.`}</Keep>
                    {service.id === "configurators" ? <span className="only-live"> Drag it to turn it.</span> : null}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {after}
      </div>
      <SpreadStarter />
    </div>
  );
}
