import { PuffShape } from "./PackArt";

// Hand-drawn pictures for each step of making makhana, in the style of Mithila
// painting: flat natural colours, bold ink outlines, a double border.
// A real photo dropped into public/process replaces the drawing (see ProcessPicture).

const INK = "#1b2420";
const ink = { stroke: INK, strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" };
const C = {
  paper: "#fffdf8",
  water: "#2f6f9f",
  leaf: "#2f7d5b",
  leafDark: "#0f3b2e",
  gold: "#e3a72f",
  lotus: "#c94c73",
  clay: "#b8532a",
  skin: "#d9a06b",
  seed: "#2a1a10",
  wood: "#9a6a3c",
};

function Frame({ children, sky = C.paper }) {
  return (
    <>
      <rect x="4" y="4" width="392" height="292" rx="18" fill={sky} {...ink} />
      <rect x="13" y="13" width="374" height="274" rx="12" fill="none" stroke={INK} strokeWidth="1.2" />
      {children}
      {[40, 110, 180, 250, 320].map((x) => (
        <g key={x} fill={C.clay}>
          <circle cx={x + 20} cy="24" r="2" />
          <circle cx={x + 20} cy="276" r="2" />
        </g>
      ))}
    </>
  );
}

function Sun({ x = 330, y = 62, r = 22 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={`M0 ${-r - 4} L5 ${-r - 16} L-5 ${-r - 16} Z`} transform={`rotate(${i * 30})`} fill={i % 2 ? C.clay : C.gold} {...ink} strokeWidth="1.6" />
      ))}
      <circle r={r} fill={C.gold} {...ink} />
      <circle cx="-7" cy="-4" r="2" fill={INK} />
      <circle cx="7" cy="-4" r="2" fill={INK} />
      <path d="M-8 7 Q0 14 8 7" fill="none" {...ink} strokeWidth="1.8" />
    </g>
  );
}

function Water({ y = 200, rows = 3 }) {
  return (
    <g fill="none" stroke={C.water} strokeWidth="2.6" strokeLinecap="round">
      {Array.from({ length: rows }, (_, r) => (
        <path
          key={r}
          d={`M${24 + (r % 2) * 14} ${y + r * 22} ${Array.from({ length: 9 }, () => "q10 -9 20 0 t20 0").join(" ")}`}
          opacity={1 - r * 0.2}
        />
      ))}
    </g>
  );
}

// The round, notched, prickly leaf of the makhana plant.
function Pad({ x, y, r = 30, rot = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={`M0 0 L${r} ${-r * 0.22} A${r} ${r * 0.62} 0 1 0 ${r} ${r * 0.22} Z`} fill={C.leaf} {...ink} />
      <path d={`M0 0 L${-r * 0.8} 0 M0 0 L${-r * 0.4} ${-r * 0.45} M0 0 L${-r * 0.4} ${r * 0.45}`} stroke={C.leafDark} strokeWidth="1.6" fill="none" />
    </g>
  );
}

function Flower({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-50, -25, 0, 25, 50].map((a) => (
        <path key={a} d="M0 0 C-9 -12 -7 -26 0 -34 C7 -26 9 -12 0 0 Z" transform={`rotate(${a})`} fill={C.lotus} {...ink} strokeWidth="1.8" />
      ))}
      <circle r="4" fill={C.gold} {...ink} strokeWidth="1.4" />
    </g>
  );
}

// A villager drawn the Mithila way: side-on face with one large eye.
// Origin is at the feet. `arms` is an SVG path for the arms; `sari` draws a woman.
function Person({ x, y, flip = false, shirt = C.clay, arms = "M-8 -58 L-26 -38 M8 -58 L26 -38", sari = false, cut = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      {cut < 34 && <path d={`M-13 ${-cut} L-10 -34 L10 -34 L13 ${-cut} Z`} fill={sari ? C.lotus : "#fff"} {...ink} />}
      <path d="M-11 -34 L-9 -66 L9 -66 L11 -34 Z" fill={shirt} {...ink} />
      <path d={arms} fill="none" stroke={C.skin} strokeWidth="6" strokeLinecap="round" />
      <path d={arms} fill="none" {...ink} strokeWidth="1.2" opacity="0.5" />
      <circle cx="0" cy="-78" r="11" fill={C.skin} {...ink} />
      <ellipse cx="4" cy="-79" rx="4" ry="2.6" fill="#fff" stroke={INK} strokeWidth="1.2" />
      <circle cx="5" cy="-79" r="1.5" fill={INK} />
      {sari ? (
        <path d="M-12 -80 Q-4 -98 10 -86 L11 -78 Q0 -92 -11 -70 Z" fill={C.gold} {...ink} strokeWidth="1.8" />
      ) : (
        <path d="M-11 -82 Q0 -102 11 -82 Q0 -90 -11 -82 Z" fill={C.gold} {...ink} strokeWidth="1.8" />
      )}
    </g>
  );
}

