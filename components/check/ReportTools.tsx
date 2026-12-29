"use client";

import { type ReactNode, useState } from "react";
import SelfCheck, { type Answers, selfCheckText } from "@/components/check/SelfCheck";
import LeadForm from "@/components/LeadForm";
import SectionHead from "@/components/ui/SectionHead";
import { selfChecks } from "@/data/selfCheck";

/** The report request form and the self-check under it, which can send its answers along. */
export default function ReportTools({
  aside,
  practice,
  children,
}: {
  aside: ReactNode;
  /** Something to try between the two. */
  practice: ReactNode;
  children: ReactNode;
}) {
  const [answers, setAnswers] = useState<Answers>({});
  const [attached, setAttached] = useState(false);
  const passed = Object.values(answers).filter(Boolean).length;

  function send() {
    setAttached(true);
    document.getElementById("request")?.scrollIntoView();
  }

  return (
    <>
      <div className="wrap section grid gap-x-20 gap-y-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
        {aside}
        <section id="request" aria-labelledby="request-heading" className="max-lg:order-first">
          <h2 id="request-heading" className="type-2 mb-8">
            Request your free report
          </h2>
          <LeadForm
            variant="check"
            selfCheck={
              attached
                ? {
                    score: `You said yes to ${passed} of ${selfChecks.length}. I’ll look at the rest first.`,
                    text: selfCheckText(answers),
                  }
                : null
            }
            onDropSelfCheck={() => setAttached(false)}
          />
        </section>
      </div>

      {practice}

      <section id="self-check" aria-labelledby="self-check-heading" className="night night-lit [--lamp:78%_40%]">
        <div className="wrap section">
          <SectionHead
            id="self-check-heading"
            className="mb-12"
            title="Check it yourself in a minute."
            lede="Eight things you can see from your own phone. No email needed."
          />
          <SelfCheck
            answers={answers}
            onAnswer={(id, yes) => setAnswers((now) => ({ ...now, [id]: yes }))}
            onSend={send}
          />
        </div>
      </section>

      {children}
    </>
  );
}
