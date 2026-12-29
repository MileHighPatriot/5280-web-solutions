"use client";

import Link from "next/link";
import { type FocusEvent, type FormEvent, type ReactNode, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import GlassWord from "@/components/glass/GlassWord";
import { buttonClass } from "@/components/ui/Button";
import Keep from "@/components/ui/Keep";
import { customBuild, lineBrief, linesFor, money, proPlan, priceSplit, servicePrice, tiers } from "@/data/pricing";
import { otherServices, serviceGroups } from "@/data/services";
import { site } from "@/data/site";
import { priceQuote, quoteParams, quoteText, quoteTitle, readQuote, showDue, showTotal } from "@/lib/quote";
import { useSearch } from "@/lib/search";
import { curly } from "@/lib/text";
import { useVisitor } from "@/lib/visitor";

/**
 * Web3Forms delivers submissions to kohlton@5280webs.com. The key lives in
 * data/site.ts (NEXT_PUBLIC_WEB3FORMS_KEY overrides it). Without a key the form
 * falls back to opening the visitor's email app with everything filled in.
 */
const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || site.web3formsKey;
const endpoint = "https://api.web3forms.com/submit";

const notSure = { value: "not-sure", label: "Not sure yet, help me choose" };

/** Everything someone can ask about, grouped the way the menu shows it. */
const optionGroups = [
  {
    title: "Websites",
    options: [
      ...tiers.map((tier) => ({
        value: tier.id as string,
        label: `${tier.name}: ${money(tier.monthly)}/mo + ${money(tier.setupFee)} setup`,
      })),
      { value: "flat-fee", label: `${customBuild.name}, paid once: from ${money(customBuild.from)}` },
      {
        value: proPlan.id,
        label: `${proPlan.name}: ${money(proPlan.monthly)}/mo + ${money(proPlan.setupFee)} setup`,
      },
    ],
  },
  ...serviceGroups.map((group) => ({
    title: group.title,
    options: group.items.map((service) => ({
      value: service.id as string,
      label: `${service.name}: ${service.status === "planned" ? "planned, " : ""}${servicePrice(service.id).toLowerCase()}`,
    })),
  })),
];
const planOptions = [notSure, ...optionGroups.flatMap((group) => group.options)];

type Variant = "contact" | "check";
type Status = "idle" | "sending" | "sent" | "error";
type Values = Record<string, string>;
type Problems = Partial<Record<"name" | "business" | "phone" | "email" | "message", string>>;

const digits = (value = "") => value.replace(/\D/g, "");

/** What's stopping the form from being sent, in the order the fields appear. */
function findProblems(values: Values, isCheck: boolean): Problems {
  const problems: Problems = {};
  const phone = digits(values.phone);
  const email = values.email?.trim() ?? "";
  if (!values.name?.trim()) problems.name = "Add your name so I know who I’m talking to.";
  if (isCheck && !values.business?.trim()) problems.business = "Add your business name so I can look it up.";
  if (phone && phone.length < 10) problems.phone = "That number looks short. Include the area code.";
  if (email && !/^\S+@\S+\.\S+$/.test(email)) problems.email = "That email doesn’t look right.";
  // A phone number or an email is enough; with neither there's no way to reply.
  if (!phone && !email) problems.phone = "Add a phone number or an email so I can reach you.";
  else if (values.reply_by === "Email" && !email) problems.email = "You asked for an email back, so add your address.";
  else if (["Call", "Text"].includes(values.reply_by) && !phone) {
    problems.phone = `You asked for a ${values.reply_by.toLowerCase()} back, so add your number.`;
  }
  if (!values.message?.trim()) {
    problems.message = isCheck ? "Add a line about what you’d like to fix." : "Add a line or two about your business.";
  }
  return problems;
}

const focusOnMount = (node: HTMLElement | null) => node?.focus();
const useHydrated = () =>
  useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

export default function LeadForm({
  variant = "contact",
  selfCheck = null,
  onDropSelfCheck,
}: {
  variant?: Variant;
  /** Answers from the self-check on /free-website-check/, if they chose to send them. */
  selfCheck?: { score: string; text: string } | null;
  onDropSelfCheck?: () => void;
}) {
  const isCheck = variant === "check";
  const [status, setStatus] = useState<Status>("idle");
  const [problems, setProblems] = useState<Problems>({});
  const [pickedPlan, setPickedPlan] = useState<string | null>(null);
  const [dropped, setDropped] = useState<string[]>([]);
  /** Who it's from, for the thank-you. */
  const [from, setFrom] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  // The browser's own checks stay on until ours are ready.
  const hydrated = useHydrated();

  // Buttons all over the site link here with something filled in: ?plan=growth from a price,
  // ?plan=estimators from the services page, a whole quote from the quote builder, ?business= and
  // ?blueprint= from the website planner, ?website= from the homepage, or ?question= from the FAQ.
  const params = useSearch();
  const visitor = useVisitor();
  const business = (params.get("business")?.trim() || visitor.name).slice(0, 80);
  const website = params.get("website")?.trim().slice(0, 200) ?? "";
  const question = params.get("question")?.trim().slice(0, 500) ?? "";
  const quote = dropped.includes("quote") ? null : readQuote(params);
  const blueprint = dropped.includes("blueprint") ? null : readBlueprint(params);
  const asked = params.get("plan");
  const plan = pickedPlan ?? (planOptions.some((option) => option.value === asked) ? asked! : notSure.value);
  const service = isCheck || quote ? undefined : otherServices.find((item) => item.id === plan);
  const isPlannedPick = service?.status === "planned";
  const drop = (what: string) => setDropped((items) => [...items, what]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form)) as Values;
    const found = findProblems(values, isCheck);
    // Draw the messages first, so a screen reader hears one when the focus lands on its field.
    flushSync(() => setProblems(found));
    const first = Object.keys(found)[0];
    if (first) {
      const field = form.elements.namedItem(first);
      if (field instanceof HTMLElement) field.focus();
      return;
    }
    setFrom((values.business?.trim() || values.name.trim()).replace(/\s+/g, " "));

    const planLabel =
      planOptions.find((option) => option.value === values.plan)?.label ?? (quote ? "No website" : undefined);
    const subject = isCheck
      ? `Free website check: ${values.business}`
      : `New inquiry: ${values.business || values.name}${planLabel ? ` (${planLabel})` : ""}`;

    if (!accessKey) {
      const body = [
        `Name: ${values.name}`,
        `Business: ${values.business || "Not given"}`,
        `Phone: ${values.phone || "Not given"}`,
        `Email: ${values.email || "Not given"}`,
        ...(values.reply_by ? [`Reply by: ${values.reply_by}`] : []),
        isCheck ? `Current website: ${values.website || "None yet"}` : `Interested in: ${planLabel}`,
        ...(values.quote ? ["", values.quote] : []),
        ...(values.blueprint ? [`Website plan: ${values.blueprint}`] : []),
        ...(values.self_check ? ["", values.self_check] : []),
        "",
        values.message,
      ].join("\n");
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      // Plain form data keeps this a "simple" request, so the browser skips the CORS preflight.
      const body = new FormData(form);
      // Web3Forms treats "email" as the reply-to address, so a blank one is left out.
      if (!values.email?.trim()) body.delete("email");
      if (!isCheck) body.set("plan", planLabel ?? values.plan ?? "");
      body.set("subject", subject);
      const response = await fetch(endpoint, { method: "POST", body });
      const result = (await response.json()) as { success?: boolean };
      if (!result.success) throw new Error("Submission failed");
      // The postcard on the contact page goes when the message does.
      form.dispatchEvent(new CustomEvent("sent", { bubbles: true }));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  /**
   * Takes a message away the moment it stops being true. Waiting until they leave the field would
   * move the form up in the middle of their next click, and the click would miss.
   */
  function handleInput(event: FormEvent<HTMLFormElement>) {
    if (!Object.keys(problems).length) return;
    const now = findProblems(Object.fromEntries(new FormData(event.currentTarget)) as Values, isCheck);
    const still = Object.entries(problems).filter(([name, message]) => now[name as keyof Problems] === message);
    setProblems(Object.fromEntries(still));
  }

  /**
   * Tidies a finished phone number, and points out a typo straight away. An empty field can wait
   * until they send. Both messages take the place of a hint that's at least as long, so nothing
   * below them moves.
   */
  function handleBlur(event: FocusEvent<HTMLFormElement>) {
    const field = event.target as unknown as HTMLInputElement;
    if (field.name === "phone") {
      const number = digits(field.value).replace(/^1(?=\d{10}$)/, "");
      if (number.length === 10) field.value = `${number.slice(0, 3)}-${number.slice(3, 6)}-${number.slice(6)}`;
    }
    if ((field.name !== "phone" && field.name !== "email") || !field.value) return;
    const typo = findProblems(Object.fromEntries(new FormData(event.currentTarget)) as Values, isCheck)[field.name];
    if (typo) setProblems((shown) => ({ ...shown, [field.name]: typo }));
  }

  if (status === "sent") {
    return (
      <div
        ref={focusOnMount}
        tabIndex={-1}
        role="status"
        className="night night-lit slab p-7 outline-none [--lamp:50%_30%] sm:p-10"
      >
        <GlassWord text={from.length > 40 ? "Thanks" : from} dark tip={8} className="-mx-3 -mt-2 mb-4 h-48 sm:h-60" />
        <p className="text-quiet">{isCheck ? "Request received" : "Message received"}</p>
        <p className="type-2 mt-1">Thanks, talk soon.</p>
        <p className="type-lede mt-5 max-w-[52ch] text-quiet">
          <Keep>
            {accessKey
              ? isCheck
                ? `Thanks. I’ll put your report together and email it to you, then we’ll set up a quick 15-20 minute call to go over it. Questions before then? Call or text ${site.phoneDisplay}.`
                : `We’ll get back to you within ${site.replyTime}. Need us sooner? Call or text ${site.phoneDisplay}.`
              : "Your email app should have opened with everything filled in. Just hit send."}
          </Keep>
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="link-plain mt-7 font-semibold">
          Send another
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      action={endpoint}
      method="post"
      noValidate={hydrated}
      onSubmit={handleSubmit}
      onInput={handleInput}
      onBlur={handleBlur}
      className="grid gap-6"
    >
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      {accessKey ? (
        <>
          <input type="hidden" name="access_key" value={accessKey} />
          <input type="hidden" name="from_name" value={site.name} />
          <input type="hidden" name="subject" value={isCheck ? "Free website check" : "New inquiry"} />
        </>
      ) : null}

      {quote ? (
        <Attached
          title="Your quote is attached"
          name="quote"
          value={quoteText(quote)}
          change={{ href: `/pricing/?${quoteParams(quote)}#quote`, label: "Change it" }}
          onRemove={() => drop("quote")}
        >
          <QuoteSummary quote={quote} />
        </Attached>
      ) : null}

      {blueprint ? (
        <Attached
          title="Your website plan is attached"
          name="blueprint"
          value={`${blueprint.industry}${blueprint.town ? `, ${blueprint.town}` : ""}: ${blueprint.features.join(", ")}`}
          change={{ href: "/blueprint/", label: "Change it" }}
          onRemove={() => drop("blueprint")}
        >
          <p>
            {[
              blueprint.industry && `${/^[aeiou]/i.test(blueprint.industry) ? "An" : "A"} ${blueprint.industry} site`,
              blueprint.town,
            ]
              .filter(Boolean)
              .join(" in ") || "A site"}{" "}
            with {blueprint.features.length} features: {blueprint.features.join(", ")}.
          </p>
        </Attached>
      ) : null}

      {selfCheck ? (
        <Attached
          title="Your self-check is attached"
          name="self_check"
          value={selfCheck.text}
          onRemove={onDropSelfCheck}
        >
          <p>{selfCheck.score}</p>
        </Attached>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Your name" name="name" autoComplete="name" required problem={problems.name} />
        <Field
          // Remounts when the name they gave elsewhere on the site arrives, so it lands in the box.
          key={business}
          label="Business name"
          name="business"
          autoComplete="organization"
          defaultValue={business}
          required={isCheck}
          optional={!isCheck}
          problem={problems.business}
        />
        <Field
          label="Best number to reach you"
          name="phone"
          type="tel"
          autoComplete="tel"
          hint="I’ll call or text you back within one business day."
          problem={problems.phone}
        />
        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          hint="Optional if you gave a phone number."
          problem={problems.email}
        />
      </div>

      <fieldset>
        <legend className="field-label mb-2">
          How should I get back to you? <span className="font-normal text-quiet">(optional)</span>
        </legend>
        <div className="choices">
          {["Call", "Text", "Email"].map((way) => (
            <label key={way}>
              <input type="radio" name="reply_by" value={way} className="pick-input" />
              <span>{way}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {isCheck ? (
        <Field
          key={website}
          label="Current website"
          name="website"
          defaultValue={website}
          inputMode="url"
          autoComplete="url"
          placeholder="yourbusiness.com"
          hint="Leave this blank if you don’t have one."
          optional
        />
      ) : quote ? (
        <input type="hidden" name="plan" value={quote.plan} />
      ) : (
        <div>
          <label className="field">
            <span className="field-label">What are you interested in?</span>
            <select name="plan" value={plan} onChange={(event) => setPickedPlan(event.target.value)} className="input">
              <option value={notSure.value}>{notSure.label}</option>
              {optionGroups.map((group) => (
                <optgroup key={group.title} label={group.title}>
                  {group.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          {service || plan === proPlan.id ? (
            <p className="field-hint mt-2">
              <Keep>
                {!service
                  ? proPlan.summary
                  : isPlannedPick
                    ? "This one is planned and not open yet. We’ll tell you where it stands."
                    : `${linesFor(service.id)
                      .map(
                        (line) =>
                          `${line.name}${line.planned ? " (planned)" : ""}: ${priceSplit(line) || lineBrief(line)}`,
                      )
                      .join(". ")}.`}
              </Keep>
            </p>
          ) : null}
        </div>
      )}

      <Field
        key={`message ${question}`}
        defaultValue={question}
        label={isCheck ? "What’s not working, or what do you want from your website?" : "Tell us about your business"}
        name="message"
        multiline
        placeholder={
          isCheck
            ? "e.g. It looks dated, it’s hard to use on phones, customers can’t find us on Google…"
            : service
              ? curly(service.tellUs ?? "What you build, where you work, and what you'd like this to do.")
              : "What you build, where you work, and what you’d like your website to do."
        }
        required
        problem={problems.message}
      />

      <div className="flex flex-col gap-x-6 gap-y-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "sending"}
          className={buttonClass("primary", "lg", "px-8 disabled:opacity-60 max-sm:w-full")}
        >
          {status === "sending" ? "Sending…" : isCheck ? "Get my free report" : "Send message"}
        </button>
        <p className="text-quiet">{isCheck ? "No cost, no spam." : `Reply within ${site.replyTime}. No spam, ever.`}</p>
      </div>

      {status === "error" ? (
        <p role="alert" className="field-error text-[1.0625rem]">
          Something went wrong sending your message. Please try again, or call or text{" "}
          <a href={site.phoneHref} className="link-plain">
            {site.phoneDisplay}
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}

/** The website planner (/blueprint/) links here with the features someone picked, separated by |. */
function readBlueprint(params: URLSearchParams) {
  const features = params.get("blueprint")?.split("|").filter(Boolean).slice(0, 60);
  if (!features?.length) return null;
  return { industry: params.get("industry") ?? "", town: params.get("town") ?? "", features };
}

function QuoteSummary({ quote }: { quote: NonNullable<ReturnType<typeof readQuote>> }) {
  const total = priceQuote(quote);
  const { lines, monthly, firstYear, planned } = total;
  // The title already has the plan and the page count.
  const extras = lines.filter((line) => !["setup", "plan", "extra-page"].includes(line.id)).map((line) => line.label);
  return (
    <>
      <p>
        {quoteTitle(quote)}
        {extras.length ? `, with ${extras.join(", ")}` : ""}.
      </p>
      <p className="mt-1">
        {showDue(total)}.
        {monthly.max ? (
          <>
            {" "}
            Full first year: <strong className="font-semibold">{showTotal(firstYear, total)}</strong>.
          </>
        ) : null}
      </p>
      {planned.length ? (
        <p className="mt-1">
          Planned and not open yet: {planned.join(", ")}. We&rsquo;ll tell you where{" "}
          {planned.length > 1 ? "they stand" : "it stands"}.
        </p>
      ) : null}
    </>
  );
}

/** Something built elsewhere on the site that goes along with the message. */
function Attached({
  title,
  name,
  value,
  change,
  onRemove,
  children,
}: {
  title: string;
  name: string;
  value: string;
  change?: { href: string; label: string };
  onRemove?: () => void;
  children: ReactNode;
}) {
  return (
    <div className="rounded-lg bg-wash p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className="type-4">{title}</p>
        <p className="flex gap-5 font-semibold">
          {change ? (
            <Link href={change.href} className="link-plain">
              {change.label}
            </Link>
          ) : null}
          <button type="button" onClick={onRemove} className="link-plain">
            Remove
          </button>
        </p>
      </div>
      <div className="mt-2">{children}</div>
      <input type="hidden" name={name} value={value} />
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  multiline = false,
  required,
  optional,
  hint,
  problem,
  ...input
}: {
  label: string;
  name: string;
  type?: string;
  multiline?: boolean;
  required?: boolean;
  optional?: boolean;
  /** Small helper line under the label. */
  hint?: string;
  /** What's wrong with it, if anything. Shown in place of the hint. */
  problem?: string;
  autoComplete?: string;
  placeholder?: string;
  defaultValue?: string;
  inputMode?: "url";
}) {
  const id = `field-${name}`;
  const props = {
    id,
    name,
    required,
    "aria-invalid": problem ? true : undefined,
    "aria-describedby": problem ? `${id}-problem` : hint ? `${id}-hint` : undefined,
    className: "input",
    ...input,
  };
  return (
    <div className="field">
      <label htmlFor={id} className="field-label">
        {label}
        {optional ? <span className="font-normal text-quiet"> (optional)</span> : null}
      </label>
      {problem || hint ? (
        <div className="field-note">
          {hint ? (
            <p id={`${id}-hint`} className="field-hint">
              {hint}
            </p>
          ) : null}
          {problem ? (
            <p id={`${id}-problem`} className="field-error">
              {problem}
            </p>
          ) : null}
        </div>
      ) : null}
      {multiline ? <textarea rows={5} {...props} /> : <input type={type} {...props} />}
    </div>
  );
}
