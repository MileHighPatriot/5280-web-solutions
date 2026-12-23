"use client";

import { useState } from "react";
import PlanFinder from "@/components/pricing/PlanFinder";
import QuoteBuilder from "@/components/pricing/QuoteBuilder";
import SectionHead from "@/components/ui/SectionHead";
import { type PlanId, type Quote, readQuote } from "@/lib/quote";
import { useSearch } from "@/lib/search";

const start: Quote = { plan: "growth", pages: null, picks: {} };

/** The plan finder and the quote builder. They share one quote, so the plan you're matched with is the one you price. */
export default function PricingTools() {
  // A link someone copied opens with its quote filled in, until they change something.
  const linked = readQuote(useSearch());
  const [own, setOwn] = useState<Quote | null>(null);
  const quote = own ?? linked ?? start;

  function priceIt(plan: PlanId) {
    setOwn({ ...quote, plan });
    document.getElementById("quote")?.scrollIntoView();
  }

  return (
    <>
      <section id="plan-finder" aria-labelledby="finder" className="on-black bg-black text-white">
        <div className="wrap section">
          <SectionHead
            id="finder"
            dark
            className="mb-12 sm:mb-16"
            title="Not sure which plan? Answer three questions."
            lede="Your recommendation and a cost comparison update as you choose. No email required."
          />
          <PlanFinder onPriceIt={priceIt} />
        </div>
      </section>

      <section id="quote" aria-labelledby="add-ons" className="wrap section">
        <SectionHead
          id="add-ons"
          className="mb-10 sm:mb-12"
          title="Need a little extra? Add it to any plan."
          lede="Available on every monthly plan and flat-fee build. Tick what you want and the tape pulls out to the price of your full first year."
        />
        <QuoteBuilder quote={quote} onChange={setOwn} />
      </section>
    </>
  );
}
