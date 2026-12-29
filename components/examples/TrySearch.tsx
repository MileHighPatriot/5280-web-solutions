"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { leanWithMouse } from "@/lib/lean";
import { isCalm } from "@/lib/motion";

const jobs = [
  {
    pick: "Water heater",
    service: "Water heaters",
    search: "water heater repair",
    title: "Water heater repair",
    text: "No hot water? What to check first, what a repair or a new tank usually costs, and how soon we can be there.",
  },
  {
    pick: "Leak",
    service: "leaks",
    search: "leaking pipe repair",
    title: "Leaking pipe repair",
    text: "Water where it shouldn’t be? How to shut it off right now, what a repair usually costs, and how soon we can be there.",
  },
  {
    pick: "Drain",
    service: "drains",
    search: "drain cleaning",
    title: "Drain cleaning",
    text: "Sink won’t empty? What to try before you call, what a cleaning usually costs, and how to tell it’s the main line.",
  },
  {
    pick: "Faucet",
    service: "faucets",
    search: "faucet repair",
    title: "Faucet repair",
    text: "Dripping all night? Which faucets are worth fixing, what a new one costs installed, and how long it takes.",
  },
];
const services = [...jobs.map(({ service }) => service), "gas lines"];
const towns = ["Englewood", "Littleton", "Sheridan", "Centennial"];

const searchFor = (job: number, town: number) => `${jobs[job].search} ${towns[town].toLowerCase()}`;

/** A list in a sentence, with the one that matches the search marked. */
function Marked({ items, on }: { items: string[]; on: string }) {
  return items.map((item, i) => (
    <span key={item}>
      {i ? ", " : ""}
      <span className="try-mark" data-on={item === on ? "" : undefined}>
        {item}
      </span>
    </span>
  ));
}

/**
 * What someone with a leak would type, and what they'd see. Pick a job and a town, and the search types
 * itself, a new result swings up, and the words that match are marked, here and in the plumber's profile.
 * Styles: app/styles/samples.css.
 */
export default function TrySearch({ photo }: { photo: ReactNode }) {
  const [pick, setPick] = useState({ job: 0, town: 0 });
  /** What's in the result, which changes once it's been typed. */
  const [shown, setShown] = useState(pick);
  const [typed, setTyped] = useState(searchFor(0, 0));
  const root = useRef<HTMLDivElement>(null);
  const job = jobs[shown.job];
  const town = towns[shown.town];
  const busy = pick !== shown;

  useEffect(() => leanWithMouse(root.current!), []);

  useEffect(() => {
    if (pick === shown) return;
    const whole = searchFor(pick.job, pick.town);
    // It takes back only as much as is different.
    const timer = setInterval(
      () => {
        const now = isCalm() ? whole : whole.startsWith(typed) ? whole.slice(0, typed.length + 1) : typed.slice(0, -2);
        setTyped(now);
        if (now === whole) setShown(pick);
      },
      typed.length < whole.length && whole.startsWith(typed) ? 26 : 16,
    );
    return () => clearInterval(timer);
  }, [pick, shown, typed]);

  return (
    <div
      ref={root}
      className="try wrap section grid items-start gap-x-[clamp(2rem,4vw,4rem)] gap-y-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]"
      data-busy={busy ? "" : undefined}
    >
      <section aria-labelledby="in-search" className="slab p-6 sm:p-10">
        <h2 id="in-search" className="text-quiet">
          Someone searches for
        </h2>
        <p className="try-box type-3" aria-hidden="true">
          {typed}
          <i />
        </p>
        <div className="try-picks">
          <fieldset>
            <legend>What broke</legend>
            <div className="choices">
              {jobs.map((option, i) => (
                <label key={option.pick}>
                  <input
                    type="radio"
                    name="try-job"
                    checked={pick.job === i}
                    onChange={() => setPick({ ...pick, job: i })}
                    className="pick-input"
                  />
                  <span>{option.pick}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Where</legend>
            <div className="choices">
              {towns.map((option, i) => (
                <label key={option}>
                  <input
                    type="radio"
                    name="try-town"
                    checked={pick.town === i}
                    onChange={() => setPick({ ...pick, town: i })}
                    className="pick-input"
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="try-page">
          <div key={`${shown.job}-${shown.town}`} className="try-result">
            <p className="text-quiet">Quarter Turn Plumbing, quarterturn.example</p>
            <p className="type-3 mt-1 text-accent">
              <span className="try-mark" data-on="">
                {job.title}
              </span>{" "}
              in{" "}
              <span className="try-mark" data-on="">
                {town}
              </span>
              , CO
            </p>
            <p className="type-body mt-3 max-w-[56ch]">{job.text}</p>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
              {["Prices", "Water heaters", "Leaks", "Get a plumber"].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <p role="status" className="sr-only">
          {busy ? "" : `Searching for ${searchFor(shown.job, shown.town)}. The result says ${job.title} in ${town}, CO.`}
        </p>
        <p className="type-body mt-8 border-t border-rule pt-6 text-quiet">
          The page title says the job and the town. The two lines under it answer what the person is worried about. We
          write both.
        </p>
      </section>
      <section aria-labelledby="profile" className="try-profile slab overflow-hidden">
        {photo}
        <div className="p-6 sm:p-8">
          <h2 id="profile" className="type-3">
            Quarter Turn Plumbing
          </h2>
          <p className="mt-1 text-quiet">Their Business Profile, filled in</p>
          <dl className="mt-5">
            {(
              [
                ["Hours", "Monday to Friday, 7 to 4"],
                ["Services", <Marked key="services" items={services} on={job.service} />],
                ["Works in", <Marked key="towns" items={towns} on={town} />],
                ["Reviews", "Your customers’ reviews show here, in their words. We don’t write them."],
              ] as const
            ).map(([name, value]) => (
              <div
                key={name}
                className="grid gap-x-10 gap-y-1 border-t border-rule py-4 sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)]"
              >
                <dt className="font-semibold">{name}</dt>
                <dd className="text-quiet">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}
