"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useState } from "react";
import Board, { type Held, landing } from "@/components/blueprint/Board";
import Features from "@/components/blueprint/Features";
import PlanList from "@/components/blueprint/PlanList";
import LiveSections from "@/components/live/LiveSections";
import LiveSite, { presetFor, siteDomain } from "@/components/live/LiveSite";
import { StageTape } from "@/components/tape/MeasuredWindow";
import Button from "@/components/ui/Button";
import { aNoun, blocksFor, blueprintPresets } from "@/data/blueprint";
import { site } from "@/data/site";
import { addTo, type Plan, planOf, type Rects, removeFrom, rowsOf, savePlan, starterPlan, usePlans } from "@/lib/plan";
import { setVisitor, useVisitor } from "@/lib/visitor";

const views = { plan: "Plan", desktop: "On a desktop", phone: "On a phone" };
type View = keyof typeof views;

/**
 * "Your website blueprint": say what you do and we draw the plan for your home page, then add,
 * remove and rearrange until it fits. The plan stands on a tape measure like every site here, and
 * the switch above it shows the same plan built. "Send me my blueprint" hands it to the report form.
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
  /** Counts how often the whole plan was redrawn, and what was on it, to play the drawing each time. */
  const [drawing, setDrawing] = useState({ count: 0, order: [] as string[] });
  const [news, setNews] = useState("");

  const rows = rowsOf(landing(plan.rects, held));
  const order = rows.flat();
  const sections = order.map((id) => blocks.get(id)!);
  const numbers = new Map(order.map((id, i) => [id, i + 1]));
  const delays = new Map(drawing.order.map((id, i) => [id, 120 + i * 90]));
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

  function draw(type = slug) {
    const next = presetFor(type);
    setVisitor({ type });
    if (type === slug) savePlan(slug);
    setDrawing({ count: drawing.count + 1, order: starterPlan(next).ids });
    setNews(`Blueprint drawn: ${aNoun(next)} home page.`);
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
        document.querySelector(`[data-part="${id}"], [data-block="${id}"]`)?.scrollIntoView({ block: "nearest" }),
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

  const send = `/free-website-check/?${new URLSearchParams({
    business: visitor.name.trim(),
    industry: preset.noun,
    town: visitor.town,
    blueprint: sections.map(({ tag }) => tag).join("|"),
  })}#request`;

  return (
    <>
      <div className="on-chalk bp">
        {children}
        <div className="wrap">
          <form className="bp-form" onSubmit={(event) => event.preventDefault()}>
            <label className="field">
              <span className="field-label">Business name</span>
              <input
                value={visitor.name}
                onChange={(event) => setVisitor({ name: event.target.value })}
                maxLength={40}
                autoComplete="organization"
                placeholder={`e.g. ${preset.example}`}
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

          <div className="bp-desk">
            <div className="min-w-0">
              <div className="bp-bar">
                <fieldset className="bp-views">
                  <legend className="sr-only">Show it as</legend>
                  {(Object.keys(views) as View[]).map((option) => (
                    <label key={option}>
                      <input
                        type="radio"
                        name="bp-view"
                        checked={view === option}
                        onChange={() => setView(option)}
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

              <div className="stage">
                <div className="stage-pull" data-view={view}>
                  {view === "plan" ? (
                    <div
                      className="stage-window"
                      key={`${slug}-${drawing.count}`}
                      data-drawn={drawing.count || undefined}
                    >
                      <p className="window-bar">
                        <span>{siteDomain(name)}</span>
                      </p>
                      <Board
                        ids={plan.ids}
                        rects={plan.rects}
                        blocks={blocks}
                        numbers={numbers}
                        preset={preset}
                        name={name}
                        town={visitor.town}
                        held={held}
                        delays={delays}
                        onHold={setHeld}
                        onPlace={put}
                        onRemove={(id) => removeHere(id, (next) => `[data-part="${next}"]`)}
                      />
                      <PlanList
                        sections={sections}
                        preset={preset}
                        name={name}
                        town={visitor.town}
                        delays={delays}
                        onStep={step}
                        onRemove={(id) => removeHere(id, (next) => `[data-row="${next}"] [data-act="remove"]`)}
                      />
                    </div>
                  ) : (
                    <div
                      className="stage-window"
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
                  <StageTape span={held ? { at: held.rect.x, wide: held.rect.w } : undefined} />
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
                <p className="bp-help">Names, photos, and numbers here are placeholders. Yours go in.</p>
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

          <div className="bp-sheet">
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
            <TitleBlock
              rows={[
                ["Drawn for", name],
                ["Town", `${visitor.town}, CO`],
                ["Plan", `${sections.length} features, ${pages.length} pages`],
                ["Drawn by", site.name],
              ]}
            />
          </div>
        </div>
      </div>

      <section aria-labelledby="bp-ready" className="on-tape bg-tape text-black">
        <div className="wrap grid gap-x-16 gap-y-8 py-[clamp(3.5rem,6vw,5.5rem)] lg:grid-cols-[1.35fr_1fr] lg:items-end">
          <h2 id="bp-ready" className="type-1 max-w-[13ch]">
            {sections.length ? "Your blueprint is ready." : "Pick at least one feature to see your blueprint."}
          </h2>
          <div>
            <p className="type-lede text-black">
              {sections.length ? "The design comes next, drawn from scratch with you. " : null}
              <Link href={preset.project ? `/work/${preset.project}/` : "/work/"} className="link-plain font-semibold">
                {preset.project ? `See ${aNoun(preset)} concept we built` : "See the sites we\u2019ve built"}
              </Link>
            </p>
            {sections.length ? (
              <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
                <Button href={send} variant="black">
                  Send me my blueprint
                </Button>
                <CopyLink
                  key={`${slug} ${order.join()}`}
                  params={{ type: slug, name: visitor.name.trim(), town: visitor.town, plan: order.join(".") }}
                />
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}

function focusSoon(selector: string) {
  requestAnimationFrame(() => document.querySelector<HTMLElement>(selector)?.focus());
}

/** The box in the corner of every set of plans. */
function TitleBlock({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="bp-block">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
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
