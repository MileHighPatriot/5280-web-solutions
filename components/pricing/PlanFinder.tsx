"use client";

import Link from "next/link";
import { type CSSProperties, useId, useState } from "react";
import { buttonClass } from "@/components/ui/Button";
import CheckItem from "@/components/ui/CheckItem";
import { editPrice, flatFee, money, tiers } from "@/data/pricing";
import type { PlanId } from "@/lib/quote";

type Choice<T extends string> = { value: T; label: string; hint: string };

const updateOptions: Choice<"rarely" | "monthly" | "weekly">[] = [
  { value: "rarely", label: "Rarely", hint: "Info stays the same most of the year" },
  { value: "monthly", label: "A couple times a month", hint: "Hours, photos, specials, menu items" },
  { value: "weekly", label: "Every week or more", hint: "Promos, events, new work to show off" },
];

const helpOptions: Choice<"online" | "reports" | "handsOn">[] = [
  { value: "online", label: "Just keep it online", hint: "Hosting, security, and updates" },
  { value: "reports", label: "Updates + a traffic report", hint: "See how many people find you each month" },
  { value: "handsOn", label: "Hands-on help", hint: "Monthly call, content, priority changes" },
];

const payOptions: Choice<"monthly" | "once">[] = [
  { value: "monthly", label: "Small setup fee, then monthly", hint: "Lower upfront cost, everything handled" },
  { value: "once", label: "Pay once, own it outright", hint: "Bigger upfront cost, lower monthly" },
];

/** Estimated small edits per month for each answer, used to price à la carte changes. */
const editsPerMonth = { rarely: 0, monthly: 2, weekly: 6 };

/** Three questions, one recommendation, and what it costs over one and two years next to the other way. */
export default function PlanFinder({ onPriceIt }: { onPriceIt: (plan: PlanId) => void }) {
  const [updates, setUpdates] = useState<(typeof updateOptions)[number]["value"]>("monthly");
  const [help, setHelp] = useState<(typeof helpOptions)[number]["value"]>("online");
  const [pay, setPay] = useState<(typeof payOptions)[number]["value"]>("monthly");

  const score = Math.max(
    updateOptions.findIndex((option) => option.value === updates),
    helpOptions.findIndex((option) => option.value === help),
  );
  const tier = tiers[score];
  const recommendFlat = pay === "once";

  // Year totals, using the starting prices from data/pricing.ts.
  const edits = editsPerMonth[updates];
  const flatMonthly = flatFee.hostingMin + edits * editPrice.min;
  const flatYears = [1, 2].map((years) => flatFee.buildMin + flatMonthly * 12 * years);
  const tierYears = [1, 2].map((years) => tier.setupFee + tier.monthly * 12 * years);
  const max = Math.max(...flatYears, ...tierYears);
  const flatCheaperLater = flatYears[1] < tierYears[1];

  const reasons = recommendFlat
    ? [
        "You own the site outright from day one",
        `Hosting from ${money(flatFee.hostingMin)}/mo after launch`,
        edits > 0
          ? `Changes are billed as you go, about ${money(edits * editPrice.min)}/mo at your pace`
          : "No monthly edits needed at your pace",
      ]
    : [`${money(tier.setupFee)} setup, then ${money(tier.monthly)}/mo. Build included`, ...tier.features.slice(0, 2)];

  const planId: PlanId = recommendFlat ? "flat-fee" : tier.id;
  const planTitle = recommendFlat ? "Flat-fee build" : `${tier.name} plan`;

  return (
    <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[1.1fr_1fr]">
      <div className="grid content-start gap-9">
        <Question
          legend="1. How often will your site need changes?"
          options={updateOptions}
          value={updates}
          onChange={setUpdates}
        />
        <Question legend="2. How much help do you want?" options={helpOptions} value={help} onChange={setHelp} />
        <Question legend="3. How would you rather pay?" options={payOptions} value={pay} onChange={setPay} />
      </div>

      <div className="flex flex-col">
        <div aria-live="polite">
          <p className="text-chalkdust">Your best fit</p>
          <p className="type-2 mt-1 text-white">{planTitle}</p>
          <ul className="type-body mt-5 grid gap-2.5">
            {reasons.map((reason) => (
              <CheckItem key={reason}>{reason}</CheckItem>
            ))}
          </ul>
        </div>

        <div className="mt-9 border-t border-white/30 pt-6">
          <p className="type-4">Estimated total cost</p>
          <div className="mt-4 grid gap-6">
            {["First year", "After two years"].map((label, index) => (
              <div key={label}>
                <p className="mb-2 text-chalkdust">{label}</p>
                <Cost label={`${tier.name} monthly`} value={tierYears[index]} max={max} pick={!recommendFlat} />
                <Cost label="Flat-fee build" value={flatYears[index]} max={max} pick={recommendFlat} />
              </div>
            ))}
          </div>
          <p className="type-small mt-5 text-chalkdust">
            Estimated with starting prices
            {edits > 0 ? ` and about ${edits} small edits a month on the flat-fee plan` : ""}.{" "}
            {recommendFlat && edits > 0 && !flatCheaperLater
              ? `At your pace, the ${tier.name} plan could cost less over time, since edits are included.`
              : null}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={`/contact/?plan=${planId}`} className={buttonClass("primary")}>
            Get started with {recommendFlat ? "a flat-fee build" : tier.name}
          </Link>
          <button type="button" onClick={() => onPriceIt(planId)} className={buttonClass("outline-white")}>
            Price it with extras
          </button>
        </div>
      </div>
    </div>
  );
}

function Question<T extends string>({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: Choice<T>[];
  value: T;
  onChange: (value: T) => void;
}) {
  const name = useId();
  return (
    <fieldset>
      <legend className="type-4 text-white">{legend}</legend>
      <div className={`mt-3 grid gap-2 ${options.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {options.map((option) => (
          <label key={option.value} className="relative cursor-pointer">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="peer pick-input"
            />
            <span className="block h-full rounded-sm bg-graphite p-4 text-chalkdust transition-colors duration-150 peer-checked:bg-tape peer-checked:text-black peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-tape hover:bg-[#333330] peer-checked:hover:bg-tape">
              <span className={`block font-semibold ${value === option.value ? "text-black" : "text-white"}`}>
                {option.label}
              </span>
              <span className="type-small mt-1 block">{option.hint}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** One line of the cost comparison: a length of tape as long as it costs. */
function Cost({ label, value, max, pick }: { label: string; value: number; max: number; pick: boolean }) {
  return (
    <p className="mb-1.5 grid grid-cols-[8.25rem_1fr] items-center gap-3">
      <span className={pick ? "font-semibold text-white" : "text-chalkdust"}>{label}</span>
      <span className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className={`cost-bar ticks ${pick ? "bg-tape" : "bg-[#8b8d86]"}`}
          style={{ "--share": value / max } as CSSProperties}
        />
        <span className={`type-num text-[1.35rem] leading-none ${pick ? "text-white" : "text-chalkdust"}`}>
          {money(value)}
        </span>
      </span>
    </p>
  );
}
