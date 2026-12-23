"use client";

import type { CSSProperties } from "react";
import { Blade, Case, Hook } from "@/components/tape/Tape";
import { buttonClass } from "@/components/ui/Button";
import { selfChecks } from "@/data/selfCheck";

export type Answers = Record<string, boolean>;

const total = selfChecks.length;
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

/** Eight yes-or-no statements about their own site. Each yes pulls the tape out an inch. */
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
    <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-start">
      <ul className="border-t border-white/30">
        {selfChecks.map(({ id, statement }) => (
          <li key={id} className="border-b border-white/30">
            <fieldset className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4">
              <legend className="sr-only">{statement}</legend>
              <span aria-hidden="true" className="type-body max-w-[46ch] flex-1 basis-64 text-white">
                {statement}
              </span>
              <span className="choices yes-no">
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

      <div className="lg:sticky lg:top-[calc(var(--header)+3rem)]">
        <div className="score" aria-hidden="true">
          <div className="score-pull" style={{ "--yes": passed } as CSSProperties}>
            <Hook />
            <div className="score-blade">
              <Blade max={total} every={1} stud={total} />
            </div>
            <Case>
              <span className="text-[2.1rem]">{passed}</span>
              <span className="text-[1rem]">of {total}</span>
            </Case>
          </div>
        </div>
        <div aria-live="polite" className="mt-7">
          {done ? (
            <>
              <p className="type-3 text-balance text-white">{verdict(passed)}</p>
              {misses.length ? (
                <>
                  <p className="mt-4 font-semibold text-white">Start with {misses.length === 1 ? "this" : "these"}:</p>
                  <ul className="mt-2 grid gap-2">
                    {misses.slice(0, 3).map(({ id, fix }) => (
                      <li key={id} className="flex gap-3">
                        <span aria-hidden="true" className="mt-[0.55em] h-2 w-2 shrink-0 bg-stud" />
                        {fix}
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="mt-3">A full report still digs into what you can’t see from your phone.</p>
              )}
            </>
          ) : (
            <p className="type-lede">
              {answered
                ? `${answered} of ${total} answered.`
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
