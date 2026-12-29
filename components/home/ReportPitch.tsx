import Form from "next/form";
import Grade from "@/components/glass/Grade";
import { buttonClass } from "@/components/ui/Button";

/** The free report: the grade it ends in, and a place to put your address. The next page asks for the rest. */
export default function ReportPitch() {
  return (
    <section aria-labelledby="report" className="opens night night-lit [--lamp:26%_46%]">
      <div className="wrap grid items-center gap-x-[clamp(1.5rem,5vw,5.5rem)] gap-y-4 py-16 lg:min-h-svh lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-24">
        <Grade className="h-[42svh] lg:h-[min(76vh,41rem)]" />
        <div>
          <h2 id="report" className="type-1 max-w-[14ch]">
            What grade would your website get?
          </h2>
          <p className="type-lede mt-5 max-w-[38em] text-quiet">
            Send me your current site and you&rsquo;ll get a written report in plain English, graded A to F on speed,
            Google basics, phones, and trust. It&rsquo;s free. Then we&rsquo;ll go over it on a quick{" "}
            <span className="whitespace-nowrap">15&ndash;20 minute</span> call.
          </p>
          <Form action="/free-website-check/#request" className="mt-7 max-w-[44rem]">
            <label htmlFor="report-website" className="field-label">
              Your website address
            </label>
            <div className="mt-2 flex gap-2.5 max-sm:flex-col">
              <input
                id="report-website"
                name="website"
                type="text"
                inputMode="url"
                autoComplete="url"
                autoCapitalize="none"
                spellCheck={false}
                maxLength={200}
                className="input min-w-0 sm:flex-1"
              />
              <button type="submit" className={buttonClass("primary", "lg", "sm:whitespace-nowrap")}>
                Get a free full website report
              </button>
            </div>
          </Form>
          <p className="mt-3.5 max-w-[40em] text-quiet">
            No website yet? Leave it blank and tell me about your business instead.
          </p>
        </div>
      </div>
    </section>
  );
}
