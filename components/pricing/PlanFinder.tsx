"use client";

import Link from "next/link";
import { type CSSProperties, useId, useState } from "react";
import { buttonClass } from "@/components/ui/Button";
import CheckItem from "@/components/ui/CheckItem";
import { customBuild, hourlyRate, money, monthlyTerms, priceLines, tierById } from "@/data/pricing";
import type { PlanId } from "@/lib/quote";
import { inWords } from "@/lib/text";

type Choice<T extends string> = { value: T; label: string; hint: string };

const updateOptions: Choice<"rarely" | "monthly" | "weekly">[] = [
  { value: "rarely", label: "Rarely", hint: "Info stays the same most of the year" },
  { value: "monthly", label: "A couple times a month", hint: "Finished jobs, photos, seasonal offers" },
  { value: "weekly", label: "Every week or more", hint: "New work to show off all the time" },
];

const helpOptions: Choice<"online" | "found" | "priced">[] = [
  { value: "online", label: "Just keep it online", hint: "Hosting, security, and updates" },
  {
    value: "found",
    label: "Help people find me, too",
    hint: "Google profile, local listings, and a monthly traffic report",
  },
  {
    value: "priced",
    label: "All that, and an estimator",
    hint: "A managed one, where customers see a ballpark price",
  },
];

const payOptions: Choice<"monthly" | "once">[] = [
  { value: "monthly", label: "Small setup fee, then monthly", hint: "Lower upfront cost, everything handled" },
  { value: "once", label: "Pay once, own it outright", hint: "Bigger upfront cost, lower monthly" },
];

/** About how many minutes of edits a month each answer comes to, at 20 minutes an edit. */
const editMinutes = { rarely: 0, monthly: 40, weekly: 120 };
/** What minutes of work cost by the hour. */
const workCost = (minutes: number) => (Math.max(0, minutes) / 60) * hourlyRate;

/** What the same managed estimator adds to a one-time website, where it's priced on its own. */
const estimatorLine = priceLines.find((line) => line.id === "managed-estimator")!;
const estimator = { setup: estimatorLine.min!, monthly: estimatorLine.monthly!.min };

/** Three questions, one recommendation, and what it costs over one and two years next to the other way. */
export default function PlanFinder({ onPriceIt }: { onPriceIt: (plan: PlanId) => void }) {
  const [updates, setUpdates] = useState<(typeof updateOptions)[number]["value"]>("monthly");
  const [help, setHelp] = useState<(typeof helpOptions)[number]["value"]>("online");
  const [pay, setPay] = useState<(typeof payOptions)[number]["value"]>("monthly");

  const wantsEstimator = help === "priced";
  const tier = tierById(
    wantsEstimator ? "contractor-pro" : updates === "rarely" && help === "online" ? "basic" : "growth",
  );
  const recommendCustom = pay === "once";

  // Year totals, using the starting prices. The custom website's has hosting and care in it, and
  // an estimator when they want one, so both sides cover the same things.
  const minutes = editMinutes[updates];
  const pastPlan = minutes - tier.editMinutes;
  const tierYears = [1, 2].map((years) => tier.setupFee + (tier.monthly + workCost(pastPlan)) * 12 * years);
  const customMonthly = customBuild.careFrom + workCost(minutes) + (wantsEstimator ? estimator.monthly : 0);
  const customYears = [1, 2].map((years) => customBuild.from + (wantsEstimator ? estimator.setup : 0) + customMonthly * 12 * years);
  const max = Math.max(...customYears, ...tierYears);

  const reasons = recommendCustom
    ? [
        "You own the site outright from day one",
        `Optional hosting and care from ${money(customBuild.careFrom)}/mo after launch`,
        minutes
          ? `Changes are billed as you go, about ${money(workCost(minutes))}/mo at your pace`
          : "No monthly edits needed at your pace",
        ...(wantsEstimator ? [`A managed estimator is priced on its own: ${money(estimator.setup)} setup, then ${money(estimator.monthly)}/mo`] : []),
      ]
    : [
        `${money(tier.setupFee)} setup, then ${money(tier.monthly)}/mo. Build included`,
        `Up to ${tier.pages} pages and ${tier.editMinutes} minutes of content edits a month`,
        ...(tier.includesLine ? tier.features : []),
        ...(pastPlan > 0 ? [`Anything past that is ${money(hourlyRate)} an hour, quoted before we start`] : []),
        `A ${inWords(monthlyTerms.commitmentMonths)}-month commitment from launch, then month-to-month`,
      ];

  const planId: PlanId = recommendCustom ? "flat-fee" : tier.id;
  const planTitle = recommendCustom ? customBuild.name : `${tier.name} plan`;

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
          <p className="text-quiet">Your best fit</p>
          <p className="type-1 mt-1">{planTitle}</p>
          <ul className="type-body mt-5 grid gap-2.5">
            {reasons.map((reason) => (
              <CheckItem key={reason}>{reason}</CheckItem>
            ))}
          </ul>
        </div>

        <div className="mt-9 border-t border-rule pt-6">
          <p className="type-4">Estimated total cost</p>
          <div className="mt-4 grid gap-6">
            {["First year", "After two years"].map((label, index) => (
              <div key={label}>
                <p className="mb-2 text-quiet">{label}</p>
                <Cost label={`${tier.name} monthly`} value={tierYears[index]} max={max} pick={!recommendCustom} />
                <Cost label={customBuild.name} value={customYears[index]} max={max} pick={recommendCustom} />
              </div>
            ))}
          </div>
          <p className="type-small mt-5 text-quiet">
            {minutes
              ? `Estimated with starting prices and about ${minutes < 60 ? `${minutes} minutes` : `${minutes / 60} hours`} of edits a month, at ${money(hourlyRate)} an hour for any time that isn\u2019t included.`
              : "Estimated with starting prices."}{" "}
            The {customBuild.name.toLowerCase()} figure covers {wantsEstimator ? "hosting, care, and a managed estimator" : "hosting and care"} too. We quote each one for the project,
            so yours could cost more.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={`/contact/?plan=${planId}`} className={buttonClass("primary")}>
            Get started with {recommendCustom ? "a custom website" : tier.name}
          </Link>
          <button type="button" onClick={() => onPriceIt(planId)} className={buttonClass("outline")}>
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
      <legend className="type-3">{legend}</legend>
      <div className={`mt-4 grid gap-2.5 ${options.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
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
            <span className="block h-full rounded-md bg-sheet p-4 text-quiet transition-colors duration-150 peer-checked:bg-blue peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-sky hover:bg-seam peer-checked:hover:bg-blue sm:p-5">
              <span className="block font-semibold text-white">{option.label}</span>
              <span className="type-small mt-1 block">{option.hint}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** One line of the cost comparison: a bar as long as it costs. */
function Cost({ label, value, max, pick }: { label: string; value: number; max: number; pick: boolean }) {
  return (
    <p className="mb-1.5 grid grid-cols-[8.75rem_1fr] items-center gap-3">
      <span className={pick ? "font-semibold" : "text-quiet"}>{label}</span>
      <span className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className={`cost-bar ${pick ? "bg-blue" : "bg-seam"}`}
          style={{ "--share": value / max } as CSSProperties}
        />
        <span className={`type-num text-[1.375rem] tracking-[-0.03em] ${pick ? "" : "text-quiet"}`}>
          {money(value)}
        </span>
      </span>
    </p>
  );
}
