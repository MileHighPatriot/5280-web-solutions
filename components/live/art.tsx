/**
 * Flat illustrations for the example sites, one per trade. All hand-drawn SVG: they weigh a few KB
 * each, scale to any width, and never look like stock. The other nine are in moreArt.tsx.
 */

export const range = (n: number) => Array.from({ length: n }, (_, i) => i);
export const round = (n: number) => Math.round(n * 10) / 10;

function Pine({ x, y, h, fill }: { x: number; y: number; h: number; fill: string }) {
  const w = h * 0.52;
  // Three overlapping skirts and a trunk; (x, y) is the foot.
  return (
    <g fill={fill}>
      <rect x={x - h * 0.03} y={y - h * 0.14} width={h * 0.06} height={h * 0.14} />
      {[
        [0.12, 1],
        [0.36, 0.78],
        [0.6, 0.54],
      ].map(([up, size]) => (
        <path
          key={up}
          d={`M${x - (w * size) / 2} ${y - h * up}L${x} ${y - h * (up + 0.42)}L${x + (w * size) / 2} ${y - h * up}Z`}
        />
      ))}
    </g>
  );
}

/** Contractor: a house mid-remodel, with the addition framed 16 inches on center. The house is its own piece, so each layout can size it. */
export function HouseArt() {
  const wood = "#e3a55c";
  const green = "#123a33";
  return (
    <>
      {/* The left half is only ground, so a narrower screen can shrink the peaks behind the house and off the words. */}
      <svg viewBox="-640 0 1920 300" preserveAspectRatio="xMaxYMax slice" className="lv-ground lv-hills">
        <g transform="translate(0 -180)">
          <path d="M380 430 560 268l58 46 96-118 92 104 70-62 142 126 92-70 170 136Z" fill="#a5cbd8" />
          <path d="m714 196 40 45-22 16-20-12-24 14-16-14ZM560 268l27 21-20 14-22-6-13-4Z" fill="#fff" />
          <path d="M-640 404c180-20 440 72 640 26 160-46 300-52 470-34 220 24 420 18 810-6v90H-640Z" fill="#5d9a72" />
          <path d="M-640 446h1920v34H-640Z" fill="#3f7d5a" />
        </g>
      </svg>
      <svg viewBox="640 108 640 372" className="lv-piece lv-house">
        <Pine x={676} y={446} h={176} fill="#1f5a48" />
        <Pine x={728} y={450} h={120} fill="#17483b" />
        <Pine x={1246} y={450} h={210} fill="#1f5a48" />

        {/* The framed addition: plates, studs, rafters, and a first sheet of green sheathing. */}
        <g fill={wood}>
          <path d="M1024 268h176v9h-176zM1024 280h176v8h-176zM1024 438h176v8h-176z" />
          {range(9).map((i) => (
            <rect key={i} x={1026 + i * 21.4} y={280} width={6} height={162} />
          ))}
          {range(6).map((i) => (
            <path key={i} d={`M${1024 + i * 33} 270 ${1062 + i * 28} 178l7 3L${1031 + i * 33} 270Z`} />
          ))}
          <path d="M1058 172h152v9h-152z" />
        </g>
        <path d="M1024 352h64v88h-64z" fill="#4f9c78" />
        <path d="M1134 306h46v64h-46z" fill="#cfe6ee" stroke={wood} strokeWidth="7" />

        {/* The house. */}
        <path d="M984 150h38v74l-38-34Z" fill="#b4532a" />
        <path d="M778 262 906 140l128 122v184H778Z" fill="#fff" />
        <g stroke="#dbe6e4" strokeWidth="2">
          {range(12).map((i) => (
            <path key={i} d={`M778 ${276 + i * 14}h256`} />
          ))}
        </g>
        <path d="M906 112 752 258l16 17 138-131 138 131 16-17Z" fill={green} />
        <g fill="#ffd676" stroke={green} strokeWidth="6">
          <path d="M884 196h44v44h-44zM802 300h58v66h-58zM952 300h58v66h-58z" />
        </g>
        <path d="M831 300v66M802 333h58M981 300v66M952 333h58M906 196v44" stroke={green} strokeWidth="4" />
        <path d="M876 342h60v104h-60z" fill="#f0662a" />
        <path d="M888 354h36v30h-36z" fill="#ffd676" />
        <circle cx="926" cy="402" r="3.5" fill={green} />
        <path d="M856 318h100l12 16H844Z" fill={green} />
        <path d="M850 334h8v112h-8zM954 334h8v112h-8z" fill="#eef3f2" />
        <path d="M848 446h116v10H848z" fill="#c9d6d3" />
        <path d="M870 456h72l40 24H836Z" fill="#dfe8e4" />
        {/* Ladder against the wall. */}
        <path d="m1006 452 28-190M1024 452l28-190" stroke="#ffcd1c" strokeWidth="5" fill="none" />
        <path
          d={range(8)
            .map((i) => `M${1009 + i * 3.2} ${432 - i * 22}h18`)
            .join("")}
          stroke="#ffcd1c"
          strokeWidth="4"
        />
      </svg>
    </>
  );
}

