"use client";

import GlassWord from "@/components/glass/GlassWord";
import { buttonClass } from "@/components/ui/Button";
import { selfChecks } from "@/data/selfCheck";

export type Answers = Record<string, boolean>;

const total = selfChecks.length;
/** Every number the glass might have to show. */
const numerals = Array.from({ length: total + 1 }, (_, i) => i).join("");
const count = (answers: Answers) => Object.values(answers).filter(Boolean).length;

/** Answers the page's headline: "Is your website costing you customers?" */
function verdict(passed: number) {
  if (passed >= total - 1) return "Is it costing you customers? It doesn’t look like it.";
  if (passed >= total / 2) return "Is it costing you customers? Probably a few.";
  return "Is it costing you customers? Almost certainly.";
}

/** The self-check in words, for the form that emails it. */
export function selfCheckText(answers: Answers) {
  return [
    `${count(answers)} of ${total}`,
    ...selfChecks.map(
      ({ id, statement }) => `${id in answers ? (answers[id] ? "Yes" : "No") : "Skipped"}: ${statement}`,
    ),
  ].join("\n");
}

/** Eight yes-or-no statements about their own site. The glass counts every yes. */
export default function SelfCheck({
  answers,
  onAnswer,
  onSend,
}: {
  answers: Answers;
  onAnswer: (id: string, yes: boolean) => void;
  onSend: () => void;
}) {
  const answered = Object.keys(answers).length;
  const passed = count(answers);
  const done = answered === total;
  const misses = selfChecks.filter(({ id }) => answers[id] === false);

  return (
    <div className="grid gap-x-[clamp(2rem,6vw,7rem)] gap-y-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-start">
      <ul>
        {selfChecks.map(({ id, statement }) => (
          <li key={id} className="border-t border-rule last:border-b">
            <fieldset className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4">
              <legend className="sr-only">{statement}</legend>
              <span aria-hidden="true" className="type-lede max-w-[42ch] flex-1 basis-64">
                {statement}
              </span>
              <span className="choices">
                {[true, false].map((yes) => (
                  <label key={String(yes)}>
                    <input
                      type="radio"
                      name={`check-${id}`}
                      checked={answers[id] === yes}
                      onChange={() => onAnswer(id, yes)}
                      className="pick-input"
                    />
                    <span>{yes ? "Yes" : "No"}</span>
                  </label>
                ))}
              </span>
            </fieldset>
          </li>
        ))}
      </ul>

      <div className="lg:sticky lg:top-[calc(var(--header)+1rem)]">
        <GlassWord
          text={String(passed)}
          letters={numerals}
          dark
          tip={9}
          className="glass-grade h-[15rem] lg:-mt-6 lg:h-[min(40vh,22rem)]"
        />
        <div aria-live="polite" className="mt-3">
          {done ? (
            <>
              <p className="text-quiet">
                Yes to {passed} of {total}
              </p>
              <p className="type-3 mt-1 text-balance">{verdict(passed)}</p>
              {misses.length ? (
                <>
                  <p className="mt-5 font-semibold">Start with {misses.length === 1 ? "this" : "these"}:</p>
                  <ul className="mt-2 grid gap-2">
                    {misses.slice(0, 3).map(({ id, fix }) => (
                      <li key={id} className="flex gap-3 text-quiet">
                        <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {fix}
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="mt-3 text-quiet">A full report still digs into what you can’t see from your phone.</p>
              )}
            </>
          ) : (
            <p className="type-lede">
              {answered
                ? `Yes to ${passed} so far, with ${total - answered} to go.`
                : "Open your site on your phone and answer from what you see."}
            </p>
          )}
        </div>
        {answered ? (
          <button type="button" onClick={onSend} className={buttonClass("primary", "lg", "mt-7")}>
            Send these with my report request
          </button>
        ) : null}
      </div>
    </div>
  );
}
