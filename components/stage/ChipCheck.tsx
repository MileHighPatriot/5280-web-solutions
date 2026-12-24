import { chipCheck, solid } from "@/lib/chip";

/**
 * Goes right after a stage's canvas: finds out if there's a graphics chip before the page is first
 * shown. Only runs when the browser reads the page itself. On the way from another page of the site,
 * isPlain() in lib/chip.ts already knows.
 */
export default function ChipCheck({ root, settings = solid }: { root: string; settings?: WebGLContextAttributes }) {
  return (
    <>
      <script
        // React complains about a script it makes itself, which wouldn't run anyway.
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: chipCheck(root, settings) }}
      />
      {/* The browser doesn't show anything until it has read this far. React moves the link to the head. */}
      <link rel="expect" href="#chip-checked" blocking="render" />
      <span id="chip-checked" hidden />
    </>
  );
}
