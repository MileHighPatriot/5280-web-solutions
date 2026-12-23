/**
 * Flat illustrations for the preview sites, one per business type. All hand-drawn SVG: they weigh
 * a few KB together, scale to any width, and never look like stock.
 */

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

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

/** Restaurant: a table seen from above. Each dish is its own piece so the layout can move them. */
export function TableArt() {
  return (
    <>
      <svg viewBox="0 0 240 240" className="lv-dish lv-dish-a">
        <circle cx="120" cy="120" r="118" fill="#fff6df" />
        <circle cx="120" cy="120" r="94" fill="#ecd9ab" />
        <circle cx="120" cy="120" r="84" fill="#6f9a3b" />
        <path d="M62 104c18-26 44-34 66-22s40 6 56 20-2 40-22 46-34-8-54 4-52 4-54-16 0-22 8-32Z" fill="#8fb74c" />
        <g fill="#f6cf6a">
          <path d="m84 96 20-6 6 18-20 8ZM140 132l22-2 2 20-22 4ZM108 150l16-10 12 14-18 10Z" />
        </g>
        <g fill="#d8482b">
          <circle cx="146" cy="96" r="11" />
          <circle cx="92" cy="136" r="8" />
          <circle cx="168" cy="118" r="7" />
        </g>
        <path
          d="M112 118c10-12 28-8 28 4s-20 16-26 6"
          fill="none"
          stroke="#fff6df"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <g fill="#2f6b3a">
          <path d="M126 78c10-8 20-6 24 2-10 6-18 6-24-2ZM72 118c-4-10 0-18 8-20 4 8 2 16-8 20Z" />
        </g>
      </svg>

      <svg viewBox="0 0 330 190" className="lv-dish lv-dish-b">
        <ellipse cx="165" cy="95" rx="163" ry="93" fill="#fff6df" />
        <ellipse cx="165" cy="95" rx="140" ry="74" fill="#f3e3bb" />
        <path d="M52 96c30-44 110-56 168-24l44-28-14 52 16 46-46-26c-58 32-138 22-168-20Z" fill="#f08a5f" />
        <path d="M60 92c36-34 104-40 158-14-54-14-112-10-158 14Z" fill="#ffd0b5" />
        <path d="M94 70c10 14 10 34 0 50" stroke="#c65a34" strokeWidth="4" fill="none" />
        <circle cx="76" cy="90" r="4.5" fill="#2a0d03" />
        <g fill="#c65a34">
          {range(9).map((i) => (
            <circle key={i} cx={118 + (i % 5) * 20} cy={88 + (i % 2) * 14} r="2.6" />
          ))}
        </g>
        {[
          [214, 140],
          [246, 126],
        ].map(([x, y]) => (
          <g key={x}>
            <circle cx={x} cy={y} r="19" fill="#ffd23e" />
            <circle cx={x} cy={y} r="14" fill="#fff0ae" />
            <path
              d={`M${x} ${y - 14}v28M${x - 12} ${y - 7}l24 14M${x - 12} ${y + 7}l24-14`}
              stroke="#ffd23e"
              strokeWidth="2.5"
            />
          </g>
        ))}
        <path
          d="M104 146c26-10 52-8 76 4M120 142l-6-12M136 139l-2-13M152 140l3-13M166 144l8-11"
          stroke="#4c8a3f"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
        />
      </svg>

      <svg viewBox="0 0 240 240" className="lv-dish lv-dish-c">
        <circle cx="120" cy="120" r="112" fill="#c9762f" />
        <circle cx="120" cy="120" r="112" fill="none" stroke="#e8a552" strokeWidth="16" strokeDasharray="22 7" />
        <circle cx="120" cy="120" r="92" fill="#8a1f3d" />
        <g stroke="#e8a552" strokeWidth="13">
          <path d="M60 52v136M96 34v172M132 32v176M168 44v150" />
          <path d="M44 74h152M30 110h180M32 146h176M52 182h138" stroke="#f0b566" />
        </g>
      </svg>

      <svg viewBox="0 0 140 140" className="lv-dish lv-dish-d">
        <circle cx="70" cy="70" r="66" fill="#ffd9a0" />
        <circle cx="70" cy="70" r="54" fill="#ff9b52" />
        <rect x="40" y="44" width="26" height="26" rx="4" fill="#ffd9a0" transform="rotate(-14 53 57)" />
        <rect x="72" y="70" width="24" height="24" rx="4" fill="#ffd9a0" transform="rotate(20 84 82)" />
        <circle cx="86" cy="46" r="17" fill="#8fb74c" />
        <circle cx="86" cy="46" r="12" fill="#dcebae" />
        <path d="M86 34v24M76 40l20 12M76 52l20-12" stroke="#8fb74c" strokeWidth="2.5" />
      </svg>

      <svg viewBox="0 0 260 90" className="lv-dish lv-dish-e">
        <path d="M6 66C80 60 170 40 252 12" stroke="#7fb3a4" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path
          d={range(15)
            .map((i) => {
              const x = 18 + i * 16;
              const y = 65 - i * 1.4 - i * i * 0.16;
              return `M${x} ${y}l14 -20M${x} ${y}l19 13`;
            })
            .join("")}
          stroke="#7fb3a4"
          strokeWidth="4.5"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </>
  );
}

