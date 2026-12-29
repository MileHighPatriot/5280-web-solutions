"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import Board, { type Held, landing } from "@/components/blueprint/Board";
import Features from "@/components/blueprint/Features";
import PlanList from "@/components/blueprint/PlanList";
import LiveSections from "@/components/live/LiveSections";
import LiveSite, { presetFor, siteDomain } from "@/components/live/LiveSite";
import Button from "@/components/ui/Button";
import { DownIcon } from "@/components/ui/icons";
import { aNoun, blocksFor, blueprintPresets } from "@/data/blueprint";
import { site } from "@/data/site";
import { clearOff, runAloft } from "@/lib/aloft";
import { addTo, type Plan, planOf, type Rects, removeFrom, rowsOf, savePlan, starterPlan, usePlans } from "@/lib/plan";
import { turnOver } from "@/lib/turnover";
import { setVisitor, useVisitor } from "@/lib/visitor";

const views = { plan: "Plan", desktop: "On a desktop", phone: "On a phone" };
type View = keyof typeof views;

/* On a phone the plan is a list, and with less motion it stays put. So a small copy hangs at the top instead. */
const COPY =
  "(max-width: 47.99rem), (orientation: landscape) and (max-height: 32.5rem), (prefers-reduced-motion: reduce)";
const onCopyChange = (listener: () => void) => {
  const query = matchMedia(COPY);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
};

/**
 * The website planner: say what you do and we lay out the plan for your home page, then add, remove
 * and rearrange until it fits. It hangs in the air next to the form until you scroll down to it
 * (lib/aloft.ts). The switch above it turns the plan over to show the same site built. "Send me my
 * website plan" hands it to the report form.
 */
