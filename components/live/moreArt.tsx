import { range, round } from "@/components/live/art";

/** The other nine drawings (see art.tsx). Same rules: hand-drawn SVG, flat color, a few KB each. */

/** One paw print, toes up. */
function Paw({ x, y, turn }: { x: number; y: number; turn: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <ellipse cx="0" cy="5" rx="10" ry="8" />
      <ellipse cx="-11" cy="-6" rx="4.4" ry="6" />
      <ellipse cx="-4" cy="-12" rx="4.4" ry="6.4" />
      <ellipse cx="4.6" cy="-12" rx="4.4" ry="6.4" />
      <ellipse cx="11.4" cy="-6" rx="4.4" ry="6" />
    </g>
  );
}

/** Concrete: a wet slab from above, a broom halfway across it, and a cat who couldn't wait. */
export function SlabArt() {
  return (
    <>
      <svg viewBox="0 0 1280 728" preserveAspectRatio="xMaxYMid slice" className="lv-scene">
        <path d="M690 0h590v404H690z" fill="#c3c1ba" />
        <path d={range(73).map((i) => `M${694 + i * 8} 0v404`).join("")} stroke="#b0aea6" strokeWidth="2.6" />
        <path d="M688 0v728M1010 0v728M688 560H1280" stroke="#a3a19a" strokeWidth="7" />
        <path d="M692 0v728M1014 0v728M688 564H1280" stroke="#e6e4df" strokeWidth="2.5" />
        {/* Form boards, still on. */}
        <path d="M600 0h22v728h-22z" fill="#d99a4e" />
        <path d="M622 0h8v728h-8z" fill="#a86a2b" />
        <path d="M600 690h680v38H600z" fill="#d99a4e" />
        <path d="M600 682h680v8H600z" fill="#a86a2b" />
        <path d="M566 96h34v20h-34zM566 340h34v20h-34zM566 584h34v20h-34z" fill="#a86a2b" />
        <g fill="#8f8d86">
          {[
            [664, 640, 62],
            [712, 596, 40],
            [766, 598, 74],
            [812, 548, 44],
            [866, 548, 72],
            [914, 500, 40],
            [968, 494, 70],
            [1008, 442, 34],
          ].map(([x, y, turn]) => (
            <Paw key={x} x={x} y={y} turn={turn} />
          ))}
        </g>
      </svg>
      <svg viewBox="0 0 1280 728" preserveAspectRatio="xMaxYMid slice" className="lv-piece lv-scene">
        {/* The broom, pulled this way. */}
        <path d="m1000 404 150 372" stroke="#ff6a2b" strokeWidth="19" />
        <path d="m995 406 150 372" stroke="#ff9a63" strokeWidth="5" />
        <path d="M796 388h352v30H796z" fill="#b9702f" />
        <path d="M796 388h352v9H796z" fill="#dd9a55" />
        <path d="M802 372h340v18H802z" fill="#2d3136" />
        <path d={range(34).map((i) => `M${806 + i * 10} 366v16`).join("")} stroke="#2d3136" strokeWidth="5" />
        <path d="M974 384h52v38h-52z" fill="#2d3136" />

        {/* The cat, from above. */}
        <g transform="translate(1072 330) rotate(24)">
          <path d="M-4 66c30 40 84 32 86-6 0-24-26-30-34-14" stroke="#16181b" strokeWidth="19" fill="none" strokeLinecap="round" />
          <ellipse cx="0" cy="26" rx="42" ry="58" fill="#16181b" />
          <path d="M-34-48-38-92l28 16h20l28-16-4 44Z" fill="#16181b" />
          <ellipse cx="0" cy="-46" rx="38" ry="34" fill="#16181b" />
          <path d="M-31-78-33-86l12 7ZM31-78l2-8-12 7Z" fill="#ff9aa2" />
          <path d="M-22-58h12M10-58h12" stroke="#d8f23c" strokeWidth="7" strokeLinecap="round" />
          <path d="M-5-70h10l-5 6Z" fill="#ff9aa2" />
          <path d="M-14-4c10 6 20 6 30 0M-18 18c12 7 26 7 38 0" stroke="#33383e" strokeWidth="5" fill="none" strokeLinecap="round" />
        </g>
      </svg>
    </>
  );
}

