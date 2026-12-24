import type { Metadata } from "next";
import GlassWord from "@/components/glass/GlassWord";
import Button from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="under-bar night night-lit [--lamp:50%_34%]">
      <div className="wrap flex min-h-[calc(100svh-var(--header))] flex-col pb-14 sm:pb-20">
        <GlassWord text="404" dark tip={9} className="glass-lost min-h-[38svh] flex-1" />
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-7">
          <div>
            <h1 className="type-1">This page isn&rsquo;t here.</h1>
            <p className="type-lede mt-5 max-w-[44ch] text-quiet">
              The page you&rsquo;re looking for has moved or never existed. Start again from the homepage, or go straight
              to the prices.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/" size="lg">
              Back to home
            </Button>
            <Button href="/pricing/" variant="outline" size="lg">
              See pricing
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
