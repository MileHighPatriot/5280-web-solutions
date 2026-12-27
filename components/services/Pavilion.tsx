"use client";

import Image from "next/image";
import { useState } from "react";
import { wake } from "@/lib/motion";
import { choice, roofs } from "@/lib/pavilion";

/** A pavilion on the table of samples. The picture stays if this device can't draw it live. */
export function PavilionModel() {
  return (
    <div className="pavilion">
      <Image src="/made/pavilion.webp" alt="" fill sizes="(min-width: 54rem) 36rem, 70vw" className="object-contain" />
      <canvas />
    </div>
  );
}

/** The short, fixed list of choices, and a way to turn it without dragging. Only there once it's drawn live. */
export function PavilionChoices() {
  const [picked, setPicked] = useState(0);
  return (
    <div className="only-live mt-7 flex flex-wrap items-end gap-x-6 gap-y-4">
      <fieldset>
        <legend className="type-small text-quiet">Try a roof</legend>
        <div className="choices mt-2">
          {roofs.map(({ name }, i) => (
            <label key={name}>
              <input
                type="radio"
                name="roof"
                checked={picked === i}
                onChange={() => {
                  setPicked(i);
                  choice.roof = i;
                  wake();
                }}
                className="pick-input"
              />
              <span>{name}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <button
        type="button"
        className="link min-h-11 cursor-pointer font-semibold"
        onClick={() => {
          choice.push = 200;
          wake();
        }}
      >
        Turn it around
      </button>
    </div>
  );
}