/** Excavation: a very neat hole, a machine on the edge of it, and what was down there. */
export function DigArt() {
  const link = (x: number, y: number, turn: number, w = 60) => (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path
        d={`M0-6h${w}a10 10 0 1 1 6 12 10 10 0 1 1-6 0H0a10 10 0 1 1-6-12 10 10 0 1 1 6 0Z`}
      />
    </g>
  );
  return (
    <>
      <svg viewBox="0 0 1280 728" preserveAspectRatio="xMaxYMax slice" className="lv-scene lv-dirt">
        <path d="M0 428h1280v300H0z" fill="#8a4a1f" />
        <path d="M0 500c180-18 330 14 520-2s400-10 760 6v224H0z" fill="#6d3717" />
        <path d="M0 596c200 20 420-16 640 4s420 14 640-10v138H0z" fill="#4c2511" />
        <path d="M0 426h1280v26H0z" fill="#4f8a34" />
        <path d={range(40).map((i) => `M${i * 33} 428l7-15 7 15`).join("")} fill="#4f8a34" />
        {/* The hole. */}
        <path d="M604 404h300v216H604z" fill="#ffc321" />
        <path d="M604 426h16v194h-16zM888 426h16v194h-16zM604 604h300v16H604z" fill="#3a1b0b" opacity="0.5" />
        {/* Somebody much older. */}
        <g fill="#ffeecb">
          <path d="M206 640c0-34 26-54 62-54 40 0 72 14 92 36 8 8 4 18-6 18h-42l-6 12h-30l-8-12-12 24h-26c-14 0-24-10-24-24Z" />
          {link(120, 636, 6, 52)}
          {link(52, 662, -22, 44)}
          {link(414, 652, -12, 48)}
          {link(486, 672, 14, 40)}
          {link(1010, 668, -8, 70)}
          {link(1110, 640, 22, 44)}
        </g>
        <circle cx="258" cy="618" r="9" fill="#4c2511" />
        <path d="m318 640 7 12 7-12ZM334 640l7 12 7-12Z" fill="#ffeecb" />
        <g fill="#b06a35">
          <path d="M700 676c10-18 40-18 50 0 6 12-56 14-50 0ZM980 540c8-14 34-14 42 0 6 10-48 12-42 0ZM1180 556c12-16 40-12 48 4 4 12-54 12-48-4ZM420 540c10-14 34-12 40 2 4 10-46 10-40-2Z" />
        </g>
        {/* Somebody called 811. */}
        <path d="M566 428v-52M534 428v-52M938 428v-44" stroke="#2a1a05" strokeWidth="4" />
        <path d="M566 376h30v20h-30z" fill="#1f6fd6" />
        <path d="M534 376h30v20h-30z" fill="#e33d2c" />
        <path d="M938 384h30v20h-30z" fill="#1f6fd6" />
      </svg>
      <svg viewBox="0 0 1280 728" preserveAspectRatio="xMaxYMax slice" className="lv-piece lv-scene lv-dirt">
        <path d="m1068 262-150-106-112 100 32 34 88-78 118 92Z" fill="#c9360f" />
        <path d="m1068 262-150-106-20 18 146 124Z" fill="#ef5a26" />
        <path d="m820 246 34 14-8 196h-36Z" fill="#ef5a26" />
        <path d="m836 254 18 6-8 196h-16Z" fill="#c9360f" />
        <path d="m888 190-52 92M1020 262l-86-56" stroke="#dfe3e6" strokeWidth="10" />
        <path d="M790 446h74v34c0 34-24 54-58 54-26 0-42-14-46-36l30-6Z" fill="#2b2119" />
        <path d="M790 446h74v14h-74z" fill="#54443a" />
        <path d="m762 500-10 14 16-4M778 524l-6 16 16-8M800 534l0 16 12-12" stroke="#2b2119" strokeWidth="7" fill="none" />
        <path d="M796 446c10-22 48-26 62 0Z" fill="#6d3717" />
        <circle cx="838" cy="262" r="13" fill="#2b2119" />
        <circle cx="918" cy="168" r="14" fill="#2b2119" />
        {/* The house of the machine. */}
        <path d="M984 216h96v110h-96z" fill="#ef5a26" />
        <path d="M998 184h70c8 0 12 4 14 12l12 62h-96Z" fill="#2b2119" />
        <path d="M1006 194h58l10 58h-68Z" fill="#c8eef0" />
        <path d="M1034 194v58" stroke="#2b2119" strokeWidth="6" />
        <path d="M1080 238h130c22 0 34 14 34 34v58h-260v-62h96Z" fill="#ef5a26" />
        <path d="M1200 238h10c22 0 34 14 34 34v58h-44z" fill="#c9360f" />
        <path d="M1104 262h72M1104 280h72M1104 298h72" stroke="#c9360f" strokeWidth="8" />
        <path d="M984 318h260v14H984z" fill="#2b2119" />
        <path d="M1150 206h12v32h-12z" fill="#2b2119" />
        <path d="M1060 332h110v24h-110z" fill="#54443a" />
        <path d="M982 356h270a36 36 0 0 1 0 72H982a36 36 0 0 1 0-72Z" fill="#2b2119" />
        <g fill="#8a7665">
          <circle cx="984" cy="392" r="21" />
          <circle cx="1250" cy="392" r="21" />
          {range(4).map((i) => (
            <circle key={i} cx={1044 + i * 49} cy="402" r="12" />
          ))}
        </g>
      </svg>
    </>
  );
}

