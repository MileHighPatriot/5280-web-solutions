"use client";

import Link from "next/link";
import { type KeyboardEvent, useState } from "react";
import LiveSite, { presetFor, siteDomain } from "@/components/live/LiveSite";
import MeasuredWindow, { DESKTOP, deviceAt, devices, PHONE } from "@/components/tape/MeasuredWindow";
import { aNoun, blueprintPresets } from "@/data/blueprint";
import { useMedia } from "@/lib/media";
import { setVisitor, useVisitor } from "@/lib/visitor";

/**
 * The hero: a small, real website standing on a tape measure. Pull the tape and the site gets
 * wider, and its layout changes where a real one does. One inch is 16px, so tablets, laptops and
 * desktops land on the red stud marks at 48, 64 and 80 inches. Type a business name and it's
 * their site.
 *
 * CSS does the work from one number, --len, the inches of tape showing (see .stage in
 * app/styles/stage.css). Until someone touches it the stylesheet sets that number: pulled out to a
 * desktop on wide screens, phone size on phones.
 */
export default function Stage() {
  const visitor = useVisitor();
  const wide = useMedia("(min-width: 64rem)", true);
  const [pulled, setPulled] = useState<number | null>(null);
  const inches = pulled ?? (wide ? DESKTOP : PHONE);
  const preset = presetFor(visitor.type);
  const device = deviceAt(inches);
  const shown = visitor.name.trim() || preset.example;

  // Eight to try here. Someone who came from another industry's page keeps theirs.
  const chips = blueprintPresets.filter((option, i) => i < 8 || option === preset);

  const pull = (to: number) => setPulled(Math.min(DESKTOP, Math.max(PHONE, to)));

  // Arrows move an inch, Page Up and Page Down go to the next screen size.
  function onKeyDown(event: KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key];
    if (step) {
      event.preventDefault();
      pull(step > 0 ? Math.floor(inches) + 1 : Math.ceil(inches) - 1);
    } else if (event.key === "PageUp" || event.key === "PageDown") {
      event.preventDefault();
      const next =
        event.key === "PageUp"
          ? devices.find((d) => d.at > inches + 0.05)
          : devices.findLast((d) => d.at < inches - 0.05);
      if (next) pull(next.at);
    }
  }

  return (
    <div className="stage" data-touched={pulled !== null || undefined}>
      <form className="stage-form" onSubmit={(event) => event.preventDefault()}>
        <div className="stage-name">
          <label htmlFor="stage-name">Your business name</label>
          <input
            id="stage-name"
            value={visitor.name}
            onChange={(event) => setVisitor({ name: event.target.value })}
            maxLength={40}
            autoComplete="organization"
            placeholder={preset.example}
          />
        </div>
        <fieldset className="stage-types">
          <legend className="sr-only">Type of business</legend>
          {chips.map((option) => (
            <label key={option.slug}>
              <input
                type="radio"
                name="stage-type"
                value={option.slug}
                checked={preset.slug === option.slug}
                onChange={() => setVisitor({ type: option.slug })}
                className="pick-input"
              />
              <span>{option.chip}</span>
            </label>
          ))}
        </fieldset>
      </form>

      <MeasuredWindow
        domain={siteDomain(shown)}
        label={`Preview: ${aNoun(preset)} website for ${shown}, laid out for a ${device.name.toLowerCase()}`}
        inches={pulled ?? undefined}
        slider={
          <input
            type="range"
            className="stage-range"
            min={PHONE}
            max={DESKTOP}
            step="any"
            value={inches}
            onChange={(event) => pull(Number(event.target.value))}
            onKeyDown={onKeyDown}
            onPointerDown={() => setPulled(inches)}
            aria-label="Screen width"
            aria-valuetext={`${device.name}, ${Math.round(inches * 16)} pixels wide`}
          />
        }
      >
        <LiveSite type={preset.slug} name={visitor.name} town={visitor.town} />
      </MeasuredWindow>

      <div className="stage-notes">
        <p>Slide the tape to see it on other screens. This is a live site, not a picture of one.</p>
        <Link href="/blueprint/" className="link font-semibold">
          Plan what goes on yours
        </Link>
      </div>
    </div>
  );
}