function Seeds({ points, r = 4 }) {
  return (
    <g fill={C.seed}>
      {points.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={r} />
      ))}
    </g>
  );
}

// Woven bamboo basket.
function Basket({ x, y, w = 60, h = 30, fill = C.gold }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${-w / 2} 0 L${-w / 2 + 8} ${h} L${w / 2 - 8} ${h} L${w / 2} 0 Z`} fill={fill} {...ink} />
      <path d={`M${-w / 2 + 3} ${h * 0.35} H${w / 2 - 3} M${-w / 2 + 6} ${h * 0.7} H${w / 2 - 6}`} stroke={INK} strokeWidth="1.3" />
      <ellipse cx="0" cy="0" rx={w / 2} ry="6" fill="#fff6dc" {...ink} />
    </g>
  );
}

const grid = (x0, y0, cols, rows, dx, dy) =>
  Array.from({ length: cols * rows }, (_, i) => [x0 + (i % cols) * dx + (Math.floor(i / cols) % 2) * (dx / 2), y0 + Math.floor(i / cols) * dy]);

const scenes = {
  cultivation: (
    <Frame>
      <Sun />
      <Water y={188} rows={4} />
      <Pad x={96} y={176} r={44} rot={-8} />
      <Pad x={238} y={206} r={52} rot={170} />
      <Pad x={316} y={160} r={30} rot={20} />
      <Pad x={160} y={240} r={28} rot={-30} />
      <Flower x={176} y={166} s={1.1} />
      <Flower x={300} y={236} s={0.8} />
    </Frame>
  ),
  harvesting: (
    <Frame>
      <Sun x={62} y={62} r={18} />
      <Person x={150} y={236} cut={34} shirt={C.clay} arms="M-8 -58 L-30 -40 M8 -58 L34 -44" />
      <Person x={262} y={240} cut={34} flip shirt={C.leaf} arms="M-8 -58 L-24 -30 M8 -58 L30 -36" />
      <Basket x={206} y={190} w={56} h={22} />
      <Seeds points={[[196, 188], [206, 186], [216, 189]]} r={3.4} />
      <Water y={206} rows={3} />
      <Pad x={66} y={236} r={30} rot={10} />
      <Pad x={338} y={228} r={34} rot={185} />
    </Frame>
  ),
  washing: (
    <Frame>
      <Person x={128} y={232} cut={34} sari shirt={C.gold} arms="M-8 -58 L18 -34 M8 -58 L40 -34" />
      <Basket x={210} y={186} w={84} h={30} />
      <Seeds points={grid(184, 184, 6, 1, 10, 0)} r={3.6} />
      <g fill={C.water} {...ink} strokeWidth="1.4">
        {[[190, 150], [214, 136], [238, 152], [262, 172], [166, 168]].map(([x, y]) => (
          <path key={x} d={`M${x} ${y} q-6 10 0 14 q6 -4 0 -14 Z`} />
        ))}
      </g>
      <Water y={222} rows={3} />
      <Pad x={326} y={236} r={30} rot={190} />
    </Frame>
  ),
  drying: (
    <Frame>
      <Sun x={200} y={74} r={30} />
      <path d="M52 178 L348 178 L372 256 L28 256 Z" fill="#f6e3b0" {...ink} />
      <path d="M60 196 H340 M48 218 H352 M38 238 H362" stroke={C.wood} strokeWidth="1.4" />
      <Seeds points={[...grid(72, 190, 13, 1, 21, 0), ...grid(58, 208, 14, 1, 21, 0), ...grid(52, 228, 15, 1, 21, 0), ...grid(46, 246, 15, 1, 21, 0)]} r={4} />
    </Frame>
  ),
  grading: (
    <Frame>
      {[
        [200, 92, 62, 5.4],
        [200, 156, 76, 4.2],
        [200, 224, 90, 3],
      ].map(([x, y, w, r], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y + 12} rx={w} ry="20" fill={C.wood} {...ink} />
          <ellipse cx={x} cy={y} rx={w} ry="20" fill="#fff6dc" {...ink} />
          <Seeds points={grid(x - w + 22, y - 6, Math.floor((w * 2 - 40) / (r * 3.4)), 2, r * 3.4, r * 2.6)} r={r} />
        </g>
      ))}
      <Person x={66} y={262} shirt={C.leaf} arms="M-8 -58 L-22 -36 M8 -58 L34 -74" />
    </Frame>
  ),
  tempering: (
    <Frame sky="#fbf3dd">
      <g transform="translate(330 60)">
        <path d="M0 -20 A20 20 0 1 0 14 14 A15 15 0 1 1 0 -20 Z" fill={C.gold} {...ink} />
      </g>
      {[[70, 250, 1], [200, 252, 1.25], [330, 250, 1]].map(([x, y, s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M-22 -70 Q-48 -40 -34 0 H34 Q48 -40 22 -70 Z" fill={C.clay} {...ink} />
          <path d="M-26 -70 H26 L20 -84 H-20 Z" fill={C.wood} {...ink} />
          <path d="M-36 -34 Q0 -22 36 -34" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" />
          <path d="M-30 -14 Q0 -4 30 -14" fill="none" stroke={C.gold} strokeWidth="2" />
        </g>
      ))}
      <Seeds points={[[124, 246], [136, 250], [262, 248], [274, 244], [130, 238]]} r={4} />
    </Frame>
  ),
  roasting: (
    <Frame>
      <Person x={96} y={262} shirt={C.clay} arms="M-8 -58 L-20 -34 M8 -58 L52 -72" />
      <path d="M144 188 L210 150" {...ink} stroke={C.wood} strokeWidth="6" />
      <path d="M150 158 H330 Q322 214 240 214 Q158 214 150 158 Z" fill="#3a3f3d" {...ink} />
      <ellipse cx="240" cy="158" rx="90" ry="14" fill="#55504a" {...ink} />
      <Seeds points={grid(184, 154, 8, 2, 15, 7)} r={4} />
      <path d="M170 262 H310 L296 222 H184 Z" fill={C.clay} {...ink} />
      {[200, 226, 252, 278].map((x, i) => (
        <path key={x} d={`M${x} 226 q-12 -18 0 -34 q4 12 10 6 q6 16 -10 28 Z`} fill={i % 2 ? C.gold : "#e56a2b"} {...ink} strokeWidth="1.6" transform={`translate(0 ${i % 2 ? 4 : 0})`} />
      ))}
      <g fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" opacity="0.5">
        <path d="M214 132 q-8 -12 0 -22 q8 -10 0 -22" />
        <path d="M264 132 q-8 -12 0 -22 q8 -10 0 -22" />
      </g>
    </Frame>
  ),
  popping: (
    <Frame>
      <Person x={84} y={262} shirt={C.leaf} arms="M-8 -58 L-18 -34 M8 -58 L50 -92" />
      <g transform="rotate(-24 196 132)">
        <rect x="130" y="126" width="96" height="10" rx="5" fill={C.wood} {...ink} />
        <rect x="214" y="104" width="34" height="54" rx="8" fill="#7a4a22" {...ink} />
      </g>
      <path d="M176 262 H340 L326 232 H190 Z" fill={C.wood} {...ink} />
      <path d="M244 226 a14 14 0 0 1 -26 -8 Z" fill={C.seed} {...ink} strokeWidth="1.4" />
      <path d="M270 226 a14 14 0 0 0 26 -8 Z" fill={C.seed} {...ink} strokeWidth="1.4" />
      <PuffShape x={258} y={196} r={20} rotate={10} />
      <PuffShape x={316} y={128} r={15} rotate={-20} />
      <PuffShape x={278} y={92} r={12} rotate={30} />
      <PuffShape x={340} y={186} r={11} rotate={50} />
      <g stroke={C.gold} strokeWidth="3" strokeLinecap="round">
        <path d="M232 170 L222 156 M258 160 V144 M284 170 L296 156" />
      </g>
    </Frame>
  ),
  cleaning: (
    <Frame>
      <Person x={104} y={262} sari shirt={C.gold} arms="M-8 -58 L22 -62 M8 -58 L46 -70" />
      <g transform="rotate(-10 250 150)">
        <path d="M160 128 H340 L316 188 H184 Z" fill="#f6e3b0" {...ink} />
        <path d="M172 146 H328 M180 166 H320" stroke={C.wood} strokeWidth="1.4" />
        <PuffShape x={214} y={142} r={13} />
        <PuffShape x={250} y={150} r={15} rotate={30} />
        <PuffShape x={288} y={142} r={12} rotate={-20} />
        <PuffShape x={232} y={170} r={11} rotate={60} />
        <PuffShape x={274} y={172} r={12} rotate={10} />
      </g>
      <g fill={C.seed}>
        {[[330, 214], [346, 232], [318, 244], [352, 256], [300, 262], [336, 268]].map(([x, y], i) => (
          <path key={i} d={`M${x} ${y} a6 6 0 0 1 10 4 Z`} transform={`rotate(${i * 47} ${x} ${y})`} />
        ))}
      </g>
    </Frame>
  ),
  sizing: (
    <Frame>
      <PuffShape x={86} y={150} r={24} rotate={10} />
      <PuffShape x={196} y={142} r={34} rotate={-12} />
      <PuffShape x={320} y={132} r={44} rotate={20} />
      <path d="M40 214 H360" {...ink} />
      {Array.from({ length: 17 }, (_, i) => (
        <path key={i} d={`M${40 + i * 20} 214 v${i % 4 === 0 ? 16 : 8}`} {...ink} strokeWidth="1.8" />
      ))}
      <g fontFamily="var(--font-display), serif" fontWeight="600" fontSize="19" fill={INK} textAnchor="middle">
        <text x="86" y="258">4 Suta</text>
        <text x="196" y="258">5 Suta</text>
        <text x="320" y="258">6 Suta</text>
      </g>
    </Frame>
  ),
  packaging: (
    <Frame>
      <Person x={86} y={262} sari shirt={C.leaf} arms="M-8 -58 L18 -40 M8 -58 L44 -52" />
      {[[204, C.leafDark, 1], [300, C.clay, 0.82]].map(([x, fill, s]) => (
        <g key={x} transform={`translate(${x} 262) scale(${s})`}>
          <path d="M-52 0 L-46 -176 H46 L52 0 Z" fill={fill} {...ink} />
          <path d="M-46 -176 H46 L44 -158 H-44 Z" fill={C.gold} {...ink} />
          <circle cx="0" cy="-70" r="34" fill="#fffdf8" {...ink} />
          <PuffShape x={-10} y={-76} r={13} />
          <PuffShape x={12} y={-62} r={12} rotate={40} />
          <path d="M-28 -124 H28" stroke={C.gold} strokeWidth="5" strokeLinecap="round" />
        </g>
      ))}
    </Frame>
  ),
  dispatch: (
    <Frame>
      <Sun x={66} y={66} r={18} />
      <path d="M24 244 H376" {...ink} />
      <rect x="70" y="120" width="170" height="104" rx="8" fill={C.leafDark} {...ink} />
      <PuffShape x={130} y={172} r={20} />
      <PuffShape x={176} y={178} r={16} rotate={40} />
      <path d="M240 150 H296 L330 190 V224 H240 Z" fill={C.gold} {...ink} />
      <path d="M254 162 H290 L310 188 H254 Z" fill="#dff0f5" {...ink} strokeWidth="1.8" />
      {[116, 290].map((x) => (
        <g key={x}>
          <circle cx={x} cy="230" r="22" fill={INK} />
          <circle cx={x} cy="230" r="9" fill={C.gold} {...ink} strokeWidth="1.6" />
        </g>
      ))}
      <g stroke={C.clay} strokeWidth="3" strokeLinecap="round">
        <path d="M30 150 H56 M22 176 H50 M34 202 H58" />
      </g>
    </Frame>
  ),
};

export default function ProcessArt({ kind, label, className = "" }) {
  return (
    <svg viewBox="0 0 400 300" className={className} role="img" aria-label={label}>
      {scenes[kind] || scenes.cultivation}
    </svg>
  );
}