/** Masonry: a hearth with its fire going, and the wall still coming up around it. */
export function HearthArt() {
  // Rows of brick from the bottom up; each entry is where the wall ends on the right.
  const ends = [600, 600, 600, 600, 600, 600, 600, 600, 600, 600, 600, 572, 544, 516, 460, 404, 348];
  const tones = ["#c9593a", "#b84a2e", "#d86f4a", "#a63f26"];
  const brick = 56;
  const high = 26;
  const paths: Record<string, string[]> = Object.fromEntries(tones.map((tone) => [tone, []]));
  ends.forEach((end, r) => {
    const y = 534 - r * high;
    const shift = (r % 2) * (brick / 2);
    range(11).forEach((n) => {
      const a = Math.max(40, 40 + n * brick - shift);
      const b = Math.min(end, 40 + (n + 1) * brick - shift);
      if (b - a > 14) paths[tones[(n * 3 + r * 5 + ((n * r) % 3)) % 4]].push(`M${a + 2} ${y + 2}h${b - a - 4}v22h${4 - b + a}z`);
    });
  });
  const wedge = (i: number) => {
    const at = (r: number, a: number) => `${round(320 + Math.cos(a) * r)} ${round(388 - Math.sin(a) * r)}`;
    const from = (i / 15) * Math.PI + 0.014;
    const to = ((i + 1) / 15) * Math.PI - 0.014;
    return `M${at(136, from)}L${at(192, from)}L${at(192, to)}L${at(136, to)}Z`;
  };
  const jamb = range(6).flatMap((i) => [128, 456].map((x) => `M${x} ${390 + i * 29}h56v25h-56z`));
  return (
    <>
      <span className="lv-ground lv-lot" />
      <svg viewBox="0 0 640 560" className="lv-piece lv-stand lv-hearth">
        <path
          d={`M38 560V118H${ends[16]}V144H${ends[15]}V170H${ends[14]}V196H${ends[13]}V222H${ends[12]}V248H${ends[11]}V274H602V560Z`}
          fill="#f0d7bb"
        />
        {tones.map((tone) => (
          <path key={tone} d={paths[tone].join("")} fill={tone} />
        ))}
        <path d="M124 560V388a196 196 0 0 1 392 0v172Z" fill="#f0d7bb" />
        <path d="M184 560V388a136 136 0 0 1 272 0v172Z" fill="#2a0b06" />
        <path d={range(15).map(wedge).join("") + jamb.join("")} fill="#e88a5e" />
        <path d={[7].map(wedge).join("")} fill="#ffcf9a" />
        {/* The fire. */}
        <path d="M320 336c64 58 98 104 78 162-10 28-40 40-78 40s-70-12-80-42c-14-46 24-68 30-108 22 14 28 32 28 50 18-24 26-56 22-102Z" fill="#ff7a2f" />
        <path d="M322 414c34 36 50 62 38 94-6 16-22 24-42 24s-38-8-42-26c-6-28 16-40 18-64 14 10 18 20 18 32 8-16 12-34 10-60Z" fill="#ffd06b" />
        <path d="m226 524 188 20M414 522l-188 24" stroke="#7a3b1e" strokeWidth="22" strokeLinecap="round" />
        <path d="M40 548h560v12H40z" fill="#f0d7bb" />
        {/* The next brick, buttered, and the trowel. */}
        <g transform="translate(416 116) rotate(-14)">
          <path d="M0 0h72v30H0z" fill="#d86f4a" />
          <path d="M-12 0c-6 8-4 24 0 30h16V0Z" fill="#fff1dd" />
          <path d="M0 0h72v7H0z" fill="#ec9a72" />
        </g>
        <path d="M130 118c10-22 40-30 66-20 22-10 50 0 56 20Z" fill="#fff1dd" />
        <path d="m190 92 122-34-34-20Z" fill="#dfe3e8" />
        <path d="m312 58-34-20-88 54Z" fill="#b8c0cb" />
        <path d="m300 46 18-14h20" stroke="#8b95a3" strokeWidth="9" fill="none" strokeLinejoin="round" />
        <path d="M334 32h62" stroke="#ffcf9a" strokeWidth="19" strokeLinecap="round" />
      </svg>
    </>
  );
}