export default function Builder({
  groups,
  children,
}: {
  /** The kinds of business, for the menu. */
  groups: { title: string; slugs: string[] }[];
  /** The page's heading. */
  children: ReactNode;
}) {
  const visitor = useVisitor();
  const preset = presetFor(visitor.type);
  const { slug } = preset;
  const all = blocksFor(preset);
  const blocks = new Map(all.map((block) => [block.id, block]));

  const saved = usePlans()[slug];
  const plan = saved?.ids.every((id) => blocks.has(id) && saved.rects[id]) ? saved : starterPlan(preset);
  const [held, setHeld] = useState<Held | null>(null);
  const [view, setView] = useState<View>("plan");
  const root = useRef<HTMLDivElement>(null);
  const copy = useSyncExternalStore(
    onCopyChange,
    () => matchMedia(COPY).matches,
    () => false,
  );
  /** What to do as soon as the view has changed: turn the sheets over. */
  const turn = useRef<(() => void) | undefined>(undefined);
  /** Counts how often the whole plan was laid out again, to play that each time. */
  const [drawings, setDrawings] = useState(0);
  const [news, setNews] = useState("");

  const rows = rowsOf(landing(plan.rects, held));
  const order = rows.flat();
  const sections = order.map((id) => blocks.get(id)!);
  const numbers = new Map(order.map((id, i) => [id, i + 1]));
  const pages = [...new Set(["Home", ...sections.flatMap(({ page }) => page ?? []), ...preset.pages])];
  const name = visitor.name.trim() || preset.example;

  // Someone sent a link to their plan: open it, then drop it from the address so a reload keeps later changes.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const type = params.get("type");
    const theirs = blueprintPresets.find((item) => item.slug === type);
    if (!theirs) return;
    const known = new Map(blocksFor(theirs).map((block) => [block.id, block]));
    const ids = [...new Set(params.get("plan")?.split("."))].filter((id) => known.has(id));
    setVisitor({
      type: theirs.slug,
      name: (params.get("name") ?? "").slice(0, 40),
      town: site.cities.find((city) => city === params.get("town")) ?? "Denver",
    });
    if (ids.length) savePlan(theirs.slug, planOf(ids, known));
    window.history.replaceState(null, "", window.location.pathname);
  }, []);

  useEffect(() => runAloft(root.current!), [copy]);

  // Everything on a new plan comes in one after another.
  useLayoutEffect(() => {
    if (!drawings) return;
    const pages = [...root.current!.querySelectorAll<HTMLElement>(".bp-page:not(.bp-ghost)")];
    for (const page of pages) page.dataset.dealt = "";
    const timer = setTimeout(() => pages.forEach((page) => delete page.dataset.dealt), 2600);
    return () => clearTimeout(timer);
  }, [drawings]);

  useLayoutEffect(() => {
    turn.current?.();
    turn.current = undefined;
  }, [view]);

  function show(next: View) {
    // From a desktop to a phone, it's the same page in a narrower window.
    if (view === "plan" || next === "plan") turn.current = turnOver(root.current!.querySelector(".bp-window")!);
    setView(next);
  }

  function draw(type = slug) {
    const next = presetFor(type);
    clearOff(root.current!);
    setVisitor({ type });
    if (type === slug) savePlan(slug);
    setDrawings(drawings + 1);
    setNews(`Here\u2019s the plan for ${aNoun(next)} home page.`);
  }

  function change(next: Plan, message: string) {
    savePlan(slug, next);
    setNews(message);
  }

  function put(rects: Rects, id: string) {
    const at = rowsOf(rects).flat().indexOf(id) + 1;
    change({ ...plan, rects, moved: true }, `${blocks.get(id)!.tag} is section ${at} of ${order.length}.`);
  }

  function step(id: string, direction: -1 | 1) {
    const next = [...order];
    const at = next.indexOf(id);
    next.splice(at, 1);
    next.splice(at + direction, 0, id);
    const place = at + direction + 1;
    change(planOf(next, blocks), `${blocks.get(id)!.tag} is section ${place} of ${next.length}.`);
    // At either end the button just used turns off, so go to the other one.
    const act = place === 1 ? "down" : place === next.length ? "up" : direction < 0 ? "up" : "down";
    focusSoon(`[data-row="${id}"] [data-act="${act}"]`);
  }

  function toggle(id: string) {
    const { tag } = blocks.get(id)!;
    if (plan.ids.includes(id)) return change(removeFrom(plan, id, blocks), `${tag} removed.`);
    change(addTo(plan, id, blocks), `${tag} added.`);
    // Beside the plan, bring the new section into view. Under it, stay with the list.
    if (window.matchMedia("(min-width: 80rem)").matches) {
      requestAnimationFrame(() =>
        document
          .querySelector(`.bp-window :is([data-part="${id}"], [data-block="${id}"])`)
          ?.scrollIntoView({ block: "nearest" }),
      );
    }
  }

  /** From the plan itself: keep the keyboard where it was, on the next section, or the one before the last. */
  function removeHere(id: string, target: (next: string) => string) {
    const at = order.indexOf(id);
    const next = order[at + 1] ?? order[at - 1];
    toggle(id);
    focusSoon(next ? target(next) : "#bp-features");
  }

  const board = (
    <Board
      ids={plan.ids}
      rects={plan.rects}
      blocks={blocks}
      numbers={numbers}
      preset={preset}
      name={name}
      town={visitor.town}
      held={held}
      onHold={setHeld}
      onPlace={put}
      onRemove={(id) => removeHere(id, (next) => `.bp-window [data-part="${next}"]`)}
    />
  );
  const bar = (
    <p className="window-bar">
      <span>{siteDomain(name)}</span>
    </p>
  );

  const send = `/free-website-check/?${new URLSearchParams({
    business: visitor.name.trim(),
    industry: preset.noun,
    town: visitor.town,
    blueprint: sections.map(({ tag }) => tag).join("|"),
  })}#request`;

  return (
    <>
      <div ref={root} className="under-bar night night-lit bp">
        <div className="wrap bp-top">
          <div className="bp-intro">
            {children}
            <form className="bp-form" onSubmit={(event) => event.preventDefault()}>
              <label className="field">
                <span className="field-label">Business name</span>
                <input
                  value={visitor.name}
                  onChange={(event) => setVisitor({ name: event.target.value })}
                  maxLength={40}
                  autoComplete="organization"
                  placeholder={preset.example}
                  className="input"
                />
              </label>
              <label className="field">
                <span className="field-label">What you do</span>
                <select value={slug} onChange={(event) => draw(event.target.value)} className="input">
                  {groups.map((group) => (
                    <optgroup key={group.title} label={group.title}>
                      {group.slugs.map((type) => (
                        <option key={type} value={type}>
                          {presetFor(type).chip}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>
              <label className="field">
                <span className="field-label">Town</span>
                <select
                  value={visitor.town}
                  onChange={(event) => setVisitor({ town: event.target.value })}
                  className="input"
                >
                  {site.cities.map((city) => (
                    <option key={city}>{city}</option>
                  ))}
                </select>
              </label>
            </form>
            <a href="#edit" className="bp-cue link-plain">
              <DownIcon className="h-[1.125rem] w-[1.125rem]" />
              Change this plan
            </a>
          </div>
          <div className="bp-slot" aria-hidden="true">
            {copy ? (
              <div className="bp-model" inert>
                <div className="day bp-page" key={`${slug}-${drawings}`}>
                  {bar}
                  {board}
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className="wrap">
          <div id="edit" className="bp-desk">
            <div className="min-w-0">
              <div className="bp-bar">
                <fieldset className="tabs">
                  <legend className="sr-only">Show it as</legend>
                  {(Object.keys(views) as View[]).map((option) => (
                    <label key={option}>
                      <input
                        type="radio"
                        name="bp-view"
                        checked={view === option}
                        onChange={() => show(option)}
                        className="pick-input"
                      />
                      <span>
                        <span className="max-sm:sr-only">{views[option]}</span>
                        <span aria-hidden="true" className="capitalize sm:hidden">
                          {option}
                        </span>
                      </span>
                    </label>
                  ))}
                </fieldset>
                <div className="bp-acts">
                  {plan.moved ? (
                    <button
                      type="button"
                      onClick={() => change(planOf(order, blocks), "Tidied into two columns, in the same order.")}
                    >
                      Tidy up
                    </button>
                  ) : null}
                  <button type="button" onClick={() => draw()}>
                    Start over
                  </button>
                </div>
              </div>

              <div className="bp-stage">
                <div className="bp-window" data-view={view}>
                  {view === "plan" ? (
                    <div className="day bp-page" key={`${slug}-${drawings}`}>
                      {bar}
                      {board}
                      <PlanList
                        sections={sections}
                        preset={preset}
                        name={name}
                        town={visitor.town}
                        onStep={step}
                        onRemove={(id) => removeHere(id, (next) => `[data-row="${next}"] [data-act="remove"]`)}
                      />
                    </div>
                  ) : (
                    <div
                      className="day bp-page"
                      role="img"
                      aria-label={`${name}: your plan as ${aNoun(preset)} website ${views[view].toLowerCase()}`}
                    >
                      <div className="window-bar" aria-hidden="true">
                        <span>{siteDomain(name)}</span>
                      </div>
                      <div className="bp-built">
                        <div className="lv-screen">
                          <LiveSite type={slug} name={visitor.name} town={visitor.town} />
                        </div>
                        <LiveSections
                          type={slug}
                          town={visitor.town}
                          blocks={sections}
                          rows={rows.map((row) => row.map((id) => plan.rects[id].w))}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {view === "plan" ? (
                <>
                  <p className="bp-help max-md:hidden">
                    Drag a section to move it. Drag its corner to make it bigger or smaller.
                  </p>
                  <p className="bp-help md:hidden">Use the arrows to reorder sections. There are more to add below.</p>
                </>
              ) : (
                <p className="bp-help">
                  The photos are stock photos, and the names and numbers are placeholders. Yours go in.
                </p>
              )}
              <p id="bp-keys" className="sr-only">
                Arrow keys move this section. Shift and arrow keys resize it. Delete removes it.
              </p>
              <p role="status" className="sr-only">
                {news}
              </p>
            </div>

            <Features preset={preset} blocks={all} placed={new Set(plan.ids)} onToggle={toggle} />
          </div>

          <div className="bp-end">
            <div>
              <h2 className="type-3">
                {pages.length} {pages.length === 1 ? "page" : "pages"} to build
              </h2>
              <p className="bp-home">{pages[0]}</p>
              <ul className="bp-tree">
                {pages.slice(1).map((page) => (
                  <li key={page}>
                    <span>{page}</span>
                  </li>
                ))}
              </ul>
            </div>
            <section aria-labelledby="bp-ready">
              <h2 id="bp-ready" className="type-1 max-w-[13ch]">
                {sections.length ? "Your website plan is ready." : "Pick at least one feature to see your plan."}
              </h2>
              <p className="type-lede mt-5 text-quiet">
                {sections.length
                  ? "The design comes next, made from scratch with you. Some features cost extra, and you’ll get a price before we start. "
                  : null}
                <Link href={`/industries/${slug}/`} className="link">
                  What goes into {aNoun(preset)} website
                </Link>
              </p>
              {sections.length ? (
                <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
                  <Button href={send} size="lg">
                    Send me my website plan
                  </Button>
                  <CopyLink
                    key={`${slug} ${order.join()}`}
                    params={{ type: slug, name: visitor.name.trim(), town: visitor.town, plan: order.join(".") }}
                  />
                </div>
              ) : null}
            </section>
          </div>
        </div>
      </div>
    </>
  );
}

function focusSoon(selector: string) {
  requestAnimationFrame(() => document.querySelector<HTMLElement>(selector)?.focus());
}

/** For showing the plan to a partner first. The link carries the whole plan; nothing is stored anywhere. */
function CopyLink({ params }: { params: Record<string, string> }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const url = `${site.url}/blueprint/?${new URLSearchParams(Object.entries(params).filter(([, value]) => value))}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  return (
    <div>
      <button type="button" onClick={copy} className="link-plain min-h-11 cursor-pointer font-semibold">
        {state === "copied" ? "Link copied" : "Copy a link to this plan"}
      </button>
      <p role="status" className={state === "failed" ? "" : "sr-only"}>
        {state === "copied" ? "Link copied" : null}
        {state === "failed"
          ? "Your browser wouldn\u2019t copy it. Send it to me instead and I\u2019ll reply with a copy."
          : null}
      </p>
    </div>
  );
}
