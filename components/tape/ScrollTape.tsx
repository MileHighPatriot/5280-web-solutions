/**
 * A tape under the header that pulls out as you scroll: every page is 5,280 feet, top to bottom.
 * Pure CSS (a scroll-driven animation); browsers without it simply don't show the tape.
 */
export default function ScrollTape() {
  return (
    <div aria-hidden="true" className="scroll-tape">
      <div className="scroll-tape-blade">
        {[1000, 2000, 3000, 4000, 5000].map((ft) => (
          <span key={ft} style={{ left: `${(ft / 5280) * 100}%` }}>
            {ft.toLocaleString("en-US")}
            {ft === 1000 ? " ft" : ""}
          </span>
        ))}
      </div>
      <span className="scroll-tape-case" />
    </div>
  );
}