/** Heating and cooling: the thermostat. */
export function DialArt() {
  const at = (r: number, a: number) => `${round(280 + Math.cos(a) * r)} ${round(280 + Math.sin(a) * r)}`;
  // Around the dial from the lower left, over the top, to the lower right.
  const turn = (t: number) => ((135 + t * 270) * Math.PI) / 180;
  const arc = (from: number, to: number, r = 214) =>
    `M${at(r, turn(from))}A${r} ${r} 0 ${(to - from) * 270 > 180 ? 1 : 0} 1 ${at(r, turn(to))}`;
  return (
    <>
      <svg viewBox="0 0 560 560" className="lv-under lv-dial">
        {[640, 510, 390].map((r, i) => (
          <circle key={r} cx="280" cy="280" r={r} fill={["#264cdf", "#2f58ea", "#3c67f5"][i]} />
        ))}
      </svg>
      <svg viewBox="0 0 560 560" className="lv-piece lv-dial">
        <circle cx="280" cy="280" r="276" fill="#fff" />
        <circle cx="280" cy="280" r="276" fill="none" stroke="#c9d6ff" strokeWidth="8" />
        <circle cx="280" cy="280" r="250" fill="#101f63" />
        <path d={arc(0, 1)} stroke="#22357f" strokeWidth="30" fill="none" strokeLinecap="round" />
        <path d={arc(0, 0.3)} stroke="#8fdcff" strokeWidth="30" fill="none" strokeLinecap="round" />
        <path d={arc(0.7, 1)} stroke="#ff7a45" strokeWidth="30" fill="none" strokeLinecap="round" />
        <path
          d={range(41)
            .map((i) => `M${at(182, turn(i / 40))}L${at(i % 5 ? 172 : 162, turn(i / 40))}`)
            .join("")}
          stroke="#7f95e6"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="280" cy="66" r="26" fill="#fff" />
        <circle cx="280" cy="66" r="12" fill="#101f63" />
        <text x="287" y="338" textAnchor="middle" fontSize="176" fill="#fff" className="lv-degrees">
          68°
        </text>
        {/* Cold on one side, warm on the other. */}
        <path
          d="M196 404v44M177 415l38 22M177 437l38-22"
          stroke="#8fdcff"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path d="M364 400c20 18 28 32 22 46-4 10-12 14-22 14s-18-4-22-14c-4-14 8-20 10-32 6 4 8 8 8 12 4-8 6-16 4-26Z" fill="#ff7a45" />
        <path d="M262 420h36v14h-36z" fill="#fff" />
      </svg>
    </>
  );
}

