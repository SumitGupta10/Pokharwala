"use client";

import { PuffShape } from "./PackArt";
import { useLang } from "./LangProvider";

// Artwork in the style of Mithila (Madhubani) painting: bold ink outlines, double
// lines, flat colour and the region's favourite motifs: fish, peacock, lotus, sun.
// Inside an element marked data-draw, the ink lines are drawn stroke by stroke and
// the colour washes in afterwards (see globals.css).

const C = {
  lotus: "#D4577B",
  blush: "#F3A6BC",
  gold: "#E3A72F",
  clay: "#C2502A",
  leaf: "#2F7D5B",
  indigo: "#2C4A8C",
  paper: "#FFFDF8",
  ink: "#1B2420",
};

const Ink = (props) => <path className="ink" pathLength="1" {...props} />;
const InkCircle = (props) => <circle className="ink" pathLength="1" {...props} />;

const FISH_BODY = "M50 0 C 30 -28 -20 -28 -44 -6 L -62 -24 L -56 0 L -62 24 L -44 6 C -20 28 30 28 50 0 Z";

// A fish facing right, about 112 x 56 units, centred on the origin.
export function FishShape({ body = C.lotus, accent = C.gold }) {
  const scales = [];
  for (const x of [-30, -16, -2]) for (const y of [-9, 1, 11]) scales.push([x, y]);
  return (
    <g>
      <path className="fill" d="M8 -21 q -12 -17 -30 -9 q 11 2 15 11 Z" fill={accent} />
      <path className="fill" d="M6 21 q -10 15 -26 9 q 10 -2 13 -10 Z" fill={accent} />
      <path className="fill" d={FISH_BODY} fill={body} />
      <path className="fill" d="M-44 -6 L -62 -24 L -56 0 L -62 24 L -44 6 Z" fill={accent} />
      <path className="fill" d="M50 0 C 42 -12 32 -18 20 -19 Q 11 0 20 19 C 32 18 42 12 50 0 Z" fill={C.paper} />

      <Ink d="M8 -21 q -12 -17 -30 -9 q 11 2 15 11" />
      <Ink d="M6 21 q -10 15 -26 9 q 10 -2 13 -10" />
      <Ink d={FISH_BODY} />
      <Ink d="M20 -19 Q 11 0 20 19" />
      <Ink d="M15 -20 Q 6 0 15 20" />
      {scales.map(([x, y]) => (
        <Ink key={`${x}${y}`} d={`M${x - 6} ${y} q 6 -8 12 0`} />
      ))}
      <Ink d="M-46 -3 L -58 -17 M-46 0 L -55 0 M-46 3 L -58 17" />
      <circle className="fill" cx="33" cy="-5" r="6.500" fill={C.paper} />
      <InkCircle cx="33" cy="-5" r="6.500" />
      <circle className="fill" cx="34" cy="-5" r="2.800" fill={C.ink} />
      <Ink d="M47 4 q -5 4 -10 1" />
    </g>
  );
}