const brick = "#b5452c";
const plaster = "#fff1d6";
const mustard = "#e7a62c";
const pine = "#1f6f6b";
const dusk = "#10153a";
const lit = "#ffe08a";

function Window({ x, y, w = 30, h = 40, on = true }: { x: number; y: number; w?: number; h?: number; on?: boolean }) {
  return (
    <g>
      <path d={`M${x} ${y}h${w}v${h}h${-w}z`} fill={on ? lit : "#4b5aa8"} stroke={dusk} strokeWidth="5" />
      <path d={`M${x} ${y + h / 2}h${w}`} stroke={dusk} strokeWidth="4" />
    </g>
  );
}

/** One and a half stories with a deep porch. (x, 300) is its front left corner. */
function Bungalow({ x, wall, roof, door }: { x: number; wall: string; roof: string; door: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M150 96h26v60h-26z" fill={brick} />
      <path d="M0 196h210v104H0z" fill={wall} />
      <path d="M-16 200 105 104l121 96-10 14L105 126-6 214Z" fill={roof} />
      <path d="m10 200 95-75 95 75Z" fill={wall} />
      <Window x={88} y={150} w={34} h={32} />
      <path d="M-10 214h230v14H-10z" fill={roof} />
      <Window x={28} y={240} w={44} h={38} />
      <path d="M96 238h34v62H96z" fill={door} />
      <Window x={148} y={240} w={36} h={38} on={false} />
      <path d="M0 228h12v72H0zM198 228h12v72h-12z" fill={plaster} stroke={dusk} strokeWidth="3" />
    </g>
  );
}

/** A Denver square: two full floors under a hipped roof. */
function Foursquare({ x, wall, roof, door }: { x: number; wall: string; roof: string; door: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M0 112h180v188H0z" fill={wall} />
      <path d="M-14 116 40 62h100l54 54Z" fill={roof} />
      <path d="M68 58h44l10 32H58Z" fill={wall} />
      <path d="M58 62 90 38l32 24Z" fill={roof} />
      <Window x={22} y={134} />
      <Window x={75} y={134} on={false} />
      <Window x={128} y={134} />
      <path d="M-6 200h192v13H-6z" fill={roof} />
      <Window x={22} y={234} w={52} h={40} />
      <path d="M108 230h42v70h-42z" fill={door} />
      <path d="M0 213h10v87H0zM170 213h10v87h-10z" fill={plaster} stroke={dusk} strokeWidth="3" />
    </g>
  );
}

/** Tall, narrow, and a little proud of itself. */
function Victorian({ x, wall, roof, door }: { x: number; wall: string; roof: string; door: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M0 122h128v178H0z" fill={wall} />
      <path d="M-14 128 64 14l78 114-14 6L64 40 0 134Z" fill={roof} />
      <path d="m8 126 56-82 56 82Z" fill={wall} />
      <circle cx="64" cy="96" r="14" fill={lit} stroke={dusk} strokeWidth="5" />
      <Window x={20} y={140} h={46} />
      <Window x={78} y={140} h={46} />
      <path d="M0 206h128v10H0z" fill={roof} />
      <Window x={18} y={230} w={40} h={44} on={false} />
      <path d="M78 228h34v72H78z" fill={door} />
    </g>
  );
}

/** The next one up. It's only lumber so far, with a little tree on top, the way framers finish a house. */
function Framed({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M0 218h64v78H0z" fill="#5fae83" />
      <g stroke="#ffc873" fill="none">
        <path
          d="M34 128v12M34 188v22M94 128v12M94 188v22M64 134v76M22 134v76M106 134v76M49 134v76M79 134v76M38 218v12M38 276v22M95 218v10M64 218v80M34 86v42M94 86v42M64 44v84"
          strokeWidth="4"
        />
        <path d="M17 140h34v48H17zM77 140h34v48H77zM16 230h42v46H16zM77 300v-72h36v72" strokeWidth="6" />
        <path d="M4 128v172M124 128v172M-2 213h132M-2 298h132" strokeWidth="8" />
        <path d="M-12 134 64 24l76 110M0 128h128" strokeWidth="9" />
      </g>
      <Pine x={64} y={24} h={30} fill={dusk} />
    </g>
  );
}

