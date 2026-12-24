/** The company's name, with its number in the same letters as the glass. Sized by font-size. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-baseline gap-[0.26em] text-[length:min(1.3125rem,6.1vw)] leading-none whitespace-nowrap sm:text-[1.4375rem] ${className}`}
    >
      <span className="wide tracking-[-0.045em]">5280</span>{" "}
      <span className="font-[520] tracking-[-0.025em]">Web Solutions</span>
    </span>
  );
}