/** Church: a chapel in front of the first light over the ridges. The chapel is its own piece, so each layout can size it. */
export function ChapelArt() {
  return (
    <>
      <svg viewBox="0 0 1280 300" preserveAspectRatio="xMidYMax slice" className="lv-ground lv-ridges">
        <path
          d="M0 120 96 56l70 40 104-84 88 70 96-46 92 62 94-30 70 26 88-70 110 72 86-50 96 58 104-76 186 92v180H0Z"
          fill="#e98f72"
        />
        <path
          d="M0 176 130 100l92 54 120-66 104 62 94-34 100 44 110-34 98 40 116-78 104 62 92-40 220 82v108H0Z"
          fill="#a2638f"
        />
        <path d="M0 220c140-60 260-54 400-22 90 20 330 24 480-6 150-30 270-24 400 14v94H0Z" fill="#5c4390" />
        <path d="M0 260c220-34 430-24 640-18 230 8 430-12 640 8v50H0Z" fill="#2c2662" />
        {[
          [94, 200],
          [150, 150],
          [214, 178],
          [296, 128],
          [372, 104],
          [902, 112],
          [980, 140],
          [1046, 184],
          [1120, 140],
          [1196, 208],
        ].map(([x, h]) => (
          <Pine key={x} x={x} y={272} h={h} fill="#2c2662" />
        ))}
      </svg>
      <svg viewBox="0 0 280 300" className="lv-piece lv-chapel">
        <circle cx="140" cy="128" r="112" fill="#fff0cf" />
        <path d="M60 190h160v110H60z" fill="#fff6e6" />
        <path d="m140 122-94 72 10 12 84-64 84 64 10-12Z" fill="#2c2662" />
        <path d="m60 196 80-60 80 60Z" fill="#fff6e6" />
        <path d="M116 76h48v66h-48z" fill="#fff6e6" />
        <path d="m108 78 32-60 32 60Z" fill="#2c2662" />
        <path d="M137 0h6v26h-6z" fill="#2c2662" />
        <path d="M128 7h24v6h-24z" fill="#2c2662" />
        <path d="M132 122v-18a8 8 0 0 1 16 0v18Z" fill="#ffb84d" />
        <path d="M116 300v-58a24 24 0 0 1 48 0v58Z" fill="#f2b233" />
        <path d="M140 218v82" stroke="#2c2662" strokeWidth="3" />
        <path d="M76 268v-34a11 11 0 0 1 22 0v34ZM182 268v-34a11 11 0 0 1 22 0v34Z" fill="#ffcf6b" />
      </svg>
    </>
  );
}

