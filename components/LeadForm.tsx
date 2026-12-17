"use client";

import { type FormEvent, useEffect, useId, useRef, useState } from "react";
import { Arrow } from "@/components/ui/Button";
import { flatFee, money, tiers } from "@/data/pricing";
import { site } from "@/data/site";

/**
 * Web3Forms delivers submissions to kohlton@5280webs.com. The key lives in
 * data/site.ts (NEXT_PUBLIC_WEB3FORMS_KEY overrides it). Without a key the form
 * falls back to opening the visitor's email app with everything filled in.
 */
const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || site.web3formsKey;
const endpoint = "https://api.web3forms.com/submit";
/** Give up on a hung request so the visitor can retry or call instead. */
const timeoutMs = 15000;

const planOptions = [
  ...tiers.map((tier) => ({
    value: tier.id,
    label: `${tier.name}: ${money(tier.monthly)}/mo + ${money(tier.setupFee)} setup`,
  })),
  { value: "flat-fee", label: `Custom build (pay once): from ${money(flatFee.buildFrom)}` },
  { value: "not-sure", label: "Not sure yet, help me choose" },
];

/** The free report covers a business with a site and one without. */
const websiteStatusOptions = [
  { value: "existing", label: "I have a website", payload: "Has a website" },
  { value: "none", label: "No website yet", payload: "No website yet" },
  { value: "not-sure", label: "Not sure, or it's broken", payload: "Not sure or site is broken" },
] as const;
type WebsiteStatus = (typeof websiteStatusOptions)[number]["value"];

