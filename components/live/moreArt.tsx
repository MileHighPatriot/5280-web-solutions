/**
 * More flat illustrations for the preview sites: the businesses that joined after the first eight
 * (see art.tsx). Same rules: hand-drawn SVG, flat color, a few KB each.
 */

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const round = (n: number) => Math.round(n * 10) / 10;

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
      <svg viewBox="0 0 640 560" className="lv-piece lv-yard">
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

/** Cleaning: a bucket, a spray bottle, and more suds than strictly needed. */
export function SudsArt() {
  const suds = [
    [214, 168, 34],
    [262, 142, 44],
    [322, 130, 50],
    [380, 150, 42],
    [424, 172, 30],
    [292, 168, 40],
    [350, 172, 40],
    [238, 188, 24],
    [404, 190, 24],
  ];
  const bubbles = [
    [300, 34, 22],
    [372, 58, 13],
    [452, 96, 26],
    [508, 40, 16],
    [560, 128, 20],
    [232, 74, 14],
    [596, 60, 10],
    [420, 18, 9],
  ];
  return (
    <>
      <span className="lv-ground lv-tiles" />
      <svg viewBox="0 0 620 420" className="lv-piece lv-suds">
        {bubbles.map(([x, y, r]) => (
          <g key={`${x}`}>
            <circle cx={x} cy={y} r={r} fill="#6f92f2" />
            <circle cx={x} cy={y} r={r} fill="none" stroke="#fff" strokeWidth="4" />
            <circle cx={x - r * 0.36} cy={y - r * 0.36} r={r * 0.2} fill="#fff" />
          </g>
        ))}
        {/* Spray bottle */}
        <path d="M66 412V276c0-34 30-40 34-68h48c4 28 34 34 34 68v136Z" fill="#cfe2ff" />
        <path d="M66 412v-98h116v98Z" fill="#5ec9b0" />
        <path d="M96 330h56v52H96z" fill="#fff" />
        <path d="m124 338 5 13 13 5-13 5-5 13-5-13-13-5 13-5Z" fill="#2f5fe0" />
        <path d="M88 122h84c12 0 18 8 18 18v24h-34v26h22v20H94v-20h16v-20l-26-8Z" fill="#ff7a45" />
        <path d="M98 166c-10 14-12 24-6 38h11c-6-12-3-22 7-32ZM58 128h30v24H58z" fill="#c74e1f" />
        <g fill="#fff">
          <circle cx="36" cy="132" r="5" />
          <circle cx="22" cy="146" r="4" />
          <circle cx="16" cy="122" r="4" />
          <circle cx="2" cy="136" r="3.5" />
        </g>
        {/* Bucket */}
        <path d="M212 196C212 74 426 74 426 196" fill="none" stroke="#fff" strokeWidth="9" />
        <g fill="#fff">
          {suds.map(([x, y, r]) => (
            <circle key={x} cx={x} cy={y} r={r} />
          ))}
        </g>
        <g fill="#d5e1ff">
          <circle cx="286" cy="152" r="14" />
          <circle cx="350" cy="138" r="18" />
          <circle cx="396" cy="164" r="11" />
          <circle cx="244" cy="172" r="9" />
        </g>
        <path d="M204 206h230l-24 206H228Z" fill="#ffb3cf" />
        <path d="M194 188h250v28H194z" fill="#ff86ae" />
        <path d="M236 244h166l-3 26H239Z" fill="#fff" />
        {/* Folded cloths and a sponge */}
        <g>
          <rect x="462" y="364" width="146" height="48" rx="16" fill="#fff" />
          <rect x="468" y="318" width="136" height="48" rx="16" fill="#ff7a45" />
          <rect x="464" y="272" width="142" height="48" rx="16" fill="#ffb3cf" />
          <path d="M490 364v48M510 364v48M566 364v48M586 364v48" stroke="#2f5fe0" strokeWidth="6" />
          <path d="M476 232h118v24H476z" fill="#2f9e6a" />
          <path d="M476 250h118v24H476z" fill="#ffd45c" />
        </g>
      </svg>
    </>
  );
}

