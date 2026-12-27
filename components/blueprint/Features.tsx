"use client";

import { useState } from "react";
import { CheckIcon, ChevronIcon, PlusIcon } from "@/components/ui/icons";
import { aNoun, type Block, type BlueprintPreset, featureGroups } from "@/data/blueprint";
import { curly } from "@/lib/text";

/** Everything that could go on the plan: search it, or open a group. */
export default function Features({
  preset,
  blocks,
  placed,
  onToggle,
}: {
  preset: BlueprintPreset;
  blocks: Block[];
  /** Ids on the plan now. */
  placed: Set<string>;
  onToggle: (id: string) => void;
}) {
  const [query, setQuery] = useState("");
  const words = curly(query.trim().toLowerCase());
  const found = words ? blocks.filter(({ tag, legend }) => `${tag} ${legend}`.toLowerCase().includes(words)) : [];
  const list = (items: Block[]) => (
    <ul>
      {items.map((block) => {
        const on = placed.has(block.id);
        return (
          <li key={block.id}>
            <button type="button" aria-pressed={on} className="bp-feature" onClick={() => onToggle(block.id)}>
              <span className="bp-mark">
                {on ? <CheckIcon className="h-5 w-5" /> : <PlusIcon className="h-4 w-4" />}
              </span>
              <span>
                <strong>{block.tag}</strong>
                {block.legend}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );

  return (
    <section aria-labelledby="bp-features" className="day slab bp-features">
      <div className="bp-features-head">
        <h2 id="bp-features" tabIndex={-1} className="type-3 outline-none">
          Add or remove features
        </h2>
        <p className="mt-2 text-quiet">
          {placed.size} on your plan, {blocks.length - placed.size} more to try
        </p>
        <label htmlFor="bp-search" className="sr-only">
          Search features
        </label>
        <input
          id="bp-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={`Search ${blocks.length} features`}
          className="input mt-4"
        />
      </div>

      <div className="bp-features-list">
        {words && !found.length ? (
          <p className="p-5">
            Nothing matches &ldquo;{query.trim()}&rdquo;. Try another word, or{" "}
            <button type="button" className="link cursor-pointer" onClick={() => setQuery("")}>
              see them all
            </button>
            .
          </p>
        ) : null}
        {words ? (
          <div aria-live="polite">{list(found)}</div>
        ) : (
          featureGroups.map((group, i) => {
            const items = blocks.filter((block) => block.group === group.id);
            const on = items.filter((block) => placed.has(block.id)).length;
            return items.length ? (
              <details key={`${preset.slug}-${group.id}`} open={i === 0}>
                <summary>
                  <span className="type-4">{group.label.replace("{trade}", aNoun(preset))}</span>
                  <span className="text-quiet">{on ? `${on} of ${items.length}` : items.length}</span>
                  <ChevronIcon className="h-5 w-5" />
                </summary>
                {list(items)}
              </details>
            ) : null;
          })
        )}
      </div>
    </section>
  );
}
