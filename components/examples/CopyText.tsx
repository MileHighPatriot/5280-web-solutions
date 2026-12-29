"use client";

import { useRef, useState } from "react";
import { buttonClass } from "@/components/ui/Button";

/** Some words, and a button that copies them. */
export default function CopyText({ paragraphs }: { paragraphs: string[] }) {
  const words = useRef<HTMLQuoteElement>(null);
  const [said, setSaid] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(paragraphs.join("\n\n"));
      setSaid("Copied.");
    } catch {
      // Not allowed to: pick the words out, so they can be copied by hand.
      getSelection()?.selectAllChildren(words.current!);
      setSaid("The words are selected. Copy them from there.");
    }
  };

  return (
    <>
      <blockquote ref={words} className="slab type-lede grid gap-4 p-6 sm:p-9">
        {paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </blockquote>
      <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="button" onClick={copy} className={buttonClass("outline")}>
          Copy the words
        </button>
        <p role="status">{said}</p>
      </div>
    </>
  );
}
