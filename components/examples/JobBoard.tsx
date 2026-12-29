"use client";

import { useRef, useState } from "react";
import { Photo } from "@/components/examples/parts";
import Week, { type Crew } from "@/components/examples/Week";
import { isCalm } from "@/lib/motion";

type Job = {
  id: string;
  name: string;
  scope: string;
  photo: string;
  crew: string;
  stage: string;
  due: string;
  gettingIn: string;
  todo: [task: string, done: boolean][];
};

const jobs: Job[] = [
  {
    id: "kitchen",
    name: "Kitchen, Wash Park",
    scope: "Cabinets, counters, new floor",
    photo: "kitchen-job",
    crew: "Crew 1",
    stage: "Cabinets in",
    due: "Friday, June 19",
    gettingIn: "Back door. Key box by the meter.",
    todo: [
      ["Rough plumbing passed", true],
      ["Cabinets level and fixed", true],
      ["Counter template", false],
      ["Backsplash tile", false],
      ["Photos before we pack up", false],
    ],
  },
  {
    id: "bathroom",
    name: "Bathroom, Englewood",
    scope: "Walk-in shower, new vanity",
    photo: "bath",
    crew: "Crew 2",
    stage: "Last fixes",
    due: "Tuesday, June 9",
    gettingIn: "Shoes off. Baby naps at one.",
    todo: [
      ["Peel the film off the glass", false],
      ["Fix the slow drain", false],
      ["Walk it with the owner", false],
    ],
  },
  {
    id: "addition",
    name: "Addition, Sunnyside",
    scope: "Bedroom and bath, 380 square feet",
    photo: "addition",
    crew: "Crew 2",
    stage: "Windows Wednesday",
    due: "Friday, July 24",
    gettingIn: "Alley side. Leave the driveway clear.",
    todo: [
      ["Framing inspection passed", true],
      ["Windows on site", false],
      ["Set and flash windows", false],
      ["Siding", false],
    ],
  },
  {
    id: "house",
    name: "Whole house, Park Hill",
    scope: "Main floor and stairs",
    photo: "contractors",
    crew: "Not set",
    stage: "Waiting on a permit",
    due: "Not set",
    gettingIn: "Street parking only.",
    todo: [
      ["Drawings to the city", true],
      ["Permit back", false],
      ["Order cabinets", false],
    ],
  },
];

/** Who's where this week. */
const week: Crew[] = [
  {
    crew: "Crew 1",
    people: "4 people",
    blocks: [
      { job: "kitchen", days: 3, doing: "Counter template, then tile prep", moved: "" },
      { job: "kitchen", days: 2, doing: "Backsplash tile", moved: "The tile prep has to come first." },
    ],
  },
  {
    crew: "Crew 2",
    people: "3 people",
    blocks: [
      { job: "bathroom", days: 2, doing: "Last few fixes", moved: "The bathroom was due Tuesday." },
      { job: "addition", days: 3, doing: "Set windows, then flash them", moved: "The windows don’t come until Wednesday." },
    ],
  },
];

const views = ["This week", "All jobs", "Crew phone"] as const;

