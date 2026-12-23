"use client";

import { useVisitor } from "@/lib/visitor";
import { presetFor } from "@/components/live/LiveSite";
import { PhoneIcon, PinIcon } from "@/components/ui/icons";

/**
 * What someone nearby sees when they search, with the visitor's own business in it. An example,
 * and labelled as one: nobody can promise a place in the results.
 */
export default function Listing() {
  const visitor = useVisitor();
  const preset = presetFor(visitor.type);
  const name = visitor.name.trim() || preset.example;
  const search = preset.search ?? `${preset.noun} near me`;
  return (
    <figure className="listing">
      <div className="slab" role="img" aria-label={`Example: ${name} on the map when someone searches for “${search}”`}>
        <p className="listing-search">{search}</p>
        <div className="listing-map">
          <span className="listing-pin">
            <PinIcon className="h-5 w-5" />
            {name}
          </span>
        </div>
        <div className="listing-card">
          <div>
            <p className="type-3">{name}</p>
            <p className="mt-1 first-letter:uppercase">
              {preset.noun} in {visitor.town}
            </p>
            <p>Open until 6pm</p>
          </div>
          <p className="listing-actions">
            <span>
              <PhoneIcon className="h-5 w-5" />
              Call
            </span>
            <span>Directions</span>
            <span>Website</span>
          </p>
        </div>
      </div>
      <figcaption className="type-small mt-6 text-quiet">
        An example. Where you land is up to Google, and nobody can honestly promise you first place.
      </figcaption>
    </figure>
  );
}