/** Home builders: a street at dusk with one house still going up. A tall window shows the last few houses, a wide one the whole street. */
export function StreetArt() {
  const tree = (x: number, r: number, h: number) => (
    <g key={x}>
      <path d={`M${x - 5} ${300 - h}h10v${h}h-10z`} fill={dusk} />
      <circle cx={x} cy={300 - h} r={r} fill="#3f8a5c" />
      <circle cx={x - r * 0.28} cy={300 - h - r * 0.26} r={r * 0.6} fill="#5aa974" />
    </g>
  );
  return (
    <svg viewBox="-1360 0 2720 340" preserveAspectRatio="xMaxYMax slice" className="lv-ground lv-street">
      <circle cx="1286" cy="92" r="78" fill="#ffe3b0" />
      {tree(-1182, 44, 92)}
      {tree(-662, 42, 104)}
      {tree(-8, 46, 100)}
      <Victorian x={-1340} wall={plaster} roof={dusk} door={mustard} />
      <Foursquare x={-1138} wall={pine} roof={brick} door={mustard} />
      <Bungalow x={-918} wall={plaster} roof={pine} door={brick} />
      <Victorian x={-624} wall={brick} roof={dusk} door={lit} />
      <Foursquare x={-452} wall={mustard} roof={pine} door={dusk} />
      <Bungalow x={-236} wall={brick} roof={dusk} door={plaster} />
      {tree(250, 44, 92)}
      {tree(674, 50, 112)}
      {tree(1096, 40, 86)}
      <Bungalow x={26} wall={pine} roof={dusk} door={mustard} />
      <Victorian x={290} wall={plaster} roof={brick} door={pine} />
      <Foursquare x={456} wall={brick} roof={dusk} door={plaster} />
      <Bungalow x={724} wall={mustard} roof={brick} door={dusk} />
      <Framed x={948} />
      <Foursquare x={1140} wall={plaster} roof={pine} door={brick} />
      {tree(1352, 46, 100)}
      <path d="M-1360 298h2720v42h-2720z" fill="#3f8a5c" />
      <path d="M-1360 316h2720v24h-2720z" fill={dusk} />
      <path
        d="M-1262 298h34v20h-34zM-1030 298h42v20h-42zM-822 298h34v20h-34zM-546 298h34v20h-34zM-344 298h42v20h-42zM-140 298h34v20h-34zM118 298h42v20h-42zM372 298h34v20h-34zM566 298h42v20h-42zM822 298h34v20h-34zM1028 298h34v20h-34zM1250 298h42v20h-42z"
        fill="#cfd5ef"
      />
    </svg>
  );
}

/** Kitchens: what's on the counter. Breadboards, a loaf, and a deep sink with a tall faucet. */
export function CounterArt() {
  return (
    <>
      <span className="lv-under lv-tile-wall" />
      <span className="lv-ground lv-counter" />
      <svg viewBox="0 0 700 420" className="lv-piece lv-stand lv-kitchen">
        <circle cx="262" cy="284" r="118" fill="#e9bd80" />
        <circle cx="262" cy="284" r="98" fill="none" stroke="#d6a05c" strokeWidth="6" />
        <path
          d="M50 404V156c0-18 12-28 30-30 16-2 22-9 22-22V46a20 20 0 0 1 40 0v58c0 13 6 20 22 22 18 2 30 12 30 30v248Z"
          fill="#b56a33"
        />
        <path
          d="M82 392c4-70-8-150 4-232M122 392c-6-90 6-160 0-250M160 392c-8-80 6-160-2-226"
          stroke="#9c5727"
          strokeWidth="5"
          fill="none"
        />
        <circle cx="122" cy="48" r="8" fill="#14473c" />

        {/* The loaf. */}
        <path d="M112 404c-22-66 40-118 140-118s162 52 140 118Z" fill="#a4521f" />
        <path d="M128 366c10-44 58-68 124-68s114 24 124 68c-60-20-188-20-248 0Z" fill="#d98b40" />
        <path
          d="M164 350c4-24 16-40 34-48 2 20-6 38-22 50ZM216 344c2-24 14-40 32-46 2 20-6 36-20 48ZM270 344c0-22 10-38 28-44 4 18-2 34-16 46ZM322 352c-2-20 6-36 22-42 6 16 2 32-10 46Z"
          fill="#ffe3b3"
        />
        <circle cx="418" cy="384" r="22" fill="#ffd23e" />
        <path d="M434 366c6-6 12-6 14-2-2 6-6 8-12 8Z" fill="#ffd23e" />
        <circle cx="411" cy="377" r="6" fill="#ffeb9c" />

        {/* The faucet, and the bowl in front of it. */}
        <path d="M640 404V148a64 64 0 0 0-128 0v36" stroke="#d39a2c" strokeWidth="24" fill="none" />
        <path d="M634 404V148a58 58 0 0 0-112-20" stroke="#ffdc8d" strokeWidth="6" fill="none" />
        <path d="M498 176h28v20h-28z" fill="#a8741a" />
        <path d="M506 196h12v112h-12z" fill="#cdeee4" />
        <path d="M640 246h44" stroke="#d39a2c" strokeWidth="14" strokeLinecap="round" />
        <path d="M426 300h258c-4 66-40 104-84 104h-90c-44 0-80-38-84-104Z" fill="#fff8ea" />
        <path d="M640 300h44c-4 66-40 104-84 104h-32c44-8 70-46 72-104Z" fill="#dde6da" />
        <ellipse cx="555" cy="300" rx="129" ry="20" fill="#eef3e8" />
        <ellipse cx="555" cy="301" rx="115" ry="13" fill="#93c6b7" />
        <ellipse cx="512" cy="302" rx="26" ry="5" fill="#fff" />
      </svg>
    </>
  );
}