/** Plumbing: a long run of copper, a valve, and a last drop for the duck. */
export function PipeArt() {
  const run = (d: string) => (
    <>
      <path d={d} stroke="#8f4116" strokeWidth="38" fill="none" strokeLinejoin="round" />
      <path d={d} stroke="#cf6f33" strokeWidth="28" fill="none" strokeLinejoin="round" />
      <path d={d} stroke="#f3ad75" strokeWidth="7" fill="none" strokeLinejoin="round" transform="translate(-5 -5)" />
    </>
  );
  return (
    <>
      <span className="lv-ground lv-lot" />
      <svg viewBox="0 0 560 520" className="lv-under lv-stand lv-run">
        {run("M-2400 440H470")}
        <path
          d="M-1690 416h44v48h-44zM-1130 416h44v48h-44zM-610 416h44v48h-44zM-210 416h44v48h-44zM96 416h44v48H96z"
          fill="#b0561f"
        />
      </svg>
      <svg viewBox="0 0 560 520" className="lv-piece lv-stand lv-pipe">
        {run("M330 440H440a40 40 0 0 0 40-40V110a40 40 0 0 0-40-40H250")}
        <path d="M386 416h44v48h-44zM456 340h48v44h-48zM456 126h48v44h-48zM386 46h44v48h-44z" fill="#b0561f" />
        {/* A quarter turn: the lever across the pipe means it's shut. */}
        <path d="M450 222h60v76h-60z" fill="#e2b04a" />
        <path d="M442 214h76v18h-76zM442 288h76v18h-76z" fill="#b98524" />
        <circle cx="480" cy="260" r="17" fill="#b98524" />
        <path d="M480 248h-138a12 12 0 0 0 0 24h138Z" fill="#e5342a" />
        <circle cx="480" cy="260" r="8" fill="#fff1d0" />
        {/* The faucet. */}
        <path d="M206 44h56v52h-56z" fill="#e2b04a" />
        <path d="M210 50h-22c-34 0-56 22-56 56v26h44v-22c0-10 6-16 16-16h18Z" fill="#e2b04a" />
        <path d="M126 128h56v16h-56z" fill="#b98524" />
        <path d="M222 44V22h20v22z" fill="#b98524" />
        <path d="M188 10h88a10 10 0 0 1 0 20h-88a10 10 0 0 1 0-20Z" fill="#e5342a" />
        <path d="M154 176c14 20 20 30 20 40a20 20 0 0 1-40 0c0-10 6-20 20-40Z" fill="#1f93c9" />
        <path d="M145 214c0 7 4 11 9 13" stroke="#bfeaf8" strokeWidth="5" fill="none" strokeLinecap="round" />
        {/* The bucket. */}
        <path d="M34 322h240l-26 178a12 12 0 0 1-12 10H72a12 12 0 0 1-12-10Z" fill="#8fa9b2" />
        <path d="M190 322h84l-26 178a12 12 0 0 1-12 10h-36c10-60 8-120-10-188Z" fill="#6f8a94" />
        <ellipse cx="154" cy="322" rx="124" ry="25" fill="#dbe7ea" />
        <ellipse cx="154" cy="324" rx="110" ry="18" fill="#1f93c9" />
        <path d="M46 376h216M58 456h192" stroke="#5d7781" strokeWidth="6" />
        <path d="M36 330C10 420 40 448 60 420" stroke="#5d7781" strokeWidth="6" fill="none" />
        {/* The duck. */}
        <path d="M92 322c-14-22-6-40 10-38 8 8 20 10 34 6-14-32 4-60 32-60 26 0 42 22 38 48 14 12 14 30 4 44Z" fill="#ffd23e" />
        <path d="M204 262c14-4 28 0 30 8-6 10-22 12-34 8Z" fill="#ff7a2f" />
        <circle cx="180" cy="256" r="6" fill="#07343a" />
        <path d="M122 306c16 10 38 8 48-8" stroke="#e0a81c" strokeWidth="7" fill="none" strokeLinecap="round" />
      </svg>
    </>
  );
}

