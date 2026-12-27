import type { Metadata } from "next";
import Link from "next/link";
import { asset } from "@/lib/asset";
import { pageMeta } from "@/lib/meta";

/** Search engines are told the page is really `to`. */
export const movedMeta = (to: string): Metadata => pageMeta({ title: "This page has moved", path: to });

/**
 * What's left at an old address. The live site is plain files with no server to forward anything, so
 * the page sends people on itself, and has a link for anyone it doesn't.
 */
export default function Moved({ to, label }: { to: string; label: string }) {
  return (
    <div className="wrap section">
      {/* React puts this in the page's head. */}
      <meta httpEquiv="refresh" content={`0;url=${asset(to)}`} />
      <h1 className="type-1">This page has moved.</h1>
      <p className="type-lede mt-6">
        <Link href={to} className="link font-semibold">
          {label}
        </Link>
      </p>
    </div>
  );
}