/** Physical therapy: a spine, and the one spot that hurts. */
export function SpineArt() {
  const at = (t: number) => 210 + 62 * Math.sin(t * 6.1 + 0.5);
  const bones = range(17).map((i) => {
    const t = i / 16;
    const x = at(t);
    const lean = Math.atan2(at(t + 0.02) - at(t - 0.02), 0.04 * 16 * 44) * (180 / Math.PI);
    return { i, x: round(x), y: -24 + i * 44, w: round(74 + 52 * t), lean: round(-lean) };
  });
  const sore = bones[11];
  return (
    <svg viewBox="0 0 420 640" preserveAspectRatio="xMidYMid meet" className="lv-piece lv-spine">
      <circle cx={sore.x} cy={sore.y} r="190" fill="#e9c9dc" />
      <circle cx={sore.x} cy={sore.y} r="132" fill="#f8b9a8" />
      <circle cx={sore.x} cy={sore.y} r="78" fill="#ff9d76" />
      {bones.map(({ i, x, y, w, lean }) => {
        const hurts = Math.abs(i - sore.i) < 1;
        return (
          <g
            key={i}
            transform={`translate(${x} ${y}) rotate(${lean})`}
            fill={hurts ? "#fff4ec" : i % 2 ? "#5f42c0" : "#7657d4"}
          >
            <rect x={-w / 2 - 30} y="-7" width={w + 60} height="14" rx="7" />
            <rect x={-w / 2} y="-17" width={w} height="34" rx="14" />
          </g>
        );
      })}
    </svg>
  );
}

/** Tax and law: a banker's lamp, and somebody still working. */
export function LampArt() {
  return (
    <>
      <span className="lv-ground lv-desk" />
      <svg viewBox="0 0 640 440" className="lv-piece lv-lamp">
        <path d="M168 154 40 424h560L472 154Z" fill="#7e2740" />
        {/* Papers and folders */}
        <path d="M66 396h188v14H66z" fill="#c9553f" />
        <path d="M76 382h172v14H76z" fill="#fbe9da" />
        <path d="M60 368h186v14H60z" fill="#1f7a55" />
        <path d="M82 354h166v14H82z" fill="#fbe9da" />
        <path d="M94 410h160v14H94z" fill="#fbe9da" />
        <path d="m116 346 118-14 1 8-118 14Z" fill="#e9b872" />
        {/* Lamp */}
        <path d="M313 60h14v330h-14z" fill="#d49a4c" />
        <path d="M232 424c0-26 40-38 88-38s88 12 88 38Z" fill="#e9b872" />
        <path d="M138 152c0-70 58-104 182-104s182 34 182 104Z" fill="#1f7a55" />
        <path d="M172 122c16-32 60-48 126-50" fill="none" stroke="#6fc49d" strokeWidth="10" strokeLinecap="round" />
        <path d="M130 148h380v14H130z" fill="#e9b872" />
        <path d="M313 28h14v22h-14z" fill="#d49a4c" />
        <circle cx="320" cy="24" r="12" fill="#e9b872" />
        <path d="M402 162v58" stroke="#e9b872" strokeWidth="4" strokeDasharray="2 7" strokeLinecap="round" />
        <circle cx="402" cy="228" r="8" fill="#e9b872" />
        {/* Coffee, going cold */}
        <path d="M488 356h78v42c0 16-12 26-26 26h-26c-14 0-26-10-26-26Z" fill="#fbe9da" />
        <path d="M566 366c28 0 28 36-2 36" fill="none" stroke="#fbe9da" strokeWidth="9" />
        <path d="M488 372h78v9h-78z" fill="#c9553f" />
      </svg>
    </>
  );
}