/** Electrical: three wires in, one very large bulb on. */
export function BulbArt() {
  const wires = [
    ["#8d8a80", 0],
    ["#fff6da", 26],
    ["#3fae5a", 52],
  ] as const;
  return (
    <>
      <svg viewBox="0 0 460 640" className="lv-under lv-stand lv-bulb">
        {[620, 450, 310].map((r, i) => (
          <circle key={r} cx="230" cy="214" r={r} fill={["#221d10", "#362c10", "#574510"][i]} />
        ))}
        {wires.map(([tone, dy]) => (
          <path
            key={tone}
            d={`M-2400 ${566 + dy}H60C130 ${566 + dy} ${150 + dy * 0.5} ${566 + dy} ${186 + dy * 0.8} ${540 + dy * 0.3}`}
            stroke={tone}
            strokeWidth="15"
            fill="none"
          />
        ))}
      </svg>
      <svg viewBox="0 0 460 640" className="lv-piece lv-stand lv-bulb">
        <path
          d="M230 18c114 0 196 86 196 192 0 74-36 120-72 160-22 26-34 46-34 78H140c0-32-12-52-34-78-36-40-72-86-72-160C34 104 116 18 230 18Z"
          fill="#ffd426"
        />
        <path
          d="M230 52c94 0 160 70 160 158 0 60-30 98-62 134-20 24-32 44-36 72H168c-4-28-16-48-36-72-32-36-62-74-62-134C70 122 136 52 230 52Z"
          fill="#ffe264"
        />
        <path d="M112 128c18-32 46-52 82-58" stroke="#fffbe6" strokeWidth="17" fill="none" strokeLinecap="round" />
        {/* The filament. */}
        <path d="M204 448v-92l-52-116M256 448v-92l52-116" stroke="#8a6a08" strokeWidth="7" fill="none" />
        <path
          d="M152 240c8-34 22-34 26 0s18 34 26 0 22-34 26 0 18 34 26 0 22-34 26 0 18 34 26 0"
          stroke="#fff"
          strokeWidth="13"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M218 330h24v118h-24z" fill="#ffd426" />
        {/* The base. */}
        <path d="M136 444h188v24a10 10 0 0 1-10 10H146a10 10 0 0 1-10-10Z" fill="#c9bfa4" />
        <path d="M142 484h176v22H142zM148 512h164v22H148zM156 540h148v22H156z" fill="#a89d80" />
        <path d="M142 484h176v8H142zM148 512h164v8H148zM156 540h148v8H156z" fill="#d9d0b6" />
        <path d="M168 568h124l-22 34h-80Z" fill="#6b624b" />
        <path d="M196 602h68v18a10 10 0 0 1-10 10h-48a10 10 0 0 1-10-10Z" fill="#a89d80" />
      </svg>
    </>
  );
}

/** Painting: three passes of the roller, and a can of the same red. */
export function RollerArt() {
  return (
    <>
      <svg viewBox="0 0 1280 728" preserveAspectRatio="xMaxYMax slice" className="lv-scene">
        <path
          d="M1112 34c30-10 60 6 90-4 30-8 54 4 78-2v700h-168ZM938 58c26-12 60 6 92-4 28-8 56 4 86-6v680H938ZM764 88c30-14 58 4 90-6 30-10 56 6 86-4v362c-10 8-16-6-26 2-12 10-18-8-30 0-14 10-22-6-36 2-12 8-20-8-32 0-16 10-26-8-52 2Z"
          fill="#ff4b2b"
        />
        <path d="M938 58v670M1112 34v694" stroke="#e63a1b" strokeWidth="6" />
        <path d="M786 120v300M1262 60v640M1082 90v610" stroke="#ff7257" strokeWidth="7" strokeLinecap="round" strokeDasharray="150 60 40 90" />
        <path d="M0 700h1280v28H0z" fill="#fff4f0" />
        <path d="M0 694h1280v8H0z" fill="#e9b3bf" />
      </svg>
      <svg viewBox="0 0 1280 728" preserveAspectRatio="xMaxYMax slice" className="lv-piece lv-scene">
        {/* The roller, at the end of its third pass. */}
        <path d="M936 466h34c14 0 22 8 22 22v26c0 12-6 20-18 22l-104 20c-12 2-18 10-18 22v32" stroke="#8b98a5" strokeWidth="13" fill="none" />
        <path d="M764 432h176a10 10 0 0 1 10 10v52a10 10 0 0 1-10 10H764a10 10 0 0 1-10-10v-52a10 10 0 0 1 10-10Z" fill="#d93414" />
        <path d="M764 440h176v18H764z" fill="#ff7257" />
        <path d="M940 436h14v64h-14zM750 436h14v64h-14z" fill="#fff4f0" />
        <path d="M838 604h28l8 96a22 22 0 0 1-44 0Z" fill="#1f59c4" />
        <path d="M836 604h32v18h-32z" fill="#0f3a8a" />
        {/* The can. */}
        <path d="M1032 548h176v152a10 10 0 0 1-10 10h-156a10 10 0 0 1-10-10Z" fill="#fff4f0" />
        <path d="M1166 548h42v152a10 10 0 0 1-10 10h-32z" fill="#e4d3d0" />
        <path d="M1032 588h176v74h-176z" fill="#3d0a12" />
        <ellipse cx="1120" cy="548" rx="94" ry="22" fill="#c9d1d9" />
        <ellipse cx="1120" cy="549" rx="80" ry="15" fill="#ff4b2b" />
        <path d="M1050 556c0 18 4 52 12 52s8-18 14-18 6 58 15 58 8-60 15-68c6-4 12 0 12-22Z" fill="#ff4b2b" />
        <path d="M1028 552C1000 450 1240 450 1212 552" stroke="#8b98a5" strokeWidth="6" fill="none" />
        <path d="M1090 608h60v34h-60z" fill="#ffd3dc" />
      </svg>
    </>
  );
}

