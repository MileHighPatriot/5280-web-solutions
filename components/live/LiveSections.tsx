import { type CSSProperties, Fragment, type ReactNode } from "react";
import { liveFonts } from "@/components/live/fonts";
import { presetFor } from "@/components/live/LiveSite";
import { areas } from "@/data/areas";
import type { Block } from "@/data/blueprint";
import { builtCopy, builtLines, builtProducts, builtQuestions, builtTeam } from "@/data/liveSites";

/** The backgrounds take turns down the page: a card tone, the site's paper, a dark band, paper again. */
const tones = ["card", "paper", "band", "paper"];
/** With sections side by side, one row starts where the last left off, so no two that touch match. */
const rowTones = ["card", "paper", "band"];
const toneInRow = (row: number, column: number) => rowTones[(column + 2 * row) % 3];

/**
 * The rest of a preview site's homepage: a real, styled section for each feature on a blueprint.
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
          <p className="lv-h2">{curl(title)}</p>
          {line ? <p className="lv-line">{curl(line)}</p> : null}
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

const curl = (text: string) => text.replaceAll("'", "\u2019");

/** Stand-ins for photos: flat shapes in the site's own colors. */
function Tiles({ count, start = 0 }: { count: number; start?: number }) {
  return Array.from({ length: count }, (_, i) => <span key={i} className="lv-tile" data-art={(i + start) % 4} />);
}

function Lines({ rows }: { rows: [string, string][] }) {
  return (
    <div className="lv-lines">
      {rows.map(([label, value]) => (
        <p key={label}>
          <span>{curl(label)}</span>
          <span>{curl(value)}</span>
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
              <span className="lv-tile" data-art={i % 4} />
              <p className="lv-h3">{item}</p>
            </div>
          ))}
        </div>
      );
    case "gallery":
      return (
        <div className="lv-mosaic">
          <Tiles count={4} />
        </div>
      );
    case "social":
      return (
        <div className="lv-four">
          <Tiles count={4} start={1} />
        </div>
      );
    case "products":
      return (
        <div className="lv-three">
          {(builtProducts[type] ?? builtProducts.retail).map(([item, price], i) => (
            <div key={item}>
              <span className="lv-tile" data-art={(i + 3) % 4} />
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
            builtQuestions[type] ?? ["How soon can you fit me in?", "What does it cost?", "Do you come to my town?"]
          ).map((question) => (
            <p key={question}>
              <span>{curl(question)}</span>
              <span>+</span>
            </p>
          ))}
        </div>
      );
    case "media":
      return (
        <div className="lv-video">
          <Tiles count={1} start={type.length} />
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
          <Tiles count={2} />
          <span>Before</span>
          <span>After</span>
        </div>
      );
    case "chat":
      return (
        <div className="lv-chat">
          <p>Are you open Saturday?</p>
          <p>We are, until two. Come on by!</p>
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
          <Tiles count={1} start={1} />
        </div>
      );
    case "banner":
      return null;
  }
}
