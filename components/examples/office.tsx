import InvoiceDemo from "@/components/examples/InvoiceDemo";
import JobBoard from "@/components/examples/JobBoard";
import LumberTable from "@/components/examples/LumberTable";
import { Facts, Side } from "@/components/examples/parts";
import { curly } from "@/lib/text";

export function Lumber() {
  return (
    <>
      <LumberTable />
      <Side id="summary" title="The summary, in plain English">
        <div className="type-lede grid max-w-[60ch] gap-5">
          <p>
            A is complete and matches your list. It&rsquo;s $585 more than C, and $185 of that is delivery, which C
            doesn&rsquo;t charge for.
          </p>
          <p>
            B&rsquo;s total is for a smaller load. We added the missing pieces at B&rsquo;s own prices where it gave one,
            and at A&rsquo;s price where it didn&rsquo;t. That brings B to $20,116, before you fix the subfloor.
          </p>
          <p>
            C is complete, matches your list and includes delivery. If B&rsquo;s price for the right subfloor eats up most
            of the $500, C is the easier order.
          </p>
        </div>
      </Side>
      <Side id="ask" title="What to ask before you order">
        <Facts
          rows={[
            ["Ask B", "What's your price for 23/32 subfloor? You priced 19/32."],
            ["Ask B", "What do rim board and 24 more sheets of sheathing cost, and is delivery extra?"],
            ["Ask C", "How long is this price good for?"],
            ["Ask everyone", "Can the load come in two drops, floor first and walls a week later?"],
          ].map(([who, what], i) => [i === 1 ? "Ask B, too" : who, what])}
        />
      </Side>
      <Side id="quick" title="Only one quote? A short note." lede="This is what the quick check looks like.">
        <div className="slab type-body grid gap-4 p-6 sm:p-9">
          <p className="type-3">Your quote from Supplier B, looked over</p>
          <p>
            The trouble with this one is what isn&rsquo;t on it. Your list calls for 14 pieces of rim board and I
            can&rsquo;t find them anywhere on the quote. Wall sheathing says 140 sheets, and you need 164.
          </p>
          <p>
            The subfloor is priced as 19/32. You asked for 23/32. That may be a typo, or it may be why it&rsquo;s cheaper
            per sheet. Check with your engineer before you accept the thinner one.
          </p>
          <p>I&rsquo;d send it back with those three things and ask for a new total, with delivery on it.</p>
        </div>
      </Side>
    </>
  );
}

export function Automation() {
  return (
    <>
      <InvoiceDemo />
      <Side
        id="others"
        title="Other tasks like this"
        lede="Each is one thing you do by hand now. We'd agree in writing on what sets it off, what it does, and who checks it."
      >
        <Facts
          rows={[
            ["A new estimate request", "Goes on your list with the photos attached, and you get a text."],
            ["The paint order is ready", "The crew lead gets the store, the colors and which house they're for."],
            ["A quote's quiet for a week", "A short follow-up is drafted for you to send or skip."],
            ["A job is finished", "You get a reminder to take photos before the crew packs up."],
          ]}
        />
      </Side>
    </>
  );
}

export function Software() {
  return (
    <>
      <JobBoard />
      <Side id="why" title={curly("Why build one at all?")}>
        <p className="type-lede max-w-[58ch]">
          Most companies shouldn&rsquo;t. If something you can buy does the job, we&rsquo;ll tell you so. This is for the
          company whose week doesn&rsquo;t fit anyone else&rsquo;s software.
        </p>
      </Side>
    </>
  );
}
