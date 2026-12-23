/**
 * The logo is a cut of tape with the company's number printed on it.
 * Sized by font-size: the tab is 1.5em tall.
 */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`type-num inline-flex items-center gap-[0.3em] text-[1.75rem] leading-none sm:text-[1.9rem] ${className}`}>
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
    <svg viewBox="0 0 64 10" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[0.3em] w-full">
      {Array.from({ length: 15 }, (_, i) => {
        const n = i + 1;
        const h = n % 4 === 0 ? 10 : n % 2 === 0 ? 6.5 : 4;
        return <rect key={n} x={n * 4 - 0.55} y={10 - h} width="1.1" height={h} fill="currentColor" />;
      })}
    </svg>
  );
}

/** The square mark (favicon, app icon): the old twin peaks, with ruler marks cut into the base. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect width="32" height="32" rx="5" className="fill-tape" />
      <path d="M0 26 10.5 9l5 8 5-11L32 25v2a5 5 0 0 1-5 5H5a5 5 0 0 1-5-5Z" fill="#000" />
      <path
        d="M4 27.5h1.7V32H4zM8.4 24.5h1.7V32H8.4zM12.8 27.5h1.7V32h-1.7zM17.2 24.5h1.7V32h-1.7zM21.6 27.5h1.7V32h-1.7zM26 24.5h1.7V32H26z"
        className="fill-tape"
      />
    </svg>
  );
}
