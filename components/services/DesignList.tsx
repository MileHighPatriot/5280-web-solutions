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
    <div className="grid gap-12 sm:gap-16">
      {designGroups.map((group) => (
        <div key={group.title} className="grid gap-x-10 gap-y-4 xl:grid-cols-[13rem_1fr] xl:items-baseline">
          <h3 className="type-lede text-chalkdust">{group.title}</h3>
          <ul className="border-t-2 border-white">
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
    <li className="group relative grid gap-x-10 gap-y-2 border-b border-white/30 py-5 sm:py-6 transition-colors duration-150 hover:bg-tape lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_max-content] lg:items-baseline xl:grid-cols-[calc(50%-8.25rem)_minmax(0,1fr)_max-content]">
      <h4 className="type-3 transition-[padding] duration-200 ease-pull group-hover:pl-4 group-hover:text-black">
        {item.name}
      </h4>
      <div className="type-body max-w-[56ch] text-chalkdust group-hover:text-black">
        <p>{curly(item.body)}</p>
        {item.addOn && addOn ? (
          <p className="mt-1.5 font-semibold text-white group-hover:text-black">
            {item.addOn.label}: {addOnPrice(addOn)}
          </p>
        ) : null}
      </div>
      {/* The link covers the whole line, so any part of it can be clicked. */}
      <Link
        href={`/contact/?plan=${item.id}#request`}
        className="link-plain w-fit font-semibold after:absolute after:inset-0 group-hover:pr-4 group-hover:text-black"
      >
        Ask about it<span className="sr-only">: {item.name}</span>
      </Link>
    </li>
  );
}
