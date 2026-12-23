"use client";

import type { ReactNode } from "react";
import Sketch, { FooterDrawing, HeroDrawing, MenuDrawing } from "@/components/blueprint/Sketch";
import { ChevronIcon, CloseIcon } from "@/components/ui/icons";
import type { Block, BlueprintPreset } from "@/data/blueprint";

/** The same plan on a phone, laid out the way a phone would show it: one section after another. */
export default function PlanList({
  sections,
  preset,
  name,
  town,
  delays,
  onStep,
  onRemove,
}: {
  /** In reading order. */
  sections: Block[];
  preset: BlueprintPreset;
  name: string;
  town: string;
  delays: Map<string, number>;
  onStep: (id: string, direction: -1 | 1) => void;
  onRemove: (id: string) => void;
}) {
  return (
    <div className="bp-list">
      <div className="bp-fixed">
        <MenuDrawing name={name} preset={preset} />
      </div>
      <div className="bp-fixed">
        <HeroDrawing preset={preset} town={town} />
      </div>
      <ol aria-label="Home page sections, in order">
        {sections.map((block, i) => (
          <li
            key={block.id}
            className="bp-part"
            data-row={block.id}
            style={{ animationDelay: `${delays.get(block.id) ?? 0}ms` }}
          >
            <p className="bp-title">
              <span className="bp-num">{i + 1}</span>
              <span>{block.tag}</span>
            </p>
            <div className="bp-row-buttons">
              <RowButton
                label={`Move ${block.tag} up`}
                act="up"
                disabled={i === 0}
                onClick={() => onStep(block.id, -1)}
              >
                <ChevronIcon className="h-5 w-5 rotate-180" />
              </RowButton>
              <RowButton
                label={`Move ${block.tag} down`}
                act="down"
                disabled={i === sections.length - 1}
                onClick={() => onStep(block.id, 1)}
              >
                <ChevronIcon className="h-5 w-5" />
              </RowButton>
              <RowButton label={`Remove ${block.tag}`} act="remove" onClick={() => onRemove(block.id)}>
                <CloseIcon className="h-5 w-5" />
              </RowButton>
            </div>
            <p className="bp-legend">{block.legend}</p>
            <div className="bp-sketch" aria-hidden="true">
              <Sketch block={block} />
            </div>
          </li>
        ))}
      </ol>
      <div className="bp-fixed">
        <FooterDrawing />
      </div>
    </div>
  );
}

function RowButton({
  label,
  act,
  disabled,
  onClick,
  children,
}: {
  label: string;
  act: "up" | "down" | "remove";
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button type="button" aria-label={label} data-act={act} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