export default function JobBoard() {
  const [view, setView] = useState<(typeof views)[number]>("This week");
  const [picked, setPicked] = useState("kitchen");
  const [plan, setPlan] = useState(week);
  const [ticks, setTicks] = useState<Record<string, boolean>>({});
  const detail = useRef<HTMLElement>(null);
  const job = jobs.find((item) => item.id === picked)!;

  const pick = (id: string) => {
    setPicked(id);
    // On a small screen the job is further down, so go there.
    if (matchMedia("(width < 64rem)").matches)
      detail.current?.scrollIntoView({ behavior: isCalm() ? "auto" : "smooth", block: "start" });
  };

  const list = (item: Job, from = 0) => (
    <ul>
      {item.todo.slice(from).map(([task, done]) => {
        const key = `${item.id}: ${task}`;
        const on = ticks[key] ?? done;
        return (
          <li key={key} className="border-t border-rule">
            <label className="flex min-h-12 cursor-pointer items-center gap-3 py-2">
              <input
                type="checkbox"
                checked={on}
                onChange={(event) => setTicks({ ...ticks, [key]: event.target.checked })}
                className="h-5 w-5 shrink-0 accent-blue"
              />
              <span className={on ? "text-quiet line-through" : ""}>{task}</span>
            </label>
          </li>
        );
      })}
    </ul>
  );

  return (
    <section aria-label="The job board" className="wrap section">
      <fieldset className="tabs">
        <legend className="sr-only">What to show</legend>
        {views.map((name) => (
          <label key={name}>
            <input type="radio" name="view" checked={view === name} onChange={() => setView(name)} className="pick-input" />
            <span>{name}</span>
          </label>
        ))}
      </fieldset>

      {view === "Crew phone" ? (
        <div className="mt-10 grid items-center gap-x-16 gap-y-10 lg:grid-cols-2">
          <div className="ex-handset lg:justify-self-center">
            <div>
              <p className="text-quiet">Crew 1, Tuesday</p>
              <h2 className="type-2 mt-1">Where you&rsquo;re going</h2>
              <Photo name={jobs[0].photo} alt="" sizes="24rem" className="mt-5 aspect-[2/1] rounded-md" />
              <h3 className="type-3 mt-5">{jobs[0].name}</h3>
              <p className="mt-1 text-quiet">Start at 7. {jobs[0].gettingIn}</p>
              <h3 className="type-4 mt-6 mb-2">Today</h3>
              {list(jobs[0], 2)}
            </div>
          </div>
          <div>
            <h2 className="type-2">What the crew sees</h2>
            <p className="type-lede mt-5 max-w-[42ch] text-quiet">
              One screen: where to go, how to get in, and what&rsquo;s left. Tick something here and it&rsquo;s ticked on
              the office screen too.
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid items-start gap-x-8 gap-y-10 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
          {view === "This week" ? (
            <div className="grid gap-10">
              <Week
                plan={plan}
                onPlan={setPlan}
                start={week}
                picked={picked}
                onPick={pick}
                nameOf={(id) => jobs.find((item) => item.id === id)!.name}
              />
              <div>
                <h2 className="type-3 mb-4">Waiting on</h2>
                <dl>
                  {[
                    ["Permit, Park Hill", "Sent to the city May 26", "2 weeks"],
                    ["Windows, Sunnyside", "Supplier says Wednesday by 7", "Tomorrow"],
                    ["Tile, Wash Park", "In the garage, left side", "Here"],
                  ].map(([what, where, when]) => (
                    <div key={what} className="flex flex-wrap justify-between gap-x-8 border-t border-rule py-3.5">
                      <dt className="font-semibold">
                        {what}
                        <span className="block font-normal text-quiet">{where}</span>
                      </dt>
                      <dd>{when}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          ) : (
            <ul>
              {jobs.map((item) => (
                <li key={item.id} className="grid gap-x-8 gap-y-1 border-t border-rule py-5 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                  <div>
                    <button
                      type="button"
                      aria-pressed={picked === item.id}
                      onClick={() => pick(item.id)}
                      className="type-3 cursor-pointer text-left underline-offset-4 hover:underline aria-pressed:text-accent"
                    >
                      {item.name}
                    </button>
                    <p className="mt-1 text-quiet">{item.scope}</p>
                  </div>
                  <p>
                    {item.stage}
                    <span className="block text-quiet">
                      {item.crew === "Not set" ? "No crew yet" : `${item.crew}, done by ${item.due}`}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          )}
          <aside ref={detail} aria-label={job.name} className="slab scroll-mt-[calc(var(--header)+1rem)] overflow-hidden">
            <Photo name={job.photo} alt="" sizes="(min-width: 64rem) 28rem, 92vw" className="aspect-[2/1]" first />
            <div className="p-6">
              <h2 className="type-3">{job.name}</h2>
              <p className="mt-1 text-quiet">{job.scope}</p>
              <dl className="mt-5 grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 gap-y-2">
                {[
                  ["Stage", job.stage],
                  ["Crew", job.crew],
                  ["Done by", job.due],
                  ["Getting in", job.gettingIn],
                ].map(([name, value]) => (
                  <div key={name} className="contents">
                    <dt className="text-quiet">{name}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <h3 className="type-4 mt-6 mb-2">What&rsquo;s left</h3>
              {list(job)}
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
