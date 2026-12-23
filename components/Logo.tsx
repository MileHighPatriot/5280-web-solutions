/**
 * The logo is a cut of tape with the company's number printed on it.
 * Sized by font-size: the tab is 1.5em tall. On screens under 350px it shrinks to leave room for
 * the header's two buttons, which with the margins take 9.25rem.
 */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`type-num inline-flex items-center gap-[0.3em] text-[min(1.75rem,(100vw-9.25rem)/7.2)] leading-none sm:text-[1.9rem] ${className}`}
    >
      <span className="relative flex h-[1.52em] items-start bg-tape px-[0.3em] pt-[0.17em] text-black">
        5280
        <LogoTicks />
      </span>{" "}
      <span className="whitespace-nowrap">Web Solutions</span>
    </span>
  );
}

function LogoTicks() {
  // Fifteen marks: tall every fourth, short between.
  return (
    <svg
      viewBox="0 0 64 10"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-[0.3em] w-full"
    >
      {Array.from({ length: 15 }, (_, i) => {
        const n = i + 1;
        const h = n % 4 === 0 ? 10 : n % 2 === 0 ? 6.5 : 4;
        return <rect key={n} x={n * 4 - 0.55} y={10 - h} width="1.1" height={h} fill="currentColor" />;
      })}
    </svg>
  );
}
