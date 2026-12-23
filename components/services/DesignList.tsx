import Link from "next/link";
import { addOnPrice, addOns } from "@/data/pricing";
import { type DesignService, designGroups } from "@/data/services";
import { curly } from "@/lib/text";

/**
 * The design and media work, one plain line each. A line opens the contact form with that service
 * picked. The few that are on the price list as add-ons show that price; the rest are by quote.
 * On wide screens the sentences line up with the right half of the page.
 */
export default function DesignList() {
  return (
    <div className="grid gap-14 sm:gap-20">
      {designGroups.map((group) => (
        <div key={group.title} className="grid gap-x-10 gap-y-5 xl:grid-cols-[13rem_1fr] xl:items-baseline">
          <h3 className="type-lede text-quiet">{group.title}</h3>
          <ul className="lines">
            {group.items.map((item) => (
              <Line key={item.id} item={item} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Line({ item }: { item: DesignService }) {
  const addOn = addOns.find(({ id }) => id === item.addOn?.id);
  return (
    <li className="grid gap-x-10 gap-y-2 py-5 sm:py-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_max-content] lg:items-baseline xl:grid-cols-[calc(50%-8.25rem)_minmax(0,1fr)_max-content]">
      <h4 className="type-3">{item.name}</h4>
      <div className="type-body max-w-[56ch] text-quiet">
        <p>{curly(item.body)}</p>
        {item.addOn && addOn ? (
          <p className="mt-1.5 font-semibold text-strong">
            {item.addOn.label}: {addOnPrice(addOn)}
          </p>
        ) : null}
      </div>
      {/* The link covers the whole line, so any part of it can be clicked. */}
      <Link
        href={`/contact/?plan=${item.id}#request`}
        className="link w-fit font-semibold after:absolute after:inset-0"
      >
        Ask about it<span className="sr-only">: {item.name}</span>
      </Link>
    </li>
  );
}
