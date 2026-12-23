"use client";

import { useState } from "react";
import PhoneOnTape from "@/components/tape/PhoneOnTape";

const towns = ["Longmont", "Aurora", "Castle Rock"];
const others = [
  ["Roofing Company A", "Roof repair and replacement"],
  ["Roofing Company B", "Roof inspections"],
  ["Roofing Company C", "Shingle and metal roofs"],
  ["Roofing Company D", "New roofs and repairs"],
];

/** A search for a roofer in one town, before and after the roofer's site has a page for it. */
export default function TownSearch() {
  const [town, setTown] = useState(towns[0]);
  const [hasPage, setHasPage] = useState(false);

  return (
    <PhoneOnTape caption="An example. Where you land is up to Google, and nobody can honestly promise you first place.">
      <div className="town-search">
        <fieldset>
          <legend className="sr-only">Search in</legend>
          {towns.map((option) => (
            <label key={option}>
              <input
                type="radio"
                name="town"
                checked={town === option}
                onChange={() => setTown(option)}
                className="pick-input"
              />
              <span>{option}</span>
            </label>
          ))}
        </fieldset>
        <p className="town-search-bar">roofer in {town}</p>
        <ul aria-live="polite">
          {others.map(([name, work], i) => (
            <li key={name}>
              {i === 1 && hasPage ? (
                <div className="town-search-you">
                  <strong>Roofing in {town}</strong>
                  <span>Your Roofing Co.</span>
                </div>
              ) : null}
              <strong>{name}</strong>
              <span>
                {work}, {town}
              </span>
            </li>
          ))}
          {hasPage ? null : (
            <li className="town-search-out">
              You&rsquo;re not here. Your site never says {town}, so Google has nothing to match.
            </li>
          )}
        </ul>
        <label className="town-search-switch">
          <input type="checkbox" role="switch" checked={hasPage} onChange={() => setHasPage(!hasPage)} />
          Add a page for {town}
        </label>
      </div>
    </PhoneOnTape>
  );
}