/** Groomer: a dachshund that's as long as the screen is wide. */
export function LongDogArt() {
  const coat = "#6d3516";
  const shade = "#4d230c";
  const tan = "#d99a63";
  return (
    <>
      <span className="lv-ground lv-floor" />
      <span className="lv-dog">
        <svg viewBox="0 0 210 300">
          <path d="M70 150C34 128 12 88 24 40c4-14 20-12 20 2-2 38 14 62 46 82Z" fill={coat} />
          <path d="M126 200h52v72h18c12 0 16 10 16 20h-86Z" fill={shade} />
          <path d="M211 100H122c-46 0-76 30-76 72v56h165Z" fill={coat} />
          <path d="M211 208H60c8 14 22 20 40 20h111Z" fill={tan} />
          <path d="M50 176h62v96h18c12 0 16 10 16 20H56Z" fill={coat} />
          <path d="M112 272h18c12 0 16 10 16 20h-34Z" fill={tan} />
        </svg>
        <span className="lv-dog-mid">
          <svg viewBox="0 0 10 300" preserveAspectRatio="none">
            <path d="M0 100h10v128H0z" fill={coat} />
            <path d="M0 208h10v20H0z" fill={tan} />
          </svg>
        </span>
        <svg viewBox="0 0 360 300">
          <path d="M28 200h52v72h18c12 0 16 10 16 20H28Z" fill={shade} />
          <path d="M-1 100h88c36 0 54-18 66-52l92 40c0 82-24 140-86 140H-1Z" fill={coat} />
          <path d="M-1 208h180c-8 14-18 20-32 20H-1Z" fill={tan} />
          <path d="M104 196h54v76h18c12 0 16 10 16 20h-88Z" fill={coat} />
          <path d="M158 272h18c12 0 16 10 16 20h-34Z" fill={tan} />
          {/* Collar */}
          <path d="m140 74 100 48-8 22-104-50Z" fill="#2f6fed" />
          <circle cx="216" cy="146" r="13" fill="#ffd45c" />
          {/* Head */}
          <path
            d="M150 54c4-34 34-50 68-46 26 2 38 16 60 24l58 18c14 6 18 20 12 34-6 12-24 18-46 18h-88c-40 0-68-14-64-48Z"
            fill={coat}
          />
          <path d="M350 74c0 18-20 28-48 28h-54c30-6 44-22 62-26 14-4 28-2 40-2Z" fill={tan} />
          <ellipse cx="342" cy="58" rx="14" ry="12" fill="#1c0a02" />
          <circle cx="252" cy="42" r="8" fill="#1c0a02" />
          <circle cx="255" cy="39" r="2.6" fill="#fff" />
          <path d="M168 26c-30 14-46 72-26 106 22 14 50-18 52-86Z" fill={shade} />
        </svg>
      </span>
    </>
  );
}

