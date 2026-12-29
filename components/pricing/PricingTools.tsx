"use client";

import { useState } from "react";
import PlanFinder from "@/components/pricing/PlanFinder";
import QuoteBuilder from "@/components/pricing/QuoteBuilder";
import SectionHead from "@/components/ui/SectionHead";
import { isPlan, type PlanId, type Quote, readQuote } from "@/lib/quote";
import { useSearch } from "@/lib/search";

/** The plan finder and the quote builder. They share one quote, so the plan you're matched with is the one you price. */
export default function PricingTools() {
  // A link someone copied opens with its quote filled in, and "Price yours" on an industry page
  // (?plan=basic) with the plan that suits it, until they change something.
  const search = useSearch();
  const wanted = search.get("plan");
  const [own, setOwn] = useState<Quote | null>(null);
  const quote = own ?? readQuote(search) ?? { plan: isPlan(wanted) ? wanted : "growth", pages: null, picks: {} };

  function priceIt(plan: PlanId) {
    setOwn({ ...quote, plan });
    document.getElementById("quote")?.scrollIntoView();
  }

  return (
    <>
      <section id="plan-finder" aria-labelledby="finder" className="opens night">
        <div className="wrap section">
          <SectionHead
            id="finder"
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
          title="Put a price on all of it."
          lede="Start with a website, or without one. Tick what you want and watch the total change. What each one covers gets agreed on in writing before any work starts."
        />
        <QuoteBuilder quote={quote} onChange={setOwn} />
      </section>
    </>
  );
}