export function Sun() {
  return (
    <g>
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 30})`}>
          <path className="fill" d="M-9 -35 L0 -58 L9 -35 Z" fill={i % 2 ? C.clay : C.gold} />
          <Ink d="M-9 -35 L0 -58 L9 -35" />
        </g>
      ))}
      <circle className="fill" r="33" fill={C.gold} />
      <circle className="fill" r="25" fill="#F6D36B" />
      <InkCircle r="33" />
      <InkCircle r="25" />
      {/* face */}
      <path className="fill" d="M-15 -5 q 6 -7 12 0 q -6 5 -12 0 Z" fill={C.paper} />
      <path className="fill" d="M3 -5 q 6 -7 12 0 q -6 5 -12 0 Z" fill={C.paper} />
      <Ink d="M-15 -5 q 6 -7 12 0 q -6 5 -12 0" />
      <Ink d="M3 -5 q 6 -7 12 0 q -6 5 -12 0" />
      <circle className="fill" cx="-9" cy="-5" r="2" fill={C.ink} />
      <circle className="fill" cx="9" cy="-5" r="2" fill={C.ink} />
      <Ink d="M-17 -12 q 8 -6 14 -1 M3 -13 q 6 -5 14 1" />
      <Ink d="M0 -4 v9 q 0 3 -4 3" />
      <path className="fill" d="M-8 13 q 8 7 16 0 q -8 2 -16 0 Z" fill={C.clay} />
      <Ink d="M-8 13 q 8 7 16 0" />
      <circle className="fill" cx="0" cy="-16" r="2.400" fill={C.clay} />
    </g>
  );
}

const PETAL = "M0 -70 C 22 -44 22 -12 0 10 C -22 -12 -22 -44 0 -70 Z";

export function Lotus() {
  const petals = [
    [-62, C.blush],
    [62, C.blush],
    [-32, C.lotus],
    [32, C.lotus],
    [0, "#E77A9B"],
  ];
  return (
    <g>
      <path className="fill" d="M-58 16 Q 0 44 58 16 Q 0 26 -58 16 Z" fill={C.leaf} />
      <Ink d="M-58 16 Q 0 44 58 16 Q 0 26 -58 16" />
      {petals.map(([angle, colour]) => (
        <g key={angle} transform={`rotate(${angle} 0 10)`}>
          <path className="fill" d={PETAL} fill={colour} />
          <Ink d={PETAL} />
          <Ink d="M0 -54 V 2" />
          <Ink d="M-7 -40 Q -9 -18 -3 0 M7 -40 Q 9 -18 3 0" />
        </g>
      ))}
      <circle className="fill" cx="0" cy="6" r="6" fill={C.gold} />
      <InkCircle cx="0" cy="6" r="6" />
    </g>
  );
}

const FEATHER = "M0 0 C -11 -40 -9 -76 0 -90 C 9 -76 11 -40 0 0 Z";

// A peacock facing right with its tail fanned out behind it.
export function Peacock() {
  return (
    <g>
      {[-66, -44, -22, 0, 22, 44, 66].map((angle, i) => (
        <g key={angle} transform={`rotate(${angle - 14} 0 6)`}>
          <path className="fill" d={FEATHER} fill={i % 2 ? C.leaf : "#3C9068"} />
          <Ink d={FEATHER} />
          <Ink d="M0 -4 V -60" />
          <circle className="fill" cx="0" cy="-70" r="7" fill={C.gold} />
          <circle className="fill" cx="0" cy="-70" r="3.600" fill={C.indigo} />
          <InkCircle cx="0" cy="-70" r="7" />
        </g>
      ))}
      {/* legs */}
      <Ink d="M-4 28 V 46 M-4 46 l -6 4 M-4 46 l 6 4 M8 28 V 46 M8 46 l -6 4 M8 46 l 6 4" />
      {/* body and neck */}
      <path className="fill" d="M-18 8 C -18 -10 0 -18 12 -12 C 24 -34 16 -50 30 -58 C 40 -62 46 -52 40 -46 C 34 -44 34 -30 30 -14 C 28 12 18 30 2 30 C -10 30 -18 20 -18 8 Z" fill={C.indigo} />
      <Ink d="M-18 8 C -18 -10 0 -18 12 -12 C 24 -34 16 -50 30 -58 C 40 -62 46 -52 40 -46 C 34 -44 34 -30 30 -14 C 28 12 18 30 2 30 C -10 30 -18 20 -18 8 Z" />
      <Ink d="M-10 10 q 8 -8 16 0 M-6 20 q 8 -8 16 0 M4 2 q 8 -8 16 0" />
      {/* beak, eye, crest */}
      <path className="fill" d="M42 -54 L 54 -50 L 42 -46 Z" fill={C.gold} />
      <Ink d="M42 -54 L 54 -50 L 42 -46" />
      <circle className="fill" cx="35" cy="-52" r="2.800" fill={C.paper} />
      <circle className="fill" cx="35.500" cy="-52" r="1.300" fill={C.ink} />
      <Ink d="M30 -58 L 26 -72 M33 -59 L 33 -75 M36 -58 L 41 -72" />
      <circle className="fill" cx="26" cy="-74" r="2.600" fill={C.clay} />
      <circle className="fill" cx="33" cy="-77" r="2.600" fill={C.clay} />
      <circle className="fill" cx="41" cy="-74" r="2.600" fill={C.clay} />
    </g>
  );
}

function DotFlower({ x, y }) {
  return (
    <g className="fill" transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cx={Math.round(Math.cos((a * Math.PI) / 180) * 6 * 10) / 10} cy={Math.round(Math.sin((a * Math.PI) / 180) * 6 * 10) / 10} r="2.600" fill={C.clay} />
      ))}
      <circle r="2.400" fill={C.gold} />
    </g>
  );
}

const wave = (x, y, n) => `M${x} ${y} ` + Array.from({ length: n }, () => "q 14 -9 28 0 t 28 0").join(" ");

// The full painting: two fish and two peacocks around a lotus pond, under the sun.
export function MithilaScene({ className = "" }) {
  const { t } = useLang();
  return (
    <svg
      viewBox="0 0 900 320"
      preserveAspectRatio="xMidYMid slice"
      className={`mithila ${className}`}
      data-draw
      role="img"
      aria-label={t(
        "Mithila painting of two fish and two peacocks around a lotus pond, with the sun above",
        "मिथिला पेंटिंग: कमल वाले पोखर के चारों ओर दो मछलियाँ और दो मोर, ऊपर सूरज"
      )}
    >
      <rect x="1" y="1" width="898" height="318" rx="22" fill={C.paper} />
      <g style={{ "--d": "0s" }}>
        <rect className="ink" pathLength="1" x="8" y="8" width="884" height="304" rx="18" />
        <rect className="ink" pathLength="1" x="18" y="18" width="864" height="284" rx="12" style={{ strokeWidth: 1.2 }} />
      </g>

      {/* pond */}
      <g style={{ "--d": "0.15s", "--ink-c": C.indigo }}>
        <Ink d={wave(150, 268, 11)} />
        <Ink d={wave(178, 284, 10)} />
        <Ink d={wave(150, 300, 11)} />
      </g>

      <g style={{ "--d": "0.3s" }}>
        <g transform="translate(138 206) scale(1.15)">
          <Peacock />
        </g>
        <g transform="translate(762 206) scale(-1.15 1.15)">
          <Peacock />
        </g>
      </g>

      <g style={{ "--d": "0.7s" }}>
        <g transform="translate(296 222) scale(1.2)">
          <FishShape />
        </g>
        <g transform="translate(604 222) scale(-1.2 1.2)">
          <FishShape body={C.clay} />
        </g>
      </g>

      <g style={{ "--d": "1.050s" }} transform="translate(450 244)">
        <Lotus />
      </g>

      <g style={{ "--d": "1.400s" }} transform="translate(450 84) scale(0.82)">
        <Sun />
      </g>

      {/* makhana and little flowers fill the empty space, as Mithila painters do */}
      <g className="fill" style={{ "--d": "1.700s" }}>
        <PuffShape x={236} y={96} r={11} rotate={30} />
        <PuffShape x={664} y={96} r={11} rotate={200} />
        <PuffShape x={346} y={134} r={8} rotate={120} />
        <PuffShape x={554} y={134} r={8} rotate={300} />
        <PuffShape x={300} y={60} r={7} rotate={80} />
        <PuffShape x={600} y={60} r={7} rotate={250} />
      </g>
      <g style={{ "--d": "1.700s" }}>
        <DotFlower x={206} y={52} />
        <DotFlower x={694} y={52} />
        <DotFlower x={372} y={84} />
        <DotFlower x={528} y={84} />
        <DotFlower x={48} y={52} />
        <DotFlower x={852} y={52} />
      </g>
    </svg>
  );
}

// A single motif on its own, for corners and section headers.
export function MithilaMotif({ kind = "fish", className = "", label }) {
  const art = { fish: <FishShape />, lotus: <Lotus />, sun: <Sun />, peacock: <Peacock /> }[kind];
  const box = { fish: "-68 -36 136 72", lotus: "-74 -78 148 126", sun: "-62 -62 124 124", peacock: "-104 -104 208 162" }[kind];
  return (
    <svg viewBox={box} className={`mithila ${className}`} data-draw role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {art}
    </svg>
  );
}