/** Flooring: herringbone going down, and socks already on it. */
export function FloorArt() {
  const unit = 46;
  const long = 4;
  const tones = ["#b06a30", "#c07c3f", "#a05c26", "#cc8b4e"];
  const planks: Record<string, string[]> = Object.fromEntries(tones.map((tone) => [tone, []]));
  const add = (x: number, y: number, w: number, h: number, n: number) => {
    // Where its middle lands once the pattern is turned 45 degrees.
    const mx = ((x + w / 2 - (y + h / 2)) * unit) / Math.SQRT2;
    const my = ((x + w / 2 + (y + h / 2)) * unit) / Math.SQRT2;
    if (mx < -292 + my * 0.1 || mx > 430 || my < -70 || my > 800) return;
    planks[tones[((n % 4) + 4) % 4]].push(
      `M${round(x * unit + 1.5)} ${round(y * unit + 1.5)}h${w * unit - 3}v${h * unit - 3}h${3 - w * unit}z`,
    );
  };
  for (let row = -14; row < 26; row++) {
    for (let m = -5; m < 5; m++) {
      add(row + 2 * long * m, row, long, 1, row * 3 + m * 5);
      add(row + 2 * long * m, row - 2 * long + 1, 1, long, row * 2 + m * 3 + 1);
    }
  }
  const sock = (
    <>
      <path d="M-46 240C-54 150-60 70-52 0c6-50 30-74 58-70s46 30 46 76c0 70-8 150-8 234Z" fill="#fff6e8" />
      <path d="M-52 0c6-50 30-74 58-70s46 30 46 76l-1 12C20 8-18 6-53 14Z" fill="#d8402b" />
      <path
        d="M-54 48c34-8 70-6 105 2l-1 26c-34-8-69-10-103-2ZM-51 108c32-8 66-8 99-2l-1 26c-32-6-65-6-96 2ZM-48 168c30-6 62-6 94-2l-1 26c-31-4-62-4-91 2Z"
        fill="#1f6f8f"
      />
      <path d="M-46 226h90l2 60h-90z" fill="#d8402b" />
    </>
  );
  return (
    <>
      <svg viewBox="0 0 1280 728" preserveAspectRatio="xMaxYMid slice" className="lv-scene">
        <g transform="translate(930 0) rotate(45)">
          {tones.map((tone) => (
            <path key={tone} d={planks[tone].join("")} fill={tone} />
          ))}
        </g>
        <path
          d="M914 116c-14 60-18 120-14 190M960 84c-14 70-20 140-14 220M1066 70c-12 60-14 118-8 178M1112 96c-10 50-12 100-6 152"
          stroke="#ffe9cb"
          strokeWidth="9"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      <svg viewBox="0 0 1280 728" preserveAspectRatio="xMaxYMid slice" className="lv-piece lv-scene">
        <g transform="translate(960 372) rotate(-9)">{sock}</g>
        <g transform="translate(1096 318) rotate(7) scale(-1 1)">{sock}</g>
        <path d="M914 606c40 10 74 8 104-4l34 150H926ZM1024 560c34 14 70 14 106 4l30 188h-106Z" fill="#2b4a86" />
        <path d="M914 606c40 10 74 8 104-4l4 22c-32 12-68 14-108 4ZM1024 560c34 14 70 14 106 4l4 22c-36 10-72 10-108-4Z" fill="#456bb3" />
      </svg>
    </>
  );
}

