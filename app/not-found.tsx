import Button from "@/components/ui/Button";
import { Mist, Moon, Range, Stars, Treeline } from "@/components/ui/Scenery";

export default function NotFound() {
  return (
    <section className="sky relative isolate flex min-h-[40rem] overflow-hidden text-cream lg:min-h-[85svh]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Stars className="h-[65%]" />
        <Moon className="top-[12%] right-[12%] text-[4rem] max-sm:top-auto max-sm:bottom-[13rem] lg:text-[7rem]" />
        <Range />
        <Mist className="bottom-6 h-36" />
        <Treeline far className="h-12 bg-navy-ink sm:h-[4.5rem]" />
      </div>
      <div className="container-x relative z-10 pt-20 pb-72 sm:pt-28">
        <p className="t-mono text-mist">Error 404 · off the trail</p>
        <h1 className="t-display mt-6 max-w-[14ch]">
          This page is <span className="text-orange">above the tree line.</span>
        </h1>
        <p className="t-lede mt-6 max-w-lg text-cream/85">
          The page you&rsquo;re looking for has moved or never existed. Let&rsquo;s get you back to
          base camp.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/pricing/" variant="outline-light">
            See pricing
          </Button>
        </div>
      </div>
    </section>
  );
}
