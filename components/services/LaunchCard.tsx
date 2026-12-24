import { CheckIcon } from "@/components/ui/icons";

const checks = [
  "Pages reviewed and approved by you",
  "Tested on phones, tablets, and desktops",
  "Contact form tested: messages reach your inbox",
  "Secure connection (HTTPS) turned on",
  "Speed checked on Google’s test",
  "Set up so Google can find and list you",
];

/** The launch checklist. The ticks go in one after another as it scrolls up the screen. */
export default function LaunchCard() {
  return (
    <div className="launch-card slab">
      <p className="type-3 p-6 pb-4 sm:px-8 sm:pt-7">Launch checklist</p>
      <ul>
        {checks.map((check) => (
          <li key={check}>
            <span>{check}</span>
            <span className="launch-tick">
              <span>
                <CheckIcon className="h-5 w-5" />
              </span>
              <span className="sr-only">, done</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="launch-card-live">
        <strong>Live.</strong> Your site is online.
      </p>
    </div>
  );
}
