import Image from "next/image";
import { type CSSProperties, Fragment, type ReactNode } from "react";
import { liveFonts } from "@/components/live/fonts";
import { presetFor } from "@/components/live/LiveSite";
import { areas } from "@/data/areas";
import type { Block } from "@/data/blueprint";
import { builtCopy, builtLines, builtProducts, builtQuestions, builtTeam } from "@/data/liveSites";
import { curly } from "@/lib/text";

/** The backgrounds take turns down the page: a card tone, the site's paper, a dark band, paper again. */
const tones = ["card", "paper", "band", "paper"];
/** With sections side by side, one row starts where the last left off, so no two that touch match. */
const rowTones = ["card", "paper", "band"];
const toneInRow = (row: number, column: number) => rowTones[(column + 2 * row) % 3];

/**
 * The rest of a preview site's homepage: a real, styled section for each feature on a website plan (/blueprint/).
 * Same rules as LiveSite (sized in em, laid out by container queries, hidden from screen readers).
 * Goes under a LiveSite of the same type. Styles: app/styles/live-sections.css.
 */
export default function LiveSections({
  type,
  town = "Denver",
  blocks,
  rows,
}: {
  type: string;
  town?: string;
  blocks: Block[];
  /** Which sections share a row on a wide screen: the relative widths in each row, in order. */
  rows?: number[][];
}) {
  const { slug } = presetFor(type);

  const section = (block: Block, tone: string) => {
    if (block.variant === "banner") {
      return (
        <p className="lv-banner" data-block={block.id}>
          {block.button}
        </p>
      );
    }
    const [title, line] = builtCopy[`${slug}/${block.id}`] ?? builtCopy[block.id] ?? [block.tag, block.legend];
    return (
      <section className={`lv-sec lv-sec-${block.variant}`} data-tone={tone} data-block={block.id}>
        <div className="lv-sec-head">
          <p className="lv-h2">{curly(title)}</p>
          {line ? <p className="lv-line">{curly(line)}</p> : null}
        </div>
        <div className="lv-sec-body">
          <Body block={block} type={slug} town={town} />
        </div>
      </section>
    );
  };

  return (
    <div aria-hidden="true" inert className={`live lv-more ${liveFonts[slug]}`} data-live={slug}>
      {rows
        ? rows.map((widths, r) => {
            const start = rows.slice(0, r).flat().length;
            const row = blocks.slice(start, start + widths.length);
            const cells = row.map((block, i) => (
              <div key={block.id} className="lv-cell">
                {section(block, toneInRow(r, i))}
              </div>
            ));
            return (
              <div
                key={row[0].id}
                className="lv-row"
                style={{ "--cols": widths.map((width) => `${width}fr`).join(" ") } as CSSProperties}
              >
                {cells}
              </div>
            );
          })
        : blocks.map((block, i) => <Fragment key={block.id}>{section(block, tones[i % tones.length])}</Fragment>)}
      <div className="lv-foot">
        <span>Hours</span>
        <span>Directions</span>
        <span>Contact</span>
      </div>
    </div>
  );
}

/** More stock photos for each trade, besides its main one: another trade's from public/live, or one from public/examples. */
const others: Record<string, string[]> = {
  contractors: ["examples/bath", "live/decks", "examples/addition"],
  "home-builders": ["live/framing", "live/contractors", "examples/contractors"],
  "kitchens-baths": ["examples/bath", "examples/contractors", "examples/plumbing-sink"],
  framing: ["examples/framing-lumber", "examples/addition", "live/home-builders"],
  roofing: ["live/home-builders", "live/contractors", "examples/house-outside"],
  siding: ["live/contractors", "live/home-builders", "examples/house-outside"],
  decks: ["made/fourpost-wide", "examples/patio", "live/landscaping"],
  landscaping: ["examples/patio", "made/fourpost-wide", "examples/fence-rail"],
  fencing: ["examples/fence-cedar", "examples/fence-rail", "examples/fence-steel"],
  concrete: ["examples/fence-cedar", "examples/patio", "live/excavation"],
  excavation: ["live/concrete", "live/framing", "examples/fence-rail"],
  masonry: ["examples/fence-steel", "examples/patio", "live/home-builders"],
  hvac: ["examples/plumbing", "examples/addition", "live/siding"],
  plumbing: ["examples/plumbing-sink", "examples/plumbing", "examples/plumbing-valve"],
  electrical: ["examples/electrical", "live/decks", "examples/contractors"],
  painting: ["live/siding", "live/windows-doors", "examples/house-outside"],
  flooring: ["examples/contractors", "live/kitchens-baths", "examples/bath"],
  "windows-doors": ["live/siding", "examples/house-outside", "live/contractors"],
};

const isJpg = (name: string) => !name.startsWith("examples/");

/** One photo in a section, the trade's own first and then its others. */
function Tile({ type, at }: { type: string; at: number }) {
  const all = [`live/${type}`, ...(others[type] ?? others.contractors)];
  const name = all[at % all.length];
  return (
    <span className="lv-tile">
      <Image src={`/${name}.${isJpg(name) ? "jpg" : "webp"}`} alt="" fill sizes="16rem" />
    </span>
  );
}

