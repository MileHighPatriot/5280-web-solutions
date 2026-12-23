"use client";

import GlassWord from "@/components/glass/GlassWord";
import { site } from "@/data/site";
import { setVisitor, useVisitor } from "@/lib/visitor";

/** The last thing on the homepage: the visitor's own name in glass, and the phone number. */
export default function YourName() {
  const visitor = useVisitor();
  const name = visitor.name.replace(/\s+/g, " ").trim();
  return (
    <section aria-labelledby="your-name" className="overflow-x-clip pt-[clamp(4rem,12vh,9rem)] pb-16 sm:pb-20">
      <div className="wrap">
        <h2 id="your-name" className="type-1 max-w-[19ch]">
          Now picture your name up there.
        </h2>
        <form className="field mt-7 max-w-[29rem]" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="glass-name" className="field-label">
            Your business name
          </label>
          <input
            id="glass-name"
            className="input"
            value={visitor.name}
            onChange={(event) => setVisitor({ name: event.target.value })}
            maxLength={40}
            autoComplete="organization"
            enterKeyHint="done"
            spellCheck={false}
          />
        </form>
      </div>
      <GlassWord
        text={name || "Your name"}
        tip={7}
        className="mt-2 h-[40svh] [mask-image:linear-gradient(#000_86%,transparent)] lg:h-[clamp(16rem,58vh,39rem)]"
      />
      <div className="wrap flex flex-wrap items-baseline justify-between gap-x-12 gap-y-3">
        <p className="type-num text-[clamp(2.9rem,6.4vw,6.5rem)]">
          <a
            href={site.phoneHref}
            className="underline decoration-[0.04em] underline-offset-[0.12em] hover:decoration-[0.07em]"
          >
            {site.phoneDisplay}
          </a>
        </p>
        <p className="type-lede max-w-[26em] text-quiet">
          Call or{" "}
          <a href={site.smsHref} className="link">
            text
          </a>
          , Monday to Friday, 8am to 6pm. You&rsquo;ll hear back within {site.replyTime}.
        </p>
      </div>
    </section>
  );
}
