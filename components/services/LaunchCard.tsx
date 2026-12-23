import { CheckIcon } from "@/components/ui/icons";

const checks = [
  "Pages reviewed and approved by you",
  "Tested on phones, tablets, and desktops",
  "Contact form tested: messages reach your inbox",
  "Secure connection (HTTPS) turned on",
  "Speed checked on Google's test",
  "Set up so Google can find and list you",
];

/**
 * The launch checklist as the inspection card that hangs on a job site: every line has to be
 * signed off before anyone moves in. The ticks go in as the card scrolls up the screen.
 */
export default function LaunchCard() {
  return (
    <div className="launch-card">
      <p className="launch-card-head">Final inspection</p>
      <ul>
        {checks.map((check) => (
          <li key={check}>
            <span>{check}</span>
            <span className="launch-tick">
              <span>
                <CheckIcon className="h-6 w-6" />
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