/** Framing: a wall and its trusses, standing. A plumb bob, a level, and a square are on the job too. */
export function FramingArt() {
  const wood = "#f3b862";
  const truss = "M34 270 340 76 646 270M52 262H628M187 173 246 262 340 76 434 262 493 173";
  // Every 16 inches, leaving out the door and the window.
  const studs = range(15).filter((i) => i !== 7 && i !== 11 && i !== 12);
  return (
    <>
      <svg viewBox="0 0 720 500" className="lv-under lv-stand">
        <circle cx="430" cy="236" r="232" fill="#e5532d" />
      </svg>
      <span className="lv-ground lv-lot" />
      <svg viewBox="0 0 720 500" className="lv-piece lv-stand lv-walls">
        {["#6b4a32", "#8d6540", "#b98548"].map((tone, i) => (
          <path
            key={tone}
            d={truss}
            transform={`translate(${(3 - i) * 22} ${(i - 3) * 13})`}
            stroke={tone}
            strokeWidth="10"
            fill="none"
          />
        ))}
        <g fill="#c98c45">
          <path d="M306 298h9v42h-9zM340 298h9v42h-9zM500 298h9v30h-9zM540 298h9v30h-9zM500 402h9v72h-9zM540 402h9v72h-9z" />
        </g>
        <path d={truss} stroke={wood} strokeWidth="13" fill="none" />
        <g fill={wood}>
          <path d="M52 270h576v13H52zM52 286h576v13H52zM52 474h248v14H52zM388 474h240v14H388z" />
          {studs.map((i) => (
            <path key={i} d={`M${56 + i * 40} 298h11v177h-11z`} />
          ))}
          <path d="M296 334h100v24H296zM456 322h132v22H456zM456 394h132v11H456z" />
        </g>
        <path d="M296 346h100M456 333h132" stroke="#c98c45" strokeWidth="2.5" />
        <path d="M322 62h36v28l-18 12-18-12Z" fill="#dfe6f7" />

        {/* Square, plumb, level. */}
        <path d="M150 318h72v14h-58v104h-14z" fill="#cfd8ee" />
        <path d="M157 344v84M172 325h44" stroke="#7f8db0" strokeWidth="2.5" strokeDasharray="3 5" />
        <path d="M346 299v112" stroke="#fff1d0" strokeWidth="2.5" />
        <path d="M337 410h18l5 14-14 42-14-42Z" fill="#fff1d0" />
        <path d="M466 378h112v16H466z" fill="#fff1d0" />
        <path d="M508 381h28v10h-28z" fill="#9bd24a" />
        <circle cx="522" cy="386" r="3.6" fill="#fff" />
      </svg>
    </>
  );
}

