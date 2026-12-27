"use client";

import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import ChipCheck from "@/components/stage/ChipCheck";
import { ComputerIcon, MobileIcon } from "@/components/ui/icons";
import { isPlain } from "@/lib/chip";
import type { runSkyline, Site } from "@/lib/skyline/run";
import { useVisitor } from "@/lib/visitor";

type Street = NonNullable<Awaited<ReturnType<typeof runSkyline>>>;

const screens = [
  { id: "computer", label: "Computer", Icon: ComputerIcon },
  { id: "phone", label: "Phone", Icon: MobileIcon },
] as const;

/** The street of websites behind the words on the work page, and the switch between its two screens. */
export default function SkylineStage({ sites }: { sites: (Site & { name: string })[] }) {
  const visitor = useVisitor();
  const router = useRouter();
  const room = useRef<HTMLDivElement>(null);
  const street = useRef<Street | null>(null);
  const label = visitor.name.trim() || (sites.length ? String(sites.length + 1) : "Yours");
  const said = useRef(label);
  const [screen, setScreen] = useState<"computer" | "phone">("computer");
  const [over, setOver] = useState(-1);

  useLayoutEffect(() => {
    const root = room.current!.closest<HTMLElement>(".sky")!;
    if (isPlain(root)) return;
    let left = false;
    // Without a graphics chip there's an ordinary picture beside each project instead.
    const gone = () => {
      street.current?.remove();
      street.current = null;
      root.dataset.flat = "";
    };
    import("@/lib/skyline/run").then(async ({ runSkyline }) => {
      if (left) return;
      const made = await runSkyline(root, sites, gone);
      if (left || !made) return made?.remove();
      street.current = made;
      // What's on the visitor's plot is in the same letters as the glass.
      const family = getComputedStyle(document.documentElement).getPropertyValue("--font-wide").split(",")[0];
      await document.fonts.load(`900 200px ${family}`, said.current).catch(() => {});
      street.current?.name(said.current);
    });

    // Pointing at a name in the list puts a light on its tower.
    const names = [...root.querySelectorAll<HTMLElement>("[data-name]")];
    const point = (event: Event) => {
      const i = names.indexOf((event.target as HTMLElement).closest<HTMLElement>("[data-name]")!);
      street.current?.point(event.type === "pointerover" || event.type === "focusin" ? i : -1);
    };
    const list = root.querySelector(".sky-names");
    const events = ["pointerover", "pointerout", "focusin", "focusout"];
    for (const event of events) list?.addEventListener(event, point);
    return () => {
      left = true;
      for (const event of events) list?.removeEventListener(event, point);
      street.current?.remove();
      street.current = null;
      delete root.dataset.flat;
    };
  }, [sites]);

  useEffect(() => {
    said.current = label;
    const timer = setTimeout(() => street.current?.name(label), 200);
    return () => clearTimeout(timer);
  }, [label]);

  const far = () => (room.current!.closest<HTMLElement>(".sky")!.dataset.at ?? "0") === "0";

  /** Which tower the mouse is on. The visitor's own doesn't lead anywhere once you're standing at it. */
  const under = (event: { clientX: number; clientY: number }) => {
    const i = street.current?.under(event.clientX, event.clientY) ?? -1;
    return i === sites.length && !far() ? -1 : i;
  };

  /** A tower can be pressed too: from the end of the street it takes you there, and up close it opens the project. */
  const press = (event: { clientX: number; clientY: number }) => {
    const i = under(event);
    if (i < 0) return;
    if (far()) room.current!.closest(".sky")!.querySelectorAll(".sky-stop")[i].scrollIntoView();
    else router.push(`/work/${sites[i].slug}/`);
  };

  return (
    <div ref={room} className="sky-room">
      <div className="sky-stage">
        <canvas
          aria-hidden="true"
          data-over={over >= 0 || undefined}
          onClick={press}
          onPointerMove={(event) => {
            if (event.pointerType !== "mouse") return;
            const i = under(event);
            if (i === over) return;
            setOver(i);
            if (far()) street.current?.point(i);
          }}
          onPointerLeave={() => {
            setOver(-1);
            street.current?.point(-1);
          }}
        />
        <ChipCheck root=".sky" />
        {sites.length ? (
          <fieldset className="tabs sky-screens">
            <legend className="sr-only">Show every project on a</legend>
            {screens.map(({ id, label, Icon }) => (
              <label key={id}>
                <input
                  type="radio"
                  name="sky-screen"
                  checked={screen === id}
                  onChange={() => {
                    setScreen(id);
                    street.current?.phone(id === "phone");
                  }}
                  className="pick-input"
                />
                <span>
                  <Icon className="h-[1.375rem] w-[1.375rem]" />
                  {label}
                </span>
              </label>
            ))}
          </fieldset>
        ) : null}
      </div>
    </div>
  );
}
