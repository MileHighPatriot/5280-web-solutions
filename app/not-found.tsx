import Button from "@/components/ui/Button";
import HeaderArt from "@/components/ui/HeaderArt";

export default function NotFound() {
  return (
    <section className="relative isolate bg-navy flex min-h-[40rem] overflow-hidden text-cream lg:min-h-[85svh]">
      <HeaderArt route="/404" />
      <div className="container-x relative z-10 pt-20 pb-72 sm:pt-28">
        <p className="t-mono text-mist">Error 404 · off the trail</p>
        <h1 className="t-display mt-6 max-w-[14ch]">
          This page is <span className="text-ice">above the tree line.</span>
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
