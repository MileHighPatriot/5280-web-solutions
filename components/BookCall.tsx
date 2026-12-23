import { site } from "@/data/site";

/** Cal.com page for the 20-minute intro call, or null until site.calLink is set. */
export const bookingUrl = site.calLink ? `https://cal.com/${site.calLink}` : null;

/** "Book a call" panel for the contact page. Renders nothing until a Cal.com link is configured. */
export function BookCallCard() {
  if (!bookingUrl) return null;
  return (
    <a
      href={bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group block bg-black p-6 text-white transition-colors duration-150 hover:bg-chalk sm:p-7"
    >
      <p className="type-3">Book a quick 15-20 minute call</p>
      <p className="mt-2 text-chalkdust group-hover:text-white">
        Skip the back-and-forth. Pick a time that works for you. Opens our calendar in a new tab.
      </p>
    </a>
  );
}

/** One-line "prefer to talk?" prompt that offers booking when available, otherwise call or text. */
export function TalkLine({ className = "" }: { className?: string }) {
  return (
    <p className={className}>
      Prefer to talk?{" "}
      {bookingUrl ? (
        <>
          <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="link font-semibold">
            Book a quick 15-20 minute call
          </a>
          , or call or text{" "}
        </>
      ) : (
        "Call or text "
      )}
      <a href={site.phoneHref} className="link font-semibold whitespace-nowrap">
        {site.phoneDisplay}
      </a>
      .
    </p>
  );
}