type Variant = "contact" | "check";
type Status = "idle" | "sending" | "error";
/** How a finished request left the page, and which reply the visitor can expect. */
type Sent = { via: "inbox" | "mailto"; hasEmail: boolean };
type FieldName = "name" | "business" | "phone" | "email" | "message";
type Errors = Partial<Record<FieldName, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LeadForm({ variant = "contact" }: { variant?: Variant }) {
  const [status, setStatus] = useState<Status>("idle");
  const [sent, setSent] = useState<Sent | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [plan, setPlan] = useState("not-sure");
  const [websiteStatus, setWebsiteStatus] = useState<WebsiteStatus>("existing");
  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);
  // A ref, not state, so a second click in the same tick can't start a second request.
  const sending = useRef(false);
  const [blueprint, setBlueprint] = useState<{ industry: string; town: string; features: string[] } | null>(null);

  // Pricing buttons link here with ?plan=growth etc. Read it after hydration so the page stays static.
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- one-time sync from the URL */
    const params = new URLSearchParams(window.location.search);
    // The blueprint builder on /blueprint/ links here with the business name and the features they picked.
    const business = params.get("business")?.trim();
    const field = formRef.current?.elements.namedItem("business");
    if (business && field instanceof HTMLInputElement && !field.value) field.value = business.slice(0, 80);
    const features = params.get("blueprint")?.split("|").filter(Boolean).slice(0, 60);
    if (features?.length) {
      setBlueprint({ industry: params.get("industry") ?? "", town: params.get("town") ?? "", features });
    }
    // Unknown or retired plan IDs (like the old ?plan=premium) keep the "Not sure yet" default.
    const requested = params.get("plan");
    if (requested && planOptions.some((option) => option.value === requested)) {
      setPlan(requested);
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // Move focus to the confirmation so keyboard and screen-reader users land on it.
  useEffect(() => {
    if (sent) sentRef.current?.focus();
  }, [sent]);

  const isCheck = variant === "check";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const data: Record<string, string> = {};
    for (const [key, value] of new FormData(form)) {
      if (typeof value === "string") data[key] = value.trim();
    }

    const found: Errors = {};
    if (!data.name) found.name = "Add your name.";
    if (isCheck && !data.business) found.business = "Add your business name.";
    // A phone number or an email is enough; with neither there's no way to reply.
    if (!data.phone && !data.email) found.phone = "Add a phone number or an email so I can reach you.";
    if (data.email && !emailPattern.test(data.email)) {
      found.email = "That email doesn't look right. Check it, or leave it blank and give a phone number.";
    }
    if (!data.message) found.message = isCheck ? "Tell me a little about what you need." : "Tell us a little about your business.";
    setErrors(found);
    const firstInvalid = (["name", "business", "phone", "email", "message"] as const).find((name) => found[name]);
    if (firstInvalid) {
      const field = form.elements.namedItem(firstInvalid);
      if (field instanceof HTMLElement) field.focus();
      return;
    }

    const planLabel = planOptions.find((option) => option.value === data.plan)?.label;
    const statusLabel = websiteStatusOptions.find((option) => option.value === websiteStatus)?.payload ?? "";
    const website = websiteStatus === "none" ? "" : (data.website ?? "");
    const contactPreference = data.phone && data.email ? "Phone or email" : data.phone ? "Phone" : "Email";
    const subject = isCheck
      ? `Free ${websiteStatus === "none" ? "first-website" : "website"} report: ${data.business}`
      : `New inquiry: ${data.business || data.name}${planLabel ? ` (${planLabel})` : ""}`;
    const hasEmail = Boolean(data.email);

    if (!accessKey) {
      const body = [
        `Name: ${data.name}`,
        `Business: ${data.business || "Not given"}`,
        `Phone: ${data.phone || "Not given"}`,
        `Email: ${data.email || "Not given"}`,
        `Reach me by: ${contactPreference}`,
        ...(isCheck
          ? [`Website status: ${statusLabel}`, `Current website: ${website || "Not given"}`]
          : [`Plan: ${planLabel ?? "Not given"}`]),
        ...(data.blueprint ? [`Blueprint: ${data.blueprint}`] : []),
        "",
        data.message,
      ].join("\n");
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setSent({ via: "mailto", hasEmail });
      return;
    }

    sending.current = true;
    setStatus("sending");
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), timeoutMs);
    try {
      // Plain form data keeps this a "simple" request, so the browser skips the CORS preflight.
      const body = new FormData();
      for (const [key, value] of Object.entries(data)) {
        // Web3Forms treats "email" as the reply-to address, so a blank one is left out.
        if (key === "email" && !value) continue;
        if (key === "website" || key === "plan" || key === "website_status") continue;
        body.append(key, value);
      }
      if (isCheck) {
        body.append("website_status", statusLabel);
        body.append("website", website || "Not given");
      } else {
        body.append("plan", planLabel ?? data.plan ?? "");
      }
      body.append("contact_preference", contactPreference);
      body.append("access_key", accessKey);
      body.append("subject", subject);
      body.append("from_name", site.name);
      const response = await fetch(endpoint, { method: "POST", body, signal: controller.signal });
      const result = (await response.json()) as { success?: boolean };
      if (!response.ok || result?.success !== true) throw new Error("Submission failed");
      form.reset();
      setStatus("idle");
      setSent({ via: "inbox", hasEmail });
    } catch {
      // The form stays mounted, so everything the visitor typed is still there to retry.
      setStatus("error");
    } finally {
      window.clearTimeout(timer);
      sending.current = false;
    }
  }

  const viaMail = sent?.via === "mailto";
  const confirmation = sent ? (
      <div
        ref={sentRef}
        tabIndex={-1}
        role="status"
        className="rounded-2xl bg-navy p-8 text-cream focus:outline-none sm:p-10"
      >
        <p className="t-mono text-ember">
          {viaMail ? "One more step" : isCheck ? "Request received" : "Message received"}
        </p>
        <p className="t-h2 mt-4">{viaMail ? "Email draft opened." : "Thanks, talk soon."}</p>
        <p className="t-lede mt-4 text-mist">
          {viaMail ? (
            <>
              Send it to complete your request. Nothing has reached me yet. If no draft opened, call or text{" "}
              <a href={site.phoneHref} className="font-semibold text-cream underline underline-offset-4">
                {site.phoneDisplay}
              </a>{" "}
              instead.
            </>
          ) : isCheck ? (
            sent.hasEmail ? (
              `I'll put your report together and email it to you, then we'll set up a quick 15-20 minute call to go over it. Questions before then? Call or text ${site.phoneDisplay}.`
            ) : (
              `I'll put your report together, then call or text you to go over what I found and sort out the best way to get it to you. Questions before then? Call or text ${site.phoneDisplay}.`
            )
          ) : (
            `We'll get back to you by ${sent.hasEmail ? "email or phone" : "phone or text"} within ${site.replyTime}. Need us sooner? Call or text ${site.phoneDisplay}.`
          )}
        </p>
        <button
          type="button"
          onClick={() => setSent(null)}
          className="mt-8 py-2 text-sm font-semibold text-cream underline underline-offset-4"
        >
          {viaMail ? "Back to the form" : "Send another"}
        </button>
      </div>
  ) : null;

  return (
    <>
      {confirmation}
      {/* Hidden, not unmounted, behind the confirmation: a mailto draft keeps what was typed. */}
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        hidden={Boolean(sent)}
        className="grid gap-5 rounded-2xl bg-paper p-6 ring-1 ring-cream/10 sm:p-8 [&[hidden]]:hidden"
      >
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

      {blueprint ? (
        <div className="rounded-xl bg-navy p-5 text-cream">
          <p className="t-mono text-orange-soft">Your blueprint is attached</p>
          <p className="mt-2 font-bold">
            {[blueprint.industry && `${/^[aeiou]/i.test(blueprint.industry) ? "An" : "A"} ${blueprint.industry} site`, blueprint.town].filter(Boolean).join(" in ")} ·{" "}
            {blueprint.features.length} features
          </p>
          <ul className="mt-3 flex flex-wrap gap-1.5 text-sm">
            {blueprint.features.map((feature) => (
              <li key={feature} className="rounded-full px-2.5 py-1 ring-1 ring-cream/25">
                {feature}
              </li>
            ))}
          </ul>
          <input
            type="hidden"
            name="blueprint"
            value={`${blueprint.industry}${blueprint.town ? `, ${blueprint.town}` : ""}: ${blueprint.features.join(", ")}`}
          />
        </div>
      ) : null}

      {isCheck ? (
        <fieldset>
          <legend className="text-sm font-semibold">Do you have a website right now?</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            {websiteStatusOptions.map((option) => (
              <label key={option.value} className="cursor-pointer">
                <input
                  type="radio"
                  name="website_status"
                  value={option.value}
                  checked={websiteStatus === option.value}
                  onChange={() => setWebsiteStatus(option.value)}
                  className="peer sr-only"
                />
                <span className="flex min-h-12 items-center rounded-xl px-4 py-3 text-sm font-semibold ring-1 ring-cream/15 transition-colors peer-checked:bg-orange/10 peer-checked:ring-2 peer-checked:ring-orange peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-orange hover:ring-cream/40">
                  {option.label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="name" autoComplete="name" required error={errors.name} />
        <Field
          label="Business name"
          name="business"
          autoComplete="organization"
          required={isCheck}
          optional={!isCheck}
          error={errors.business}
        />
        <Field
          label="Best number to reach you"
          name="phone"
          type="tel"
          autoComplete="tel"
          hint="A phone number or an email is enough."
          error={errors.phone}
        />
        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          hint={isCheck ? "Add it if you'd like the report emailed." : "Optional if you gave a phone number."}
          error={errors.email}
        />
      </div>

      {isCheck ? (
        websiteStatus === "none" ? null : (
          <Field
            label="Website address"
            name="website"
            type="text"
            inputMode="url"
            autoComplete="url"
            placeholder="yourbusiness.com"
            optional
          />
        )
      ) : (
        <label className="block">
          <span className="text-sm font-semibold">Which option are you interested in?</span>
          <select
            name="plan"
            value={plan}
            onChange={(event) => setPlan(event.target.value)}
            className={`${inputClass} cursor-pointer`}
          >
            {planOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      )}

      <Field
        label={
          !isCheck
            ? "Tell us about your business"
            : websiteStatus === "none"
              ? "What does your business do, and what should a website do for you?"
              : "What's not working, or what do you want from your website?"
        }
        name="message"
        as="textarea"
        placeholder={
          !isCheck
            ? "What you do, where you work, and what you'd like your website to do."
            : websiteStatus === "none"
              ? "e.g. We're a two-truck plumbing outfit in Arvada. Most work comes from word of mouth and we want more calls…"
              : "e.g. It looks dated, it's hard to use on phones, customers can't find us on Google…"
        }
        required
        error={errors.message}
      />

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-orange px-7 py-4 font-bold text-navy transition-colors hover:bg-orange-soft disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : isCheck ? "Get my free report" : "Send message"}
          <Arrow className="transition-transform duration-300 group-hover:translate-x-0.5" />
        </button>
        <p className="text-sm text-stone">
          {isCheck ? "No cost, no spam." : `Reply within ${site.replyTime}. No spam, ever.`}
        </p>
      </div>

      {status === "error" ? (
        <p role="alert" className="rounded-lg bg-ember/10 px-4 py-3 text-sm text-ember">
          Your message didn&rsquo;t go through. Nothing you typed was lost, so please try again, or call or text{" "}
          <a href={site.phoneHref} className="font-semibold underline">
            {site.phoneDisplay}
          </a>
          .
        </p>
      ) : null}
      </form>
    </>
  );
}

const inputClass =
  "mt-2 block w-full rounded-xl border-0 bg-navy-ink px-4 py-3.5 text-base text-cream ring-1 ring-cream/15 placeholder:text-stone/70 transition-shadow focus:ring-2 focus:ring-orange focus:outline-none aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-ember";

function Field({
  label,
  name,
  type = "text",
  as = "input",
  required,
  optional,
  autoComplete,
  placeholder,
  inputMode,
  hint,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  as?: "input" | "textarea";
  required?: boolean;
  optional?: boolean;
  autoComplete?: string;
  placeholder?: string;
  inputMode?: "url" | "text" | "tel" | "email";
  /** Small helper line under the label. */
  hint?: string;
  /** Validation message, announced when it appears and tied to the field. */
  error?: string;
}) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const described = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  const shared = {
    id,
    name,
    required,
    placeholder,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": described,
  };
  return (
    // The input sits at the bottom of its cell, so two fields in a row line up even when one label wraps.
    <div className="flex h-full flex-col">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
        {optional ? <span className="ml-1.5 font-normal text-stone">(optional)</span> : null}
      </label>
      {hint ? (
        <span id={hintId} className="mt-1 text-sm text-stone">
          {hint}
        </span>
      ) : null}
      <span className="mt-auto block">
        {as === "textarea" ? (
          <textarea {...shared} rows={5} className={`${inputClass} resize-y`} />
        ) : (
          <input {...shared} type={type} autoComplete={autoComplete} inputMode={inputMode} className={inputClass} />
        )}
      </span>
      {error ? (
        <p id={errorId} role="alert" className="mt-2 text-sm font-semibold text-ember">
          {error}
        </p>
      ) : null}
    </div>
  );
}
