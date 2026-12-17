"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Arrow, Check } from "@/components/ui/Button";
import {
  costOverMonths,
  customBuildCost,
  flatFee,
  hourlyRate,
  money,
  monthlyTerms,
  tierById,
  type TierId,
} from "@/data/pricing";

type Choice<T extends string> = { value: T; label: string; hint: string };
type Updates = "rarely" | "monthly" | "weekly";
type Help = "online" | "reports" | "handsOn";
type Pay = "monthly" | "once";

const updateOptions: Choice<Updates>[] = [
  { value: "rarely", label: "Rarely", hint: "Info stays the same most of the year" },
  { value: "monthly", label: "A couple times a month", hint: "Hours, photos, specials, menu items" },
  { value: "weekly", label: "Every week or more", hint: "Promos, events, new work to show off" },
];

const helpOptions: Choice<Help>[] = [
  { value: "online", label: "Just keep it online", hint: "Hosting, security, and updates" },
  { value: "reports", label: "Updates + a traffic report", hint: "See how many people find you each month" },
  { value: "handsOn", label: "Hands-on help", hint: "Regular content or bigger changes" },
];

const payOptions: Choice<Pay>[] = [
  { value: "monthly", label: "Setup fee, then monthly", hint: "Lower upfront cost, hosting and care included" },
  { value: "once", label: "Pay once for a custom build", hint: "Bigger upfront cost, quoted for your project" },
];

export type PlanFit = {
  /** Plan ID passed to the contact form as ?plan=. */
  planId: TierId | "flat-fee";
  /** The monthly plan used for the cost estimate, whichever way the visitor pays. */
  tierId: TierId;
  /** Needs more than a plan's included minutes, so the recommendation comes with a scoped quote. */
  heavy: boolean;
};

/**
 * Maps the three answers to a plan by ID. Anything beyond "rarely" and "just keep it online"
 * lands on Growth; weekly or hands-on needs get Growth plus a scoped quote. Paying once is
 * always a custom build.
 */
export function recommendPlan(updates: Updates, help: Help, pay: Pay): PlanFit {
  const heavy = updates === "weekly" || help === "handsOn";
  const tierId: TierId = updates === "rarely" && help === "online" ? "basic" : "growth";
  return { planId: pay === "once" ? "flat-fee" : tierId, tierId, heavy };
}

const periods = [
  { months: 12, label: "First 12 months" },
  { months: 24, label: "First 24 months" },
];

