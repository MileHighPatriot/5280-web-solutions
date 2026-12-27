// Runs before `npm run pages`, which builds the folder that goes live. It stops the build until the
// prices, and what each one covers, are approved, so they can't reach the public site by accident.
import { readFileSync } from "node:fs";

const pricing = readFileSync(new URL("../data/pricing.ts", import.meta.url), "utf8");
const [, value] = pricing.match(/export const approvedToPublish[^=]*=\s*(true|false)/) ?? [];

if (value !== "true") {
  console.error(
    value
      ? "Not building the live site: these prices, and what each one covers, aren't approved for it yet.\n" +
          "Once they are, set approvedToPublish to true in data/pricing.ts and run this again.\n" +
          "To look at the site before then, use `npm run build` and `npm start`."
      : "Not building the live site: scripts/check-ready.mjs couldn't find approvedToPublish in data/pricing.ts.",
  );
  process.exit(1);
}
