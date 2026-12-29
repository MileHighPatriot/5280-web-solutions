"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import Sides from "@/components/stage/Sides";
import { leanWithMouse } from "@/lib/lean";
import { isCalm } from "@/lib/motion";
import { turnByHand } from "@/lib/turn";

const towns = ["Longmont", "Aurora", "Castle Rock"];
const others = [
  ["Roofing Company A", "Roof repair and replacement"],
  ["Roofing Company B", "Roof inspections"],
  ["Roofing Company C", "Shingle and metal roofs"],
  ["Roofing Company D", "New roofs and repairs"],
];

/**
 * A search for a roofer in one town, before and after the roofer's site has a page for it. Until it
 * does, your place in the list is a card outside the phone. Then it turns over and drops into line.
 * It shows that once by itself. Dragging turns the phone. Styles: app/styles/phones.css.
 */
export default function TownSearch() {
  const stage = useRef<HTMLElement>(null);
  const showing = useRef(0);
  const [town, setTown] = useState(towns[0]);
  const [hasPage, setHasPage] = useState(false);
  const [touched, setTouched] = useState(false);

  /** From here on it's in the visitor's hands. */
  function take() {
    clearTimeout(showing.current);
    setTouched(true);
  }

  useEffect(() => leanWithMouse(stage.current!), []);
  useEffect(() => {
    const root = stage.current!;
    return turnByHand(root, {
      handle: root.querySelector<HTMLElement>(".find-stage")!,
      most: [42, 0],
      not: "label, input, fieldset",
    });
  }, []);

  useEffect(() => {
    if (isCalm()) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        showing.current = window.setTimeout(() => setHasPage(true), 3000);
      },
      { threshold: 0.4 },
    );
    seen.observe(stage.current!);
    return () => {
      seen.disconnect();
      clearTimeout(showing.current);
    };
  }, []);

  return (
    <figure ref={stage} className="find" data-in={hasPage || undefined}>
      <div className="find-stage">
        <div className="find-phone solid">
          <Sides />
          <div className="town-search day">
            <fieldset>
              <legend className="sr-only">Search in</legend>
              {towns.map((option) => (
                <label key={option}>
                  <input
                    type="radio"
                    name="town"
                    checked={town === option}
                    onChange={() => {
                      take();
                      setTown(option);
                    }}
                    className="pick-input"
                  />
                  <span>{option}</span>
                </label>
              ))}
            </fieldset>
            <p className="town-search-bar">roofer in {town}</p>
            <ul aria-live={touched ? "polite" : "off"}>
              {others.flatMap(([name, work], i) => [
                i === 1 ? (
                  <li key="you" className="find-you" aria-hidden={!hasPage || undefined}>
                    <div className="find-card">
                      <div className="find-in">
                        <strong>Roofing in {town}</strong>
                        <span>Your Roofing Co.</span>
                      </div>
                      <p className="find-out" aria-hidden="true">
                        <b>You&rsquo;re not here.</b> Your site never says {town}, so Google has nothing to match.
                      </p>
                    </div>
                  </li>
                ) : null,
                // A new town deals the list again.
                <li key={`${name} ${town}`} className="find-result" style={{ "--i": i } as CSSProperties}>
                  <strong>{name}</strong>
                  <span>
                    {work}, {town}
                  </span>
                </li>,
              ])}
              {hasPage ? null : (
                <li className="sr-only">
                  You&rsquo;re not here. Your site never says {town}, so Google has nothing to match.
                </li>
              )}
            </ul>
            <label className="town-search-switch">
              <input
                type="checkbox"
                role="switch"
                checked={hasPage}
                onChange={() => {
                  take();
                  setHasPage(!hasPage);
                }}
              />
              Add a page for {town}
            </label>
          </div>
        </div>
      </div>
      <figcaption className="type-small text-quiet">
        An example. Where you land is up to Google, and nobody can honestly promise you first place.
      </figcaption>
    </figure>
  );
}
