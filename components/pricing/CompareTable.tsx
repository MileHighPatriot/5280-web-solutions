import type { CSSProperties } from "react";
import { CheckIcon, MinusIcon } from "@/components/ui/icons";

type Column = { id: string; name: string; detail: string };
type Row = { label: string; values: Record<string, boolean | string> };

/**
 * A comparison table. On a phone each row's label sits above its answers, so nothing scrolls
 * sideways; the explicit roles keep it a table for screen readers when CSS changes the display.
 */
export default function CompareTable({
  caption,
  columns,
  rows,
  highlight,
}: {
  caption: string;
  columns: Column[];
  rows: Row[];
  /** The column to pick out. */
  highlight: string;
}) {
  return (
    <table role="table" className="compare-table" style={{ "--columns": columns.length } as CSSProperties}>
      <caption className="sr-only">{caption}</caption>
      <thead role="rowgroup">
        <tr role="row">
          <td role="cell" />
          {columns.map((column) => (
            <th key={column.id} role="columnheader" scope="col" data-pick={column.id === highlight || undefined}>
              <span
                className={`type-3 block ${columns.length > 2 ? "max-md:text-[clamp(0.9375rem,4.4vw,1.35rem)]" : "max-md:text-[1.35rem]"}`}
              >
                {column.name}
              </span>
              <span className="block font-normal">{column.detail}</span>
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map((row) => (
          <tr key={row.label} role="row">
            <th role="rowheader" scope="row">
              {row.label}
            </th>
            {columns.map((column) => (
              <td key={column.id} role="cell" data-pick={column.id === highlight || undefined}>
                <Value value={row.values[column.id]} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Value({ value }: { value: boolean | string }) {
  if (typeof value === "string") return value;
  return (
    <>
      {value ? <CheckIcon className="h-6 w-6 text-accent" /> : <MinusIcon className="h-6 w-6 text-quiet" />}
      <span className="sr-only">{value ? "Included" : "Not included"}</span>
    </>
  );
}
