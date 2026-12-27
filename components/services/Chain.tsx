import Sides from "@/components/stage/Sides";

/** One office task as a row of steps: yours, the part that runs on its own, then yours again. */
const steps = [
  { text: "You mark the job done", icon: "M7 21l9 9 17-20" },
  { text: "An invoice gets drafted", icon: "M10 5h14l7 7v23H10zM23 5v8h8M15 20h11M15 27h7" },
  { text: "You check it and send it", icon: "M5 19L35 6 27 35l-8-12zM19 23L35 6" },
];

/** Sizes are in --u, which whatever holds it sets. Styles: app/styles/spread.css. */
export default function Chain() {
  return (
    <div className="chain">
      <i className="chain-line" />
      {steps.map(({ text, icon }, i) => (
        <div key={text} className="chain-step" data-runs={i === 1 || undefined}>
          <Sides />
          <svg viewBox="0 0 40 40">
            <path d={icon} />
          </svg>
          <span>{text}</span>
        </div>
      ))}
    </div>
  );
}