/** Roofing: a whole roof, a ladder that goes past it, and hail that isn't getting in. */
export function RoofArt() {
  const eave = 414;
  const ridge = 124;
  const row = (eave - ridge) / 10;
  const left = (y: number) => 44 + (eave - y) * 0.64;
  const right = (y: number) => 716 - (eave - y) * 0.64;
  const rows = range(10).map((i) => ridge + i * row);
  // Where two shingles meet, half a shingle over on every other row.
  const seams = rows.flatMap((y, i) =>
    range(17)
      .map((n) => 24 + n * 44 + (i % 2) * 22)
      .filter((x) => x > left(y) + 4 && x < right(y) - 4)
      .map((x) => `M${x} ${round(y)}v${row}`),
  );
  const pale = [
    [1, 7],
    [1, 11],
    [2, 5],
    [3, 9],
    [3, 13],
    [4, 4],
    [4, 11],
    [5, 6],
    [6, 3],
    [6, 12],
    [7, 8],
    [7, 14],
    [8, 2],
    [8, 10],
    [9, 5],
    [9, 13],
  ].map(([i, n]) => `M${24 + n * 44 + (i % 2) * 22} ${round(rows[i])}h44v${row}h-44z`);
  return (
    <>
      <svg viewBox="0 0 760 500" className="lv-under lv-stand lv-hail">
        <g stroke="#e4513f" strokeWidth="9" strokeLinecap="round">
          {hail.map(([x, y, r]) => (
            <path key={x} d={`M${x + r * 0.9} ${y - r * 1.6}l${r * 1.5} ${-r * 4.4}`} strokeWidth={r * 0.9} />
          ))}
        </g>
        <g fill="#fff3e2">
          {hail.map(([x, y, r]) => (
            <circle key={x} cx={x} cy={y} r={r} />
          ))}
        </g>
      </svg>
      <svg viewBox="0 0 760 500" className="lv-piece lv-stand lv-roof">
        <path d="M556 40h66v150h-66z" fill="#f6c98a" />
        <path d="M556 64h66M556 88h66M556 112h66M556 136h66M578 40v24M600 64v24M578 88v24M600 112v24" stroke="#d9984f" strokeWidth="4" />
        <path d="M546 26h86v18h-86z" fill="#2b2f3a" />

        <path d="M92 414h576v86H92z" fill="#fff3e2" />
        <path d="M92 414h576v18H92z" fill="#eccfa9" />
        <path d="M150 456h96v44h-96zM332 456h96v44h-96zM514 456h96v44h-96z" fill="#ffd23f" stroke="#2b2f3a" strokeWidth="8" />

        <path d={`M44 ${eave} ${round(left(ridge))} ${ridge}H${round(right(ridge))}L716 ${eave}Z`} fill="#333846" />
        <path d={pale.join("")} fill="#4b5263" />
        <path d={seams.join("")} stroke="#1f222b" strokeWidth="3" />
        <path
          d={rows.map((y) => `M${round(left(y + row))} ${round(y + row - 2)}H${round(right(y + row))}`).join("")}
          stroke="#1f222b"
          strokeWidth="4.5"
        />
        <path d={`M${round(left(ridge) - 8)} ${ridge - 8}H${round(right(ridge) + 8)}v15H${round(left(ridge) - 8)}z`} fill="#5b6377" />

        {/* A dormer with somebody home. */}
        <path d="M320 232 392 170l72 62v112H320Z" fill="#fff3e2" />
        <path d="M356 246h72v74h-72z" fill="#ffd23f" stroke="#2b2f3a" strokeWidth="8" />
        <path d="M392 246v74M356 283h72" stroke="#2b2f3a" strokeWidth="6" />
        <path d="M392 146 298 226l11 14 83-70 83 70 11-14Z" fill="#1f222b" />

        <path d="M34 408h692v16l-10 10H44l-10-10Z" fill="#fff3e2" />
        <path d="M34 418h692" stroke="#eccfa9" strokeWidth="4" />

        {/* The tall ladder. */}
        <path
          d={range(18)
            .map((i) => `M${round(112 + i * 5.6)} ${490 - i * 30}h52`)
            .join("")}
          stroke="#e0a912"
          strokeWidth="8"
        />
        <path d="m108 508 104-560M164 508l104-560" stroke="#ffd23f" strokeWidth="11" strokeLinecap="round" />
      </svg>
    </>
  );
}

/** Hailstones: x, y, and size. */
const hail = [
  [36, 150, 13],
  [92, 40, 10],
  [148, 236, 9],
  [186, 92, 14],
  [300, 60, 12],
  [352, -20, 9],
  [420, 90, 13],
  [478, 18, 11],
  [676, 96, 14],
  [724, 214, 11],
  [738, 20, 9],
  [650, -26, 11],
];

/** Siding: the last few boards going on a gable. */
export function SidingArt() {
  const boards = range(12).map((i) => 498 - i * 22);
  return (
    <>
      <span className="lv-ground lv-lot" />
      <svg viewBox="0 0 680 520" className="lv-piece lv-stand lv-gable">
        <path d="M112 520V242L340 56l228 186v278Z" fill="#fdf7e8" />
        {/* Wrap, and the tape on its seams. */}
        <path d="M205 166h270M140 218h400" stroke="#dccfae" strokeWidth="5" />
        <path
          d={[
            [250, 206],
            [330, 206],
            [410, 206],
            [290, 152],
            [370, 152],
            [330, 106],
            [170, 250],
            [490, 250],
          ]
            .map(([x, y]) => `M${x} ${y}l10-14 10 14`)
            .join("")}
          stroke="#e3a72c"
          strokeWidth="5"
          fill="none"
        />
        {boards.map((y, i) => (
          <path key={y} d={`M112 ${y}h456v22H112z`} fill={["#2f63b4", "#2b5aa6", "#3369bd"][i % 3]} />
        ))}
        <path d={boards.map((y) => `M112 ${y + 20}h456`).join("")} stroke="#1b3c78" strokeWidth="4" />
        <path
          d={[4, 9, 2, 7, 11, 5, 1, 8, 3, 10, 6].map((n, i) => `M${120 + n * 38} ${498 - i * 22}v20`).join("")}
          stroke="#1b3c78"
          strokeWidth="2.5"
        />
        <path d="M100 236h22v284h-22zM558 236h22v284h-22z" fill="#fffdf6" />

        <path d="M272 312h136v138H272z" fill="#fffdf6" />
        <path d="M286 326h108v110H286z" fill="#ffd977" />
        <path d="M340 326v110M286 381h108" stroke="#fffdf6" strokeWidth="9" />
        <path d="M262 448h156v13H262z" fill="#fffdf6" />
        <path d="M262 461h156v5H262z" fill="#1b3c78" />

        <circle cx="340" cy="146" r="24" fill="#fffdf6" stroke="#dccfae" strokeWidth="5" />
        <path d="M322 138h36M318 147h44M322 156h36" stroke="#c7b78f" strokeWidth="4" />

        <path d="M340 18 66 242l14 19L340 50l260 211 14-19Z" fill="#7a3b12" />
        <path d="M340 50 80 261l8 10L340 66l252 205 8-10Z" fill="#fffdf6" />

        {/* The next board, not quite up yet. */}
        <g transform="rotate(-7 340 250)">
          <path d="M44 236h604v24H44z" fill="#3f79d2" />
          <path d="M44 257h604" stroke="#1b3c78" strokeWidth="5" />
        </g>
        <g transform="translate(168 208) rotate(-32)">
          <path d="M-7-2H7l5 96a12 12 0 0 1-24 0Z" fill="#d9482b" />
          <path d="M-40-26h52c10 0 20 4 26 12l-10 8-6-4H12v8h-24v-8h-28c-8 0-8-16 0-16Z" fill="#3a2606" />
        </g>
      </svg>
    </>
  );
}