function Tiles({ type, count, start = 0 }: { type: string; count: number; start?: number }) {
  return Array.from({ length: count }, (_, i) => <Tile key={i} type={type} at={i + start} />);
}

function Lines({ rows }: { rows: [string, string][] }) {
  return (
    <div className="lv-lines">
      {rows.map(([label, value]) => (
        <p key={label}>
          <span>{curly(label)}</span>
          <span>{curly(value)}</span>
        </p>
      ))}
    </div>
  );
}

function Body({ block, type, town }: { block: Block; type: string; town: string }): ReactNode {
  switch (block.variant) {
    case "rows":
      return <Lines rows={(block.rows ?? []).map(([label, value]) => [label, value === "✓" ? "Yes" : value])} />;
    case "bars":
      return <Lines rows={builtLines[`${type}/${block.id}`] ?? builtLines[block.id] ?? builtLines.news} />;
    case "cards":
      return (
        <div className="lv-three">
          {block.items?.map((item, i) => (
            <div key={item} className="lv-card">
              <Tile type={type} at={i} />
              <p className="lv-h3">{item}</p>
            </div>
          ))}
        </div>
      );
    case "gallery":
      return (
        <div className="lv-mosaic">
          <Tiles type={type} count={4} />
        </div>
      );
    case "social":
      return (
        <div className="lv-four">
          <Tiles type={type} count={4} start={1} />
        </div>
      );
    case "products":
      return (
        <div className="lv-three">
          {builtProducts.map(([item, price], i) => (
            <div key={item}>
              <Tile type={type} at={i + 3} />
              <p className="lv-item">
                <span>{item}</span>
                <span>{price}</span>
              </p>
            </div>
          ))}
        </div>
      );
    case "team":
      return (
        <div className="lv-three">
          {(builtTeam[type] ?? builtTeam.contractors).map((job, i) => (
            <div key={job} className="lv-person">
              <span className="lv-face" data-art={i % 4} />
              <p className="lv-h3">{job}</p>
            </div>
          ))}
        </div>
      );
    case "form":
      return (
        <div className="lv-form">
          {block.items?.map((item) => (
            <span key={item} className="lv-input">
              {item}
            </span>
          ))}
          <span className="lv-btn">{block.button}</span>
        </div>
      );
    case "email":
      return (
        <div className="lv-form lv-form-row">
          <span className="lv-input">Email</span>
          <span className="lv-btn">Sign up</span>
        </div>
      );
    case "chips":
      return (
        <div className="lv-chips">
          {block.items?.map((item, i) => (
            <span key={item} data-on={i === 1 || undefined}>
              {item}
            </span>
          ))}
        </div>
      );
    case "slots":
      return (
        <div className="lv-chips lv-slots">
          {block.items?.map((item, i) => (
            <span key={item} data-on={i === 1 || undefined}>
              {item}
            </span>
          ))}
        </div>
      );
    case "callout":
      return <span className="lv-btn lv-btn-big">{block.button}</span>;
    case "stats":
      return (
        <div className="lv-stats">
          {block.rows?.map(([value, label]) => (
            <p key={label}>
              <span className="lv-big">{value}</span>
              <span>{label}</span>
            </p>
          ))}
        </div>
      );
    case "steps":
      return (
        <div className="lv-three">
          {block.items?.map((item, i) => (
            <p key={item} className="lv-step">
              <span className="lv-big">{i + 1}</span>
              <span>{item}</span>
            </p>
          ))}
        </div>
      );
    case "quotes":
      return (
        <div className="lv-quote">
          <p className="lv-h3">&ldquo;Your best review goes here, in your customer&rsquo;s own words.&rdquo;</p>
          <p>From your Google reviews</p>
        </div>
      );
    case "faq":
      return (
        <div className="lv-lines lv-faq">
          {(
            builtQuestions[type] ?? ["How soon can you start?", "What does it cost?", "Do you come to my town?"]
          ).map((question) => (
            <p key={question}>
              <span>{curly(question)}</span>
              <span>+</span>
            </p>
          ))}
        </div>
      );
    case "media":
      return (
        <div className="lv-video">
          <Tiles type={type} count={1} start={type.length} />
          <span className="lv-play" />
        </div>
      );
    case "map":
      return (
        <div className="lv-map">
          <span className="lv-pin">{town}</span>
          <p>{[town, ...(areas.find((area) => area.city === town)?.nearby ?? []).slice(0, 3)].join(", ")}</p>
        </div>
      );
    case "logos":
      return (
        <div className="lv-logos">
          {block.items?.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
      );
    case "compare":
      return (
        <div className="lv-compare">
          <Tile type={type} at={0} />
          <Tile type={type} at={0} />
          <span>Before</span>
          <span>After</span>
        </div>
      );
    case "chat":
      return (
        <div className="lv-chat">
          <p>Can you come look Thursday?</p>
          <p>We can. Morning or afternoon?</p>
        </div>
      );
    case "calendar":
      return (
        <div className="lv-cal">
          {Array.from({ length: 21 }, (_, i) => (
            <span key={i} data-on={[4, 12, 18].includes(i) || undefined}>
              {i + 1}
            </span>
          ))}
        </div>
      );
    case "split":
      return (
        <div className="lv-split">
          <Tiles type={type} count={1} start={1} />
        </div>
      );
    case "banner":
      return null;
  }
}
