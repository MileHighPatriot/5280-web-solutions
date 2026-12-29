import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import ExampleLink from "@/components/examples/ExampleLink";
import DeckStarter from "@/components/home/DeckStarter";
import Planned from "@/components/Planned";
import Chain from "@/components/services/Chain";
import Keep from "@/components/ui/Keep";
import { lineBrief, linesFor } from "@/data/pricing";
import { shown } from "@/data/samples";
import { otherServices, plannedNote, type ServiceId } from "@/data/services";
import { curly } from "@/lib/text";

type Sample = {
  tone?: "navy" | "stone" | "slate";
  art: ReactNode;
};

/** A sample picture. `size` says how much of the sheet it takes up, across or down. */
const Picture = ({ src, w, h, size }: { src: string; w: number; h: number; size: string }) => (
  <Image src={`/made/${src}`} alt="" width={w} height={h} sizes="(min-width: 54rem) 34rem, 60vw" className={size} />
);

/** One for each service in `otherServices` (data/services.ts), by its id. */
const samples: Partial<Record<ServiceId, Sample>> = {
  estimators: { art: <Picture src="estimator.webp" w={1452} h={1000} size="w-[84%] h-auto rounded-md" /> },
  configurators: { tone: "slate", art: <Picture src="doors.webp" w={1160} h={940} size="w-[84%] h-auto rounded-md" /> },
  "case-studies": { tone: "stone", art: <Picture src="profile.webp" w={1000} h={1300} size="h-[90%] w-auto" /> },
  "marketing-packages": {
    tone: "stone",
    art: (
      <div className="made-set">
        <Picture src="post.webp" w={1080} h={1350} size="left-[9%] top-[5%] h-[58%] w-auto -rotate-4" />
        <Picture src="sales-sheet.webp" w={1000} h={1294} size="right-[7%] top-[6%] h-[74%] w-auto rotate-5" />
        <Picture src="case-study.webp" w={1500} h={960} size="bottom-[7%] left-[5%] h-auto w-[62%] -rotate-2" />
      </div>
    ),
  },
  "lumber-comparison": { tone: "navy", art: <Picture src="lumber.webp" w={1440} h={1120} size="w-[86%] h-auto" /> },
  automation: {
    tone: "slate",
    art: (
      <div className="made-chain">
        <Chain />
      </div>
    ),
  },
  "custom-software": {
    tone: "stone",
    art: <Picture src="board.webp" w={1610} h={1000} size="w-[88%] h-auto rounded-md" />,
  },
};

/** Everything besides websites, one at a time, with a sample of each on the stack beside it. */
export default function Made() {
  return (
    <section aria-labelledby="made" className="made">
      <div className="made-deck" aria-hidden="true">
        <div className="made-stack">
          {otherServices.map(({ id }) => (
            <div key={id} className="made-card" data-tone={samples[id]?.tone}>
              {samples[id]?.art}
            </div>
          ))}
        </div>
      </div>
      <div className="made-list">
        <h2 id="made" className="type-1">
          Then there&rsquo;s the rest of the job.
        </h2>
        <p className="type-lede mt-5 text-quiet">
          Pricing it, showing it, buying the lumber, and getting the next one. {curly(plannedNote)}
        </p>
        <ul>
          {otherServices.map((service) => (
            <li key={service.id}>
              <h3 className="type-3">
                <Link
                  href={`/services/#${service.id}`}
                  className="inline-block py-1 decoration-blue decoration-3 underline-offset-6 hover:underline"
                >
                  {service.name}
                </Link>
              </h3>
              <Planned when={service.status === "planned"} className="block" />
              <p>{curly(service.short)}</p>
              <p className="font-semibold">
                {linesFor(service.id).map((line) => (
                  <span key={line.id} className="block">
                    {line.name}: <Keep>{lineBrief(line)}</Keep>
                    <Planned when={line.planned} className="ml-2" />
                  </span>
                ))}
              </p>
              <p>
                <ExampleLink of={service.id} />
              </p>
              <p className="type-small text-quiet">
                <Keep>{`Shown: ${shown[service.id]}`}</Keep>
              </p>
            </li>
          ))}
        </ul>
      </div>
      <DeckStarter />
    </section>
  );
}