/** Salon: long hair, brushed. */
export function HairArt() {
  const tones = ["#7d1f3a", "#a93350", "#d8606a", "#5c1430", "#ee9387"];
  return (
    <svg viewBox="0 0 640 520" preserveAspectRatio="xMidYMid slice" className="lv-art">
      <g fill="none" strokeWidth="25">
        {range(27).map((i) => (
          <path
            key={i}
            d={`M${-190 + i * 25} -30C${-250 + i * 27} 150 ${120 + i * 17} 210 ${-70 + i * 26} 550`}
            stroke={tones[(i * 3 + (i % 4)) % tones.length]}
          />
        ))}
      </g>
      <g transform="translate(330 250) rotate(-24)" className="lv-comb">
        <path d="M-160 -30h320a14 14 0 0 1 14 14V6h-348v-22a14 14 0 0 1 14-14Z" fill="#fff4ee" />
        {range(22).map((i) => (
          <path key={i} d={`M${-170 + i * 15.6} 4h9v${i < 2 || i > 19 ? 58 : 66}l-4.5 8-4.5-8Z`} fill="#fff4ee" />
        ))}
      </g>
    </svg>
  );
}

/** Gym: a kettlebell in front of contour lines, because the gym is called Elevation. */
export function KettlebellArt() {
  return (
    <svg viewBox="0 0 440 500" preserveAspectRatio="xMidYMax meet" className="lv-piece lv-bell">
      <path d="M126 268C62 132 96 62 220 62s158 70 94 206" fill="none" stroke="#140003" strokeWidth="50" />
      <path d="M118 246C72 140 104 82 220 82" fill="none" stroke="#5d0a18" strokeWidth="7" strokeLinecap="round" />
      <path
        d="M220 190c96 0 168 72 168 160 0 62-34 112-82 140H134c-48-28-82-78-82-140 0-88 72-160 168-160Z"
        fill="#140003"
      />
      <path d="M86 320c10-54 48-90 96-100" fill="none" stroke="#5d0a18" strokeWidth="9" strokeLinecap="round" />
      <circle cx="220" cy="346" r="80" fill="#fff" />
      <path d="m160 384 38-56 20 28 26-44 38 72Z" fill="#e5203a" />
    </svg>
  );
}

export function ContourArt() {
  return (
    <svg viewBox="0 0 1280 520" preserveAspectRatio="xMidYMid slice" className="lv-contour">
      <g fill="none" stroke="#b90f28" strokeWidth="7">
        {range(9).map((i) => {
          const k = 1 + i * 0.42;
          const p = (x: number, y: number) => `${900 + x * k} ${270 + y * k}`;
          return (
            <path
              key={i}
              d={`M${p(-90, 10)}C${p(-104, -46)} ${p(-40, -72)} ${p(4, -60)}S${p(96, -70)} ${p(112, -10)} ${p(70, 58)} ${p(16, 52)} ${p(-78, 62)} ${p(-90, 10)}Z`}
            />
          );
        })}
      </g>
    </svg>
  );
}

