import Link from "next/link";
import { exampleFor } from "@/data/examples";
import type { ServiceId } from "@/data/services";

/** From a service, or a part of the website work, to its example. */
export default function ExampleLink({ of, className = "" }: { of: ServiceId | string; className?: string }) {
  const example = exampleFor(of);
  if (!example) return null;
  return (
    <Link href={`/examples/${example.slug}/`} className={`link font-semibold ${className}`}>
      See an example<span className="sr-only">: {example.name}</span>
    </Link>
  );
}