/** Decks: a pavilion with its lights on, two chairs, and a fire. */
export function PavilionArt() {
  const lights = range(13).map((i) => {
    const t = (i / 6) % 1;
    const x = 118 + i * 47;
    return [x, round(172 + 78 * t * (1 - t) * 1.5)] as const;
  });
  const chair = (
    <>
      <path d="M-46-128c4-10 22-10 24 0L2-40l-22 12Z" fill="#ffe3c2" />
      <path d="M-30-46h92v13h-92z" fill="#ffe3c2" />
      <path d="M-34-70h84v12h-84z" fill="#ffd0a0" />
      <path d="M36-70h13V0H36zM-34-34h13V0h-13z" fill="#e8a877" />
    </>
  );
  return (
    <>
      <svg viewBox="0 0 1280 420" preserveAspectRatio="xMaxYMax slice" className="lv-ground lv-dusk">
        <circle cx="900" cy="196" r="156" fill="#ffc861" />
        <path d="M0 300c150-50 300-66 470-40 150 22 260-34 410-52 150-18 280 20 400 60v152H0Z" fill="#b5446a" />
        <path d="M0 346c220-52 420-30 600-20 240 14 420-52 680-6v100H0Z" fill="#7a2a5a" />
      </svg>
      <span className="lv-ground lv-lot" />
      <svg viewBox="0 0 800 460" className="lv-piece lv-stand lv-pavilion">
        <path d="M208 150h18v240h-18zM574 150h18v240h-18z" fill="#6e3226" />
        <path d="M150 168h500v14H150z" fill="#6e3226" />
        {/* String lights, back to front. */}
        <path
          d={`M112 174${range(2)
            .map((i) => `Q${254 + i * 282} 246 ${396 + i * 282} 174`)
            .join("")}`}
          stroke="#3a1338"
          strokeWidth="4"
          fill="none"
        />
        {lights.map(([x, y]) => (
          <g key={x}>
            <circle cx={x} cy={y + 12} r="17" fill="#ffd98a" opacity="0.45" />
            <circle cx={x} cy={y + 12} r="7.5" fill="#fff3c4" />
          </g>
        ))}
        <path d="M88 150h24v248H88zM688 150h24v248h-24z" fill="#a8502f" />
        <path d="M112 214 172 162h22l-82 74zM688 214l-60-52h-22l82 74z" fill="#8a3f2a" />
        <path d="M46 142h708v24H46z" fill="#c4683a" />
        <path d="M30 142 236 38h328l206 104Z" fill="#4a1a47" />
        <path
          d="M96 142 262 38M170 142 296 38M244 142 330 38M322 142 366 38M400 142V38M478 142 434 38M556 142 470 38M630 142 504 38M704 142 538 38"
          stroke="#6b2d62"
          strokeWidth="5"
        />
        <path d="M22 136h756v12H22z" fill="#32102f" />

        {/* The deck. */}
        <path d="M20 390h760v22H20z" fill="#c4683a" />
        <path d="M36 412h728v32H36z" fill="#7d3527" />
        <path d={range(18).map((i) => `M${56 + i * 41} 412v32`).join("")} stroke="#5d231f" strokeWidth="4" />
        <path d="M330 412h140v18H330zM310 430h180v18H310z" fill="#a8502f" />

        <g transform="translate(270 390)">{chair}</g>
        <g transform="translate(530 390) scale(-1 1)">{chair}</g>
        <path d="M352 348h96v42h-96z" fill="#32102f" />
        <path d="M344 340h112v12H344z" fill="#6b2d62" />
        <path d="M400 268c24 26 34 42 28 72h-58c-6-26 4-34 12-46 2 10 6 12 10 12 8-10 4-24 8-38Z" fill="#ff7a2f" />
        <path d="M402 302c12 14 16 24 12 38h-28c-4-14 6-18 8-26 4 4 6 4 8-12Z" fill="#ffe08a" />
      </svg>
    </>
  );
}