/** Preschool: a town built before lunch. */
export function BlocksArt() {
  const [red, blue, yellow, green, sky] = ["#e5383b", "#2f6fed", "#ffc933", "#2fa56a", "#bfe0ff"];
  const letter = { fontFamily: "var(--lv-font)", fontSize: 62, textAnchor: "middle" as const };
  return (
    <>
      <span className="lv-ground lv-rug" />
      <svg viewBox="0 0 740 430" className="lv-piece lv-blocks">
        <circle cx="652" cy="70" r="52" fill={yellow} />
        {/* Left: an arch with a tower on it */}
        <path d="M0 340h180v90h-42a48 48 0 0 0-96 0H0Z" fill={blue} />
        <path d="M46 250h90v90H46z" fill={red} />
        <text x="91" y="318" fill="#fff" {...letter}>
          a
        </text>
        <path d="M36 250 91 166l55 84Z" fill={green} />
        {/* Middle: the tall one */}
        <path d="M196 340h90v90h-90z" fill={yellow} />
        <circle cx="241" cy="385" r="25" fill={red} />
        <path d="M286 370h150v60H286z" fill={green} />
        <path d="M196 294h240v46H196z" fill={sky} />
        <path d="M286 340h150v30H286z" fill="#fff" />
        <path d="M300 340h34v30h-34zM388 340h34v30h-34z" fill={red} />
        <path d="M222 204h90v90h-90z" fill={blue} />
        <text x="267" y="272" fill="#fff" {...letter}>
          b
        </text>
        <path d="M330 168h90v126h-90z" fill={red} />
        <path d="M354 294v-52a21 21 0 0 1 42 0v52Z" fill="#fff" />
        <path d="M320 168a55 55 0 0 1 110 0Z" fill={yellow} />
        <path d="M222 204c0-50 40-90 90-90v90Z" fill={green} />
        <path d="M371 60h8v56h-8z" fill="#1d2b64" />
        <path d="M379 62h42l-12 14 12 14h-42z" fill={blue} />
        {/* Right: a bridge and a cube */}
        <path d="M452 340h200v90h-46a54 54 0 0 0-108 0h-46Z" fill={red} />
        <path d="M470 250h90v90h-90z" fill={yellow} />
        <text x="515" y="318" fill="#1d2b64" {...letter}>
          c
        </text>
        <path d="M576 280h62v60h-62z" fill={green} />
        <path d="M566 280a41 41 0 0 1 82 0Z" fill={blue} />
        <path d="M668 340h72v90h-72z" fill={blue} />
        <path d="M660 340 704 270l44 70Z" fill={yellow} />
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

/** Real estate: two blocks at dusk. A tall window shows the last few houses, a wide one the whole street. */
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
      <circle cx="1010" cy="96" r="78" fill="#ffe3b0" />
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
      <Victorian x={948} wall={brick} roof={dusk} door={lit} />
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

/** Photographer: a contact sheet, with the keeper circled. */
export function ContactArt() {
  const [dark, mid, light, pale] = ["#2b2b2b", "#6b6b6b", "#b5b5b5", "#e8e8e8"];
  const frames = [
    // Peaks and a moon
    <g key="peaks">
      <path d="M0 0h150v100H0z" fill={light} />
      <circle cx="112" cy="28" r="12" fill={pale} />
      <path d="m0 100 46-62 26 34 22-26 56 54Z" fill={dark} />
    </g>,
    // Rings
    <g key="rings">
      <path d="M0 0h150v100H0z" fill={mid} />
      <circle cx="62" cy="54" r="24" fill="none" stroke={pale} strokeWidth="7" />
      <circle cx="92" cy="54" r="19" fill="none" stroke={light} strokeWidth="7" />
      <path d="m62 22 9 9-9 8-9-8Z" fill="#fff" />
    </g>,
    // Cake
    <g key="cake">
      <path d="M0 0h150v100H0z" fill={dark} />
      <path d="M36 64h78v24H36zM48 42h54v22H48zM60 24h30v18H60z" fill={pale} />
      <path d="M36 64h78v5H36zM48 42h54v5H48zM60 24h30v5H60z" fill={mid} />
      <circle cx="75" cy="18" r="6" fill={light} />
      <path d="M20 88h110v5H20z" fill={light} />
    </g>,
    // Bouquet
    <g key="bouquet">
      <path d="M0 0h150v100H0z" fill={pale} />
      <path d="M56 54h38L82 98H68Z" fill={mid} />
      <g fill={dark}>
        <circle cx="54" cy="44" r="13" />
        <circle cx="96" cy="44" r="13" />
      </g>
      <g fill={light}>
        <circle cx="66" cy="28" r="13" />
        <circle cx="86" cy="30" r="13" />
      </g>
      <circle cx="75" cy="47" r="14" fill={mid} />
    </g>,
    // The keeper: a first dance at sundown
    <g key="dance">
      <path d="M0 0h150v100H0z" fill="#ff9d5c" />
      <circle cx="75" cy="66" r="42" fill="#ffd98a" />
      <path d="M0 78c40-10 110-10 150 0v22H0Z" fill="#7a2f4f" />
      <path d="M62 40a8 8 0 1 1 16 0 8 8 0 0 1-16 0Z" fill="#3a1420" />
      <path d="M60 50h15l5 14v30H58V60Z" fill="#23315e" />
      <circle cx="88" cy="42" r="7.5" fill="#5a2616" />
      <path d="M82 51h12l4 12 14 33H76l6-32Z" fill="#fff" />
      <path d="M70 56h20v6H70z" fill="#23315e" />
    </g>,
    // Lights
    <g key="lights">
      <path d="M0 0h150v100H0z" fill={dark} />
      <path
        d="M0 18c30 26 60 26 78 4 20 24 50 24 72-2M0 52c24 24 54 22 74 2 24 22 52 20 76-2"
        fill="none"
        stroke={mid}
        strokeWidth="2.5"
      />
      <g fill={pale}>
        {[
          [20, 33],
          [44, 36],
          [66, 30],
          [96, 34],
          [122, 34],
          [18, 65],
          [42, 68],
          [64, 62],
          [92, 66],
          [118, 66],
        ].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="5" />
        ))}
      </g>
    </g>,
    // A toast
    <g key="toast">
      <path d="M0 0h150v100H0z" fill={light} />
      <path d="m38 20 34 10-14 32-16-5ZM112 20 78 30l14 32 16-5Z" fill="#fff" />
      <path d="m46 34 20 6-8 20-13-4ZM104 34l-20 6 8 20 13-4Z" fill={mid} />
      <path d="m50 58-8 30 12 4M100 58l8 30-12 4" fill="none" stroke="#fff" strokeWidth="4" />
    </g>,
    // Getaway car
    <g key="car">
      <path d="M0 0h150v100H0z" fill={mid} />
      <path d="M0 76h150v24H0z" fill={dark} />
      <path d="M30 74V56c0-8 6-12 14-12h6l10-16h34l12 16h4c8 0 12 6 12 12v18Z" fill={pale} />
      <path d="M58 44l7-10h22l8 10Z" fill={mid} />
      <circle cx="50" cy="76" r="11" fill="#000" />
      <circle cx="102" cy="76" r="11" fill="#000" />
      <path d="M30 70 12 82M30 70 8 74" stroke={light} strokeWidth="2.5" />
    </g>,
    // Flower arch
    <g key="arch">
      <path d="M0 0h150v100H0z" fill={pale} />
      <path d="M44 100V56a31 31 0 0 1 62 0v44" fill="none" stroke={mid} strokeWidth="7" />
      <g fill={dark}>
        {range(9).map((i) => {
          const a = Math.PI + (i / 8) * Math.PI;
          return (
            <circle key={i} cx={round(75 + Math.cos(a) * 31)} cy={round(56 + Math.sin(a) * 31)} r={i % 2 ? 7 : 9} />
          );
        })}
      </g>
    </g>,
  ];
  return (
    <span className="lv-contact">
      {range(3).map((row) => (
        <span key={row} className="lv-strip">
          {frames.slice(row * 3, row * 3 + 3).map((frame, i) => (
            <svg key={i} viewBox="0 0 150 100" className={row === 1 && i === 1 ? "lv-keeper" : undefined}>
              {frame}
              {row === 1 && i === 1 ? (
                <path
                  d="M40 2C-10 14-18 78 34 100c50 18 126 6 128-48C164 4 92-16 30 8"
                  fill="none"
                  stroke="#ff5148"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              ) : null}
            </svg>
          ))}
        </span>
      ))}
    </span>
  );
}