export default function PlanFinder() {
  const [updates, setUpdates] = useState<Updates>("monthly");
  const [help, setHelp] = useState<Help>("online");
  const [pay, setPay] = useState<Pay>("monthly");

  const fit = recommendPlan(updates, help, pay);
  const tier = tierById(fit.tierId);
  const recommendFlat = fit.planId === "flat-fee";

  // Standard starting prices from data/pricing.ts. Extra work is never estimated here.
  const tierTotals = periods.map(({ months }) => costOverMonths(tier, months));
  const buildTotals = periods.map(({ months }) => customBuildCost(months));
  const careTotals = periods.map(({ months }) => customBuildCost(months, { care: true }));
  const max = Math.max(...tierTotals, ...careTotals);

  const quoteNote = `Weekly or hands-on work goes past the included minutes, so I'll scope it and quote it first (${money(hourlyRate)}/hour, approved by you)`;
  const reasons = recommendFlat
    ? [
        `From ${money(flatFee.buildFrom)} one-time, quoted for your project`,
        `Optional hosting and maintenance from ${money(flatFee.careFrom)}/mo, or host it anywhere`,
        fit.heavy
          ? "Regular changes are quoted separately, so ask about a maintenance agreement that covers them"
          : "Edits are quoted separately unless your maintenance agreement includes them",
      ]
    : [
        `${money(tier.setupFee)} setup, then ${money(tier.monthly)}/mo with a ${monthlyTerms.commitmentMonths}-month initial commitment`,
        `Up to ${tier.pages} pages and ${tier.editMinutes} minutes of content edits a month`,
        fit.heavy ? quoteNote : tier.features[tier.features.length - 1],
      ];

  const planName = recommendFlat ? "Custom build" : fit.heavy ? `${tier.name} plan + a scoped quote` : `${tier.name} plan`;
  const cta = recommendFlat
    ? "Request a custom build quote"
    : fit.heavy
      ? `Ask about ${tier.name} and a scoped quote`
      : `Get started with ${tier.name}`;

  return (
    <div className="grid gap-8 overflow-hidden rounded-[1.75rem] bg-navy p-5 text-cream sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:p-10">
      <div className="grid content-start gap-7">
        <Question legend="1. How often will your site need changes?" options={updateOptions} value={updates} onChange={setUpdates} />
        <Question legend="2. How much help do you want?" options={helpOptions} value={help} onChange={setHelp} />
        <Question legend="3. How would you rather pay?" options={payOptions} value={pay} onChange={setPay} />
      </div>

      <div aria-live="polite" className="flex flex-col rounded-2xl bg-navy-2 p-6 text-cream ring-1 ring-orange/40 sm:p-8">
        <p className="t-mono text-stone">Your best fit</p>
        <p className="mt-2 text-4xl font-extrabold tracking-tight text-balance">{planName}</p>
        <ul className="mt-5 grid gap-2.5">
          {reasons.map((reason) => (
            <li key={reason} className="flex gap-2.5">
              <Check className="mt-0.5 text-ember" />
              {reason}
            </li>
          ))}
        </ul>

        <div className="mt-7 border-t border-cream/10 pt-6">
          <p className="text-sm font-bold">Estimated cost at standard starting prices</p>
          <div className="mt-4 grid gap-4">
            {periods.map((period, index) => (
              <div key={period.months}>
                <p className="t-mono text-stone">{period.label}</p>
                <Bar label={`${tier.name} plan`} value={tierTotals[index]} max={max} highlight={!recommendFlat} />
                <Bar label="Custom build" value={buildTotals[index]} max={max} highlight={recommendFlat} from />
                <Bar label="Build + care" value={careTotals[index]} max={max} highlight={false} from />
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-stone">
            {tier.name} plan: {money(tier.setupFee)} setup plus {money(tier.monthly)} a month. The{" "}
            {monthlyTerms.commitmentMonths}-month initial commitment comes to{" "}
            {money(costOverMonths(tier, monthlyTerms.commitmentMonths))}. Custom build: from {money(flatFee.buildFrom)}
            , shown alone and with optional hosting and maintenance from {money(flatFee.careFrom)} a month. Not
            included: work beyond a plan&rsquo;s edit minutes, edits on a custom build, hosting you arrange yourself,
            add-ons, taxes, and third-party charges. A custom build is quoted for your project and can cost more.
          </p>
        </div>

        <Link
          href={`/contact/?plan=${fit.planId}`}
          className="group mt-7 inline-flex items-center justify-center gap-2.5 rounded-full bg-orange px-6 py-4 text-center font-bold text-navy transition-colors hover:bg-orange-soft"
        >
          {cta}
          <Arrow className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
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
      <legend className="text-lg font-bold">{legend}</legend>
      <div className={`mt-3 grid gap-2 ${options.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {options.map((option) => (
          <label key={option.value} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="peer sr-only"
            />
            <span className="block h-full rounded-xl border-2 border-cream/15 p-3.5 transition-colors peer-checked:border-orange peer-checked:bg-orange/10 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-orange hover:border-cream/40">
              <span className="block font-semibold">{option.label}</span>
              <span className="mt-1 block text-sm text-mist">{option.hint}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Bar({ label, value, max, highlight, from }: { label: string; value: number; max: number; highlight: boolean; from?: boolean }) {
  return (
    <div className="mt-2 grid grid-cols-[7.5rem_1fr] items-center gap-3 text-sm sm:grid-cols-[8.5rem_1fr]">
      <span className={highlight ? "font-bold" : "text-stone"}>{label}</span>
      <span className="flex items-center gap-2">
        <span
          className={`h-2.5 rounded-full transition-[width] duration-500 ${highlight ? "bg-orange" : "bg-cream/20"}`}
          style={{ width: `${Math.max(6, (value / max) * 66)}%` }}
        />
        <span className={highlight ? "font-bold" : "text-stone"}>
          {from ? "from " : ""}
          {money(value)}
        </span>
      </span>
    </div>
  );
}