/** Food share: Saturday's crate. */
export function CrateArt() {
  return (
    <svg viewBox="30 30 580 450" className="lv-piece lv-crate">
      {/* Greens at the back */}
      <g fill="#2f7a3b">
        <path d="M96 250c-34-20-40-66-8-86-8-40 40-62 66-34 26-30 74-8 66 32 34 14 28 66-6 84Z" />
        <path d="M416 236c-20-36 10-70 40-62 4-36 58-38 66-2 36-6 54 36 28 62Z" />
      </g>
      <g stroke="#dff0c2" strokeWidth="6" fill="none" strokeLinecap="round">
        <path d="M156 248v-92M156 196l-30-26M156 206l32-30M486 234v-46M486 210l24-18" />
      </g>
      {/* Baguette, corn, carrots */}
      <path d="M250 268 326 58c8-20 46-14 44 10l-34 204Z" fill="#dd9a45" />
      <path
        d="m300 146 40 14M288 182l42 14M312 108l40 14M276 218l46 14"
        stroke="#f3c983"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path d="M210 270c-24-62-10-118 18-134 30 16 44 72 22 134Z" fill="#ffcf3b" />
      <path d="M216 150v112M230 144v120M244 152v112" stroke="#eab01c" strokeWidth="4" strokeDasharray="8 6" />
      <path
        d="M204 272c-28-30-34-78-18-104 14 32 26 64 40 104ZM256 272c24-34 30-70 14-98-10 30-22 60-34 98Z"
        fill="#5fa84a"
      />
      {[
        [392, 108, 8],
        [430, 128, 16],
      ].map(([x, y, r]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
          <path d="M-4-6c-20-22-26-46-14-60 8 16 14 30 18 46 0-24 6-44 20-52 4 20-4 42-12 66Z" fill="#3f9147" />
          <path d="M-24 4C-22-12 22-12 24 4L6 150c-2 12-10 12-12 0Z" fill="#ff8a1f" />
          <path d="M-18 34h16M2 66h12M-12 92h12" stroke="#d96a08" strokeWidth="5" strokeLinecap="round" />
        </g>
      ))}
      {/* Tomatoes and an eggplant */}
      <circle cx="122" cy="262" r="44" fill="#e23f2c" />
      <circle cx="196" cy="276" r="38" fill="#c9301f" />
      <path d="m122 226 8 12 16-2-10 12 6 14-18-6-14 10 0-16-14-8 16-4Z" fill="#2f7a3b" />
      <path d="M452 288c-10-52 34-88 72-62 36 26 20 72-10 80Z" fill="#5b2a6e" />
      <path d="M520 222c8-22 28-26 40-18-4 14-14 26-30 30Z" fill="#3f9147" />
      <circle cx="372" cy="282" r="36" fill="#e23f2c" />
      <path d="m372 254 7 10 14-1-9 10 4 12-14-5-12 7 0-13-11-7 13-3Z" fill="#2f7a3b" />
      {/* Crate */}
      <path d="M52 288h536l-22 192H74Z" fill="#8c5a2b" />
      <path d="M40 286h560v54H40zM48 352h544v54H48zM56 418h528v62H56z" fill="#cf9250" />
      <path d="M40 286h28v194H60ZM572 286h28l-16 194h-12ZM306 286h28v194h-28z" fill="#b87a3a" />
      <g fill="#7a4a1f">
        {[54, 320, 586].map((x) => [312, 378, 448].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="4.5" />))}
      </g>
    </svg>
  );
}

/** Auto shop: a '70s two-tone pickup and the stripes that came on it. */
export function TruckArt() {
  const stripes = ["#17324d", "#e4572e", "#f3a712", "#fff3d9"];
  return (
    <>
      <span className="lv-ground lv-road" />
      <svg viewBox="180 92 1100 388" className="lv-piece lv-truck">
        <g fill="none" strokeWidth="27">
          {stripes.map((color, i) => (
            <path
              key={color}
              d={`M${240 - i * 8} 520C${470 + i * 4} 520 ${650 - i * 6} ${116 + i * 27} 890 ${116 + i * 27}H1320`}
              stroke={color}
            />
          ))}
        </g>
        <path d="M180 440h1100v40H180Z" fill="#17324d" />
        {/* Truck: cab, bed, and hood */}
        <path
          d="M640 396v-92l14-14h190l46-86c6-12 16-18 30-18h112c14 0 24 6 30 20l28 82 108 16c20 4 32 16 32 36v56Z"
          fill="#e4572e"
        />
        <path d="M640 340h590v56H640Z" fill="#fff3d9" />
        <path d="M640 334h590v8H640z" fill="#17324d" />
        <path d="M906 286 936 224c4-8 10-12 18-12h34v74ZM1002 212h26c8 0 14 4 18 12l20 62h-64Z" fill="#d7f0ee" />
        <path d="M654 290h190v12H654z" fill="#b83c18" />
        <path d="M892 300v92M1080 300v92" stroke="#b83c18" strokeWidth="4" />
        <path d="M916 316h26v7h-26z" fill="#17324d" />
        <circle cx="1206" cy="326" r="15" fill="#fff3d9" stroke="#17324d" strokeWidth="6" />
        <path d="M1216 386h40v18h-40zM616 386h36v18h-36z" fill="#93a4b3" />
        {[752, 1130].map((x) => (
          <g key={x}>
            <path d={`M${x - 66} 396a66 66 0 0 1 132 0Z`} fill="#17324d" />
            <circle cx={x} cy="400" r="50" fill="#0c1c2c" />
            <circle cx={x} cy="400" r="27" fill="#f0ede4" />
            <circle cx={x} cy="400" r="10" fill="#93a4b3" />
          </g>
        ))}
        {/* A canoe in the bed */}
        <path d="M602 284c50 22 170 22 236 0l-8-10c-60 14-160 14-220 0Z" fill="#f3a712" />
      </svg>
    </>
  );
}