/** Taproom: a flight of four, lightest to darkest. */
export function FlightArt() {
  const pours = [
    ["#ffd75e", "#ffe693"],
    ["#f0952b", "#ffb75c"],
    ["#b8431f", "#d9683b"],
    ["#170903", "#3a1c10"],
  ];
  return (
    <>
      <span className="lv-ground lv-bar" />
      <svg viewBox="0 0 660 400" className="lv-piece lv-flight">
        <path d="M34 342h592a29 29 0 0 1 0 58H34a29 29 0 0 1 0-58Z" fill="#d99a55" />
        <path d="M10 374h640c-2 16-12 26-24 26H34c-12 0-22-10-24-26Z" fill="#b87738" />
        <circle cx="626" cy="371" r="9" fill="#3b2013" />
        {pours.map(([beer, light], i) => (
          <g key={beer} transform={`translate(${52 + i * 142} 0)`}>
            <path d="M0 96h118l-13 262H13Z" fill={beer} />
            <path d="M16 128h16l7 206H28Z" fill={light} />
            <path d="M-5 100c-6-26 14-40 32-32 8-24 46-26 56-4 22-10 44 8 40 36l-1 22H-3Z" fill="#fff4de" />
            {i % 2 ? <path d="M84 118h18v34a9 9 0 0 1-18 0Z" fill="#fff4de" /> : null}
            <g fill={light}>
              <circle cx="66" cy="200" r="5" />
              <circle cx="82" cy="252" r="4" />
              <circle cx="58" cy="292" r="5" />
              <circle cx="76" cy="322" r="3.5" />
            </g>
          </g>
        ))}
      </svg>
    </>
  );
}