/** Windows and doors: the front of a house, with both of them open. */
export function DoorArt() {
  return (
    <>
      <span className="lv-ground lv-lot" />
      <svg viewBox="0 0 640 560" className="lv-piece lv-stand lv-front">
        {/* The doorway, and the door standing open in it. */}
        <path d="M296 28h280v508H296z" fill="#fff8ea" />
        <path d="M322 54h228v482H322z" fill="#ff9a3d" />
        <path d="M322 54h228v482H322z" fill="#ffb85c" />
        <path d="M424 150a34 34 0 0 1 68 0l12 44h-92Z" fill="#fff1c9" />
        <path d="M455 54h6v62h-6z" fill="#2a1650" />
        <path d="M322 452h228v84H322z" fill="#c9672f" />
        <path d="m322 54 128 34v424l-128 24Z" fill="#ffd23e" />
        <path d="m322 54 128 34v424l-128 24Z" fill="none" stroke="#d9a413" strokeWidth="5" />
        <path d="m344 96 82 20v116l-82-6Z" fill="#fff8ea" />
        <path d="M385 106v124M344 162l82 10" stroke="#d9a413" strokeWidth="6" />
        <path d="m344 262 82 2v98l-82 6ZM344 398l82-8v90l-82 14Z" fill="#edb71f" />
        <circle cx="434" cy="318" r="9" fill="#2a1650" />
        <path d="M278 10h316v26H278z" fill="#2a1650" />
        <path d="M262 530h348v30H262z" fill="#8b6bd8" />
        <path d="M262 530h348v9H262z" fill="#b7a0ee" />

        {/* The window: bottom sash up, and a curtain going out for a look. */}
        <path d="M22 120h212v270H22z" fill="#fff8ea" />
        <path d="M42 140h172v230H42z" fill="#2a1650" />
        <path d="M42 140h172v122H42z" fill="#8fd3f4" />
        <path d="m42 226 64-86h40l-90 122H42zM150 262l64-84v44l-30 40Z" fill="#c4ebfb" />
        <path d="M42 196h172M42 256h172" stroke="#fff8ea" strokeWidth="12" />
        <path d="M128 140v116" stroke="#fff8ea" strokeWidth="9" />
        <path d="M50 262c30 20 32 50 14 84-12 24-40 34-74 34 26-22 40-44 38-68 0-22 4-38 22-50Z" fill="#ffd3dc" />
        <path d="M50 262c12 34 0 78-60 118 26-22 40-44 38-68 0-22 4-38 22-50Z" fill="#f3a9b9" />
        <path d="M10 104h236v20H10z" fill="#2a1650" />
        <path d="M6 398h244l-14 56H20Z" fill="#c9672f" />
        <path d="M6 398h244l-3 13H9Z" fill="#e58a4d" />
        <g fill="#2f8a57">
          <path d="M20 400c-8-30 12-46 24-34 4-22 30-22 34-2 10-22 36-18 38 2 10-20 38-18 40 2 12-18 36-12 38 6 14-10 36 0 30 26Z" />
        </g>
        <g fill="#ff5a4d">
          <circle cx="42" cy="362" r="13" />
          <circle cx="104" cy="356" r="13" />
          <circle cx="166" cy="360" r="13" />
          <circle cx="218" cy="374" r="12" />
        </g>
        <g fill="#ffd23e">
          <circle cx="74" cy="374" r="11" />
          <circle cx="136" cy="372" r="11" />
          <circle cx="194" cy="380" r="10" />
        </g>
        {/* Rain boots. */}
        <path d="M560 440h34v64h22c10 0 16 8 16 18v10h-72Z" fill="#e5342a" />
        <path d="M560 440h34v12h-34zM556 526h78v10h-78z" fill="#a81d17" />
        <path d="M596 446h28v58h0v4c10 0 12 8 12 14v8h-40Z" fill="#c9261d" />
      </svg>
    </>
  );
}