/** Shop: one shelf, stocked by hand. */
export function ShelfArt() {
  const clay = "#a5472c";
  return (
    <>
      <span className="lv-ground lv-boards" />
      <svg viewBox="40 24 960 276" className="lv-piece lv-shelf">
        {/* Folded wool */}
        <g>
          <rect x="66" y="218" width="176" height="42" rx="18" fill="#fbf3e4" />
          <rect x="74" y="178" width="164" height="42" rx="18" fill="#3d5a73" />
          <rect x="70" y="138" width="170" height="42" rx="18" fill={clay} />
          <path d="M98 218v42M118 218v42M188 218v42M208 218v42" stroke={clay} strokeWidth="7" />
          <path d="M104 138v42M122 138v42M186 138v42M204 138v42" stroke="#fbf3e4" strokeWidth="7" />
          <path d="M102 178v42M206 178v42" stroke="#e9a826" strokeWidth="9" />
        </g>
        {/* Candle */}
        <path d="M296 196h70v64h-70z" fill={clay} />
        <path d="M306 212h50v30h-50z" fill="#fbf3e4" />
        <path d="M330 196v-14" stroke="#24261a" strokeWidth="3" />
        <path d="M331 146c14 16 14 34 0 38-14-4-14-20 0-38Z" fill="#e9a826" />
        {/* Stacked bowls */}
        <g transform="translate(-6)">
          <path d="M420 230h132c-6 20-18 30-34 30h-64c-16 0-28-10-34-30Z" fill={clay} />
          <path d="M428 200h116c-4 18-14 28-28 28h-60c-14 0-24-10-28-28Z" fill="#fbf3e4" />
          <path d="M436 172h100c-4 18-12 26-24 26h-52c-12 0-20-8-24-26Z" fill="#3d5a73" />
        </g>
        {/* Framed print */}
        <g transform="translate(-14)" className="lv-far">
          <path d="M612 92h150v168H612z" fill="#6b4224" />
          <path d="M624 104h126v144H624z" fill="#fbf3e4" />
          <path d="M638 118h98v116h-98z" fill="#cfe0dc" />
          <path d="m638 234 32-58 18 24 24-42 24 44v32Z" fill="#3d5a73" />
          <circle cx="712" cy="138" r="10" fill="#e9a826" />
        </g>
        {/* Mug, past the end of all but the widest screens */}
        <g transform="translate(250)" className="lv-spare">
          <path d="M822 194h74v50c0 10-6 16-16 16h-42c-10 0-16-6-16-16Z" fill="#fbf3e4" />
          <path d="M896 206c30-2 30 38 0 36v-10c14 0 14-16 0-16Z" fill="#fbf3e4" />
          <path d="m838 238 14-22 8 10 8-16 14 28Z" fill="#3d5a73" />
        </g>
        {/* Aspen branch in a jug */}
        <g transform="translate(-205)" className="lv-far">
          <path d="M1092 260c-32 0-44-20-44-48 0-30 22-36 22-60h56c0 24 22 30 22 60 0 28-10 48-44 48Z" fill="#fbf3e4" />
          <path d="M1068 144h60v13h-60zM1146 178c30-4 34 44-6 48v-13c18-4 18-24 6-24Z" fill="#fbf3e4" />
          <path
            d="M1094 146c-12-42-36-70-68-94M1096 144c4-46 22-78 58-102M1093 118c-16-16-40-24-66-26M1100 100c18-10 38-12 58-10"
            stroke="#efe9da"
            strokeWidth="5"
            fill="none"
          />
          <g fill="#e9a826">
            {[
              [1022, 44, 18],
              [1050, 64, 14],
              [1000, 70, 14],
              [1024, 92, 16],
              [1056, 94, 12],
              [1158, 36, 18],
              [1132, 58, 14],
              [1178, 66, 14],
              [1166, 94, 16],
              [1134, 92, 12],
              [1088, 28, 14],
              [1110, 48, 11],
            ].map(([x, y, r]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
            ))}
          </g>
        </g>
      </svg>
    </>
  );
}