/** Outfitter: a raft from above, mid-rapid. */
export function RaftArt() {
  const crew = ["#ffd45c", "#ff86ae", "#ffffff", "#8fe0c4", "#ffd45c", "#c9b2ff"];
  return (
    <>
      <svg viewBox="0 0 1280 560" preserveAspectRatio="xMaxYMax slice" className="lv-ground lv-river">
        <g fill="none" stroke="#2f9c9b" strokeWidth="9" strokeLinecap="round">
          <path d="M800 60c140 30 250 0 500 30M740 150c140 40 300-20 560 20M690 240c160 40 330-10 610 10M-20 350c200 60 320 0 460 20s260 70 420 30 300-60 460 0M-20 460c120 30 260-20 380 0M560 476c160 40 280-10 420 0s200 40 340 10" />
        </g>
        <g fill="none" stroke="#e6fbf7" strokeWidth="7" strokeLinecap="round">
          <path d="M1060 100c50 20 110 10 170-20M560 410c60 24 130 14 180-8M120 520c50 16 110 8 150-10M440 520c30 10 60 6 90-4M1120 200c40 14 70 10 110-4" />
        </g>
      </svg>
      <svg viewBox="0 0 330 160" className="lv-piece lv-rocks">
        <path d="M330 160H0c10-46 70-70 116-60 20-64 100-76 144-40 30 4 54 18 70 34Z" fill="#c96a3b" />
        <path d="M330 160H128c14-32 52-38 82-30 16-32 80-38 120-14Z" fill="#e58d58" />
      </svg>
      <svg viewBox="0 0 560 400" className="lv-piece lv-raft">
        <g transform="rotate(-14 280 200)">
          {/* Water breaking over the bow */}
          <path d="M470 92c60 20 80 60 78 108s-30 92-82 110c44-34 58-66 58-110s-16-78-54-108Z" fill="#e6fbf7" />
          {range(6).map((i) => {
            const top = i < 3;
            const x = 176 + (i % 3) * 96;
            const side = top ? -1 : 1;
            const y = 200 + side * 92;
            return (
              <g key={i}>
                <path
                  d={`M${x} ${y - side * 8}l${-34} ${side * 78}`}
                  stroke="#fff1d6"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <ellipse
                  cx={x - 38}
                  cy={y + side * 82}
                  rx="10"
                  ry="22"
                  fill="#fff1d6"
                  transform={`rotate(${top ? 26 : -26} ${x - 38} ${y + side * 82})`}
                />
              </g>
            );
          })}
          <rect x="56" y="96" width="438" height="208" rx="104" fill="#ff7a3c" />
          <rect x="102" y="138" width="346" height="124" rx="62" fill="#b8431f" />
          <g fill="#ffa26e">
            <rect x="182" y="132" width="34" height="136" rx="15" />
            <rect x="278" y="132" width="34" height="136" rx="15" />
            <rect x="374" y="132" width="34" height="136" rx="15" />
          </g>
          <path d="M130 104v36M438 104v36M130 260v36M438 260v36" stroke="#d95a20" strokeWidth="6" />
          {crew.map((helmet, i) => {
            const x = 176 + (i % 3) * 96;
            const y = i < 3 ? 118 : 282;
            return (
              <g key={i}>
                <ellipse cx={x} cy={y} rx="33" ry="22" fill={i % 2 ? "#1d3f8f" : "#12363a"} />
                <circle cx={x} cy={y} r="18" fill={helmet} />
                <path d={`M${x - 9} ${y}h18`} stroke="#12363a" strokeWidth="4" strokeLinecap="round" />
              </g>
            );
          })}
          {/* The guide, steering */}
          <path d="M92 200-24 236" stroke="#fff1d6" strokeWidth="8" strokeLinecap="round" />
          <ellipse cx="-32" cy="238" rx="26" ry="11" fill="#fff1d6" transform="rotate(-17 -32 238)" />
          <ellipse cx="92" cy="200" rx="22" ry="33" fill="#12363a" />
          <circle cx="92" cy="200" r="19" fill="#ff5148" />
        </g>
      </svg>
    </>
  );
}
