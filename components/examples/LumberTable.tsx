"use client";

import { useState } from "react";
import LumberStacks, { type Layer } from "@/components/examples/LumberStacks";
import { buttonClass } from "@/components/ui/Button";
import { asset } from "@/lib/asset";

type Quote = { qty: number; price: number; flag?: string; included?: boolean };
type Row = { name: string; spec: string; need: number; unit: string; quotes: Quote[] };

const q = (qty: number, price: number, more?: Partial<Quote>): Quote => ({ qty, price, ...more });
const same = (need: number, ...prices: number[]) => prices.map((price) => q(need, price));

/** Made-up suppliers and prices. The same numbers are in the spreadsheet in public/examples. */
const rows: Row[] = [
  { name: "Studs", spec: "2×6 precut, #2 Doug fir", need: 620, unit: "pcs", quotes: same(620, 7.85, 7.4, 7.7) },
  { name: "Plates", spec: "2×6×16, #2", need: 190, unit: "pcs", quotes: same(190, 13.2, 12.6, 12.95) },
  { name: "Sill plates", spec: "2×6×16, treated", need: 14, unit: "pcs", quotes: same(14, 19.5, 18.9, 19.2) },
  { name: "Floor joists", spec: "11⅞ I-joist, 20 ft", need: 96, unit: "pcs", quotes: same(96, 58, 55, 57) },
  { name: "Rim board", spec: "11⅞ engineered, 16 ft", need: 14, unit: "pcs", quotes: [q(14, 62), q(0, 0), q(14, 60)] },
  { name: "LVL beams", spec: "1¾ × 11⅞, 24 ft", need: 9, unit: "pcs", quotes: same(9, 168, 161, 165) },
  {
    name: "Subfloor",
    spec: "23/32 tongue-and-groove, 4×8",
    need: 78,
    unit: "sheets",
    quotes: [q(78, 38.5), q(78, 36, { flag: "Priced as 19/32" }), q(78, 37.8)],
  },
  { name: "Wall sheathing", spec: "7/16 OSB, 4×8", need: 164, unit: "sheets", quotes: [q(164, 14.8), q(140, 13.9), q(164, 14.5)] },
  { name: "Delivery", spec: "To the lot in Castle Rock", need: 0, unit: "", quotes: [q(1, 185), q(0, 0), q(1, 0, { included: true })] },
];

const suppliers = ["Supplier A", "Supplier B", "Supplier C"];

const dollars = (n: number) =>
  `$${n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;

type Cell = { value: number; text: string; note: string; tone?: "short" | "added" };

function cell(row: Row, quote: Quote, equal: boolean): Cell {
  const value = quote.qty * quote.price;
  if (quote.included) return { value, text: "Included", note: "" };
  const need = row.need || 1;
  if (quote.qty < need) {
    if (equal) {
      // What's missing goes in at the supplier's own price, or at Supplier A's if they never gave one.
      const full = need * (quote.price || row.quotes[0].price);
      return {
        value: full,
        text: dollars(full),
        note: quote.price ? `${dollars(full - value)} added` : "Added at A’s price",
        tone: "added",
      };
    }
    return {
      value,
      text: value ? dollars(value) : "Not quoted",
      note: quote.qty ? `Quoted ${quote.qty}, need ${need}` : row.need ? `Need ${need}` : "Not on the quote",
      tone: "short",
    };
  }
  return {
    value,
    text: dollars(value),
    note: quote.flag ?? (row.need ? `${dollars(quote.price)} each` : ""),
    tone: quote.flag ? "short" : undefined,
  };
}

/** What a line looks like in a stack of lumber. The truck's part is the skids under it. */
const kindOf = ({ name, unit }: Row): Layer["kind"] => (name === "Delivery" ? "skids" : unit === "sheets" ? "sheets" : "boards");

export default function LumberTable() {
  const [equal, setEqual] = useState(false);
  /** The line that's pulled out of the stacks: the one under the mouse, or else the one that was pressed. */
  const [picked, setPicked] = useState<number | null>(null);
  const [under, setUnder] = useState<number | null>(null);
  const cells = rows.map((row) => row.quotes.map((quote) => cell(row, quote, equal)));
  const totals = suppliers.map((_, i) => cells.reduce((sum, row) => sum + row[i].value, 0));
  const lowest = Math.min(...totals);
  const stacks = suppliers.map((name, i) => ({
    name,
    total: dollars(Math.round(totals[i])),
    layers: rows.map((row) => {
      const quoted = cell(row, row.quotes[i], false).value;
      return {
        name: row.name,
        kind: kindOf(row),
        // Included still turns up on skids.
        quoted: row.quotes[i].included ? row.quotes[0].price : quoted,
        missing: cell(row, row.quotes[i], true).value - quoted,
        other: Boolean(row.quotes[i].flag),
      };
    }),
  }));

  return (
    <section aria-labelledby="compared" className="wrap section">
      <h2 id="compared" className="sr-only">
        The three quotes, line by line
      </h2>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <fieldset>
          <legend className="type-small text-quiet">Show the prices</legend>
          <div className="choices mt-2">
            {["As quoted", "Made equal"].map((name, i) => (
              <label key={name}>
                <input
                  type="radio"
                  name="prices"
                  checked={equal === Boolean(i)}
                  onChange={() => setEqual(Boolean(i))}
                  className="pick-input"
                />
                <span>{name}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <a
          href={asset("/examples/house-frame-lumber-comparison-sample.xlsx")}
          download
          className={buttonClass("outline", "md")}
        >
          Download the sample spreadsheet
        </a>
      </div>
      <div className="slab mt-8 overflow-hidden" data-long>
        <LumberStacks stacks={stacks} equal={equal} picked={under ?? picked} />
        {/* On a phone each line becomes a block, which would stop it being a table to a screen reader, so the
            roles say it still is. Styles: app/styles/examples.css. */}
        <table role="table" aria-label="The quotes, line by line" className="ex-table">
          <thead role="rowgroup">
            <tr role="row">
              {["What the job needs", "Need", ...suppliers].map((name) => (
                <th key={name} role="columnheader" scope="col">
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {rows.map((row, r) => (
              <tr
                key={row.name}
                role="row"
                data-picked={(under ?? picked) === r || undefined}
                onPointerEnter={(event) => event.pointerType === "mouse" && setUnder(r)}
                onPointerLeave={() => setUnder(null)}
                onClick={() => setPicked(picked === r ? null : r)}
              >
                <th role="rowheader" scope="row">
                  <button type="button" aria-pressed={picked === r}>
                    {row.name}
                  </button>
                  <small>{row.spec}</small>
                </th>
                <td role="cell">{row.need ? `${row.need} ${row.unit}` : ""}</td>
                {cells[r].map((item, i) => (
                  <td key={suppliers[i]} role="cell" data-supplier={suppliers[i]} data-tone={item.tone}>
                    {item.text}
                    <small>{item.note}</small>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot role="rowgroup">
            <tr role="row">
              <th role="rowheader" scope="row">
                {equal ? "Total, made equal" : "Total as quoted"}
              </th>
              <td role="cell" />
              {totals.map((total, i) => (
                <td key={suppliers[i]} role="cell" data-supplier={suppliers[i]}>
                  {dollars(Math.round(total))}
                  <small>{equal && total === lowest ? "Lowest once equal" : ""}</small>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
      <p className="mt-6 flex flex-wrap gap-x-7 gap-y-2 text-quiet">
        <span className="ex-key" data-tone="short">
          Missing, short, or a different product
        </span>
        <span className="ex-key" data-tone="added">
          Added back so the totals match
        </span>
      </p>
    </section>
  );
}