/** A tree from straight above: a ring of leaf clumps and a lighter crown toward the sun. */
function Canopy({ x, y, r, tones }: { x: number; y: number; r: number; tones: [string, string, string] }) {
  const ring = (n: number, at: number, size: number, dx = 0, dy = 0) =>
    range(n).map((i) => {
      const a = (i / n) * Math.PI * 2 + n;
      return (
        <circle key={i} cx={round(x + dx + Math.cos(a) * at)} cy={round(y + dy + Math.sin(a) * at)} r={round(size)} />
      );
    });
  return (
    <g>
      <g fill={tones[0]}>{ring(11, r * 0.72, r * 0.32)}</g>
      <circle cx={x} cy={y} r={r * 0.78} fill={tones[0]} />
      <g fill={tones[1]}>{ring(9, r * 0.5, r * 0.26, -r * 0.08, -r * 0.1)}</g>
      <circle cx={x - r * 0.08} cy={y - r * 0.1} r={r * 0.5} fill={tones[1]} />
      <g fill={tones[2]}>{ring(6, r * 0.2, r * 0.13, -r * 0.18, -r * 0.22)}</g>
    </g>
  );
}

/** Landscaper: a yard from above, half mowed. */
export function YardArt() {
  const oak: [string, string, string] = ["#123f1f", "#1b5a2b", "#2c7a3d"];
  const maple: [string, string, string] = ["#b8431f", "#e0622b", "#f38b4a"];
  const bed = range(17).map((i) => {
    const a = Math.PI + (i / 16) * (Math.PI / 2);
    return [round(640 + Math.cos(a) * 262), round(560 + Math.sin(a) * 262), i] as const;
  });
  return (
    <>
      <span className="lv-ground lv-lawn" />
      <svg viewBox="0 0 640 560" className="lv-piece lv-stand lv-yard">
        {/* A curved bed around a flagstone patio. */}
        <path d="M344 560A296 296 0 0 1 640 264V560Z" fill="#5a3620" />
        <path d="M412 560A228 228 0 0 1 640 332V560Z" fill="#e2d6c1" />
        <path
          d="M640 390c-40-4-70 6-94 24l-60 20M546 414l20 70-78 24-56-6M566 484l74 16M488 508l14 52M584 398l-22-56M602 494l-10 66"
          stroke="#b9a98d"
          strokeWidth="6"
          fill="none"
        />
        {bed.map(([x, y, i]) => (
          <g key={i}>
            <circle cx={x} cy={y} r={i % 3 === 1 ? 17 : 24} fill={["#2f8042", "#f2b8d4", "#6fae3e"][i % 3]} />
            <circle cx={x - 4} cy={y - 5} r={i % 3 === 1 ? 7 : 12} fill={["#4aa15c", "#c2437c", "#93cc5c"][i % 3]} />
          </g>
        ))}
        {/* A table on the patio. */}
        <circle cx="586" cy="452" r="34" fill="#fff" />
        <g fill="#d9482b">
          {range(4).map((i) => (
            <circle
              key={i}
              cx={round(586 + Math.cos(0.8 + (i * Math.PI) / 2) * 54)}
              cy={round(452 + Math.sin(0.8 + (i * Math.PI) / 2) * 54)}
              r="15"
            />
          ))}
        </g>
        {/* Stepping stones across the grass. */}
        <g fill="#cfc3ac">
          {[
            [322, 470, 24],
            [262, 446, 21],
            [204, 462, 23],
            [146, 500, 22],
            [92, 524, 24],
          ].map(([x, y, r]) => (
            <ellipse key={x} cx={x} cy={y} rx={r} ry={r * 0.76} />
          ))}
        </g>
        <Canopy x={540} y={142} r={124} tones={oak} />
        <Canopy x={352} y={330} r={58} tones={maple} />
        <Canopy x={96} y={392} r={64} tones={oak} />
        {/* The mower, from above, on its way across. */}
        <g transform="translate(268 176)">
          <path d="M-320-36H-20V36H-320Z" fill="#4c9e57" />
          <path d="M-92-30h42v60h-42z" fill="#1d1d1b" />
          <path d="M-50-26h-70M-50 26h-70M-120-26v52" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" />
          <rect x="-52" y="-42" width="92" height="84" rx="18" fill="#d9482b" />
          <circle cx="-4" cy="0" r="22" fill="#1d1d1b" />
          <circle cx="-4" cy="0" r="9" fill="#fff" />
          <path d="M-44-54h24v14h-24zM8-54h24v14H8zM-44 40h24v14h-24zM8 40h24v14H8z" fill="#1d1d1b" />
        </g>
      </svg>
    </>
  );
}

