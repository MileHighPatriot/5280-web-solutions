/** Says a service, or one of its prices, isn't open yet. Goes right after the name or the price. */
export default function Planned({ when = false, className = "" }: { when?: boolean; className?: string }) {
  if (!when) return null;
  // The space keeps it apart from the word before it when it's read aloud or copied.
  return (
    <>
      {" "}
      <span className={`planned ${className}`}>Planned</span>
    </>
  );
}