/** Fencing: the whole back fence, and who it's for. */
export function FenceArt() {
  const board = 54;
  const boards = range(51).map((i) => -1360 + i * board);
  const tones = ["#c26a35", "#b45e2c", "#cd7740"];
  return (
    <>
      <svg viewBox="0 0 90 170" className="lv-tail">
        <path d="M44 170C30 120 6 100 14 58 18 30 38 12 56 6c-4 14-2 24 6 34 10 14 4 34 2 54-2 26 8 46 14 76Z" fill="#8a4a22" />
        <path d="M56 6c-4 14-2 24 6 34-16-2-30 0-44 8C24 28 40 12 56 6Z" fill="#fff1dc" />
      </svg>
      <svg viewBox="-1360 0 2720 300" preserveAspectRatio="xMaxYMax slice" className="lv-ground lv-fence">
        {tones.map((tone, t) => (
          <path
            key={tone}
            d={boards
              .filter((_, i) => (i * 2 + (i % 5 === 0 ? 1 : 0)) % 3 === t)
              .map((x) => `M${x + 2} 300V28l12-14h${board - 28}l12 14v272z`)
              .join("")}
            fill={tone}
          />
        ))}
        <path
          d={boards.map((x) => `M${x + 18} 84h.1M${x + 34} 84h.1M${x + 18} 222h.1M${x + 34} 222h.1`).join("")}
          stroke="#6b3214"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d={boards
            .filter((_, i) => i % 4 === 1)
            .map((x) => `M${x + 25} 128c-10 20 10 34 0 58`)
            .join("")}
          stroke="#9c4c20"
          strokeWidth="4"
          fill="none"
        />
        <path d="M-1360 280c60-12 120 2 200-4 140-10 260 8 420 0 200-10 360 8 560 0 220-8 380 8 560-2 160-8 340 10 520 2 160-8 300 6 460 2v24h-2720z" fill="#3f9a4c" />
      </svg>
      <svg viewBox="0 0 400 310" className="lv-piece lv-peek">
        <path d="M84 92C40 74 8 120 14 186c4 44 32 60 52 40 22-24 24-70 40-96Z" fill="#5f2f14" />
        <path d="M316 92c44-18 76 28 70 94-4 44-32 60-52 40-22-24-24-70-40-96Z" fill="#5f2f14" />
        <path d="M200 26c78 0 126 48 126 118 0 78-50 124-126 124S74 222 74 144C74 74 122 26 200 26Z" fill="#8a4a22" />
        <path d="M200 26c16 0 26 2 34 4-12 40-10 74 8 104h-84c18-30 20-64 8-104 8-2 18-4 34-4Z" fill="#fff1dc" />
        <path d="M200 122c62 0 96 32 96 76 0 46-38 74-96 74s-96-28-96-74c0-44 34-76 96-76Z" fill="#fff1dc" />
        <circle cx="136" cy="126" r="15" fill="#23130c" />
        <circle cx="264" cy="126" r="15" fill="#23130c" />
        <circle cx="141" cy="121" r="5" fill="#fff" />
        <circle cx="269" cy="121" r="5" fill="#fff" />
        <path d="M108 92c10-12 26-16 40-10M292 92c-10-12-26-16-40-10" stroke="#5f2f14" strokeWidth="9" fill="none" strokeLinecap="round" />
        <path d="M164 154c8-14 64-14 72 0 6 14-20 38-36 38s-42-24-36-38Z" fill="#23130c" />
        <path d="M178 156c6-6 18-8 26-6" stroke="#6d5a50" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M176 226h50v44a25 25 0 0 1-50 0Z" fill="#ff7f86" />
        <path d="M201 230v36" stroke="#e05a66" strokeWidth="5" strokeLinecap="round" />
        <path d="M200 192v18c-6 20-44 24-60 6M200 210c6 20 44 24 60 6" stroke="#23130c" strokeWidth="8" fill="none" strokeLinecap="round" />
        {[30, 292].map((x) => (
          <g key={x}>
            <path d={`M${x} 262a39 32 0 0 1 78 0v20a26 26 0 0 1-26 26h-26a26 26 0 0 1-26-26Z`} fill="#fff1dc" />
            <path d={`M${x + 26} 284v22M${x + 52} 284v22`} stroke="#c79b74" strokeWidth="6" strokeLinecap="round" />
          </g>
        ))}
      </svg>
    </>
  );
}
