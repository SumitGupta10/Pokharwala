import { PuffShape } from "./PackArt";

// A tall climbing vine in the Mithila (Madhubani) style, for the two sides of a
// header: a winding stem with leaves, two violet makhana-lily flowers, bunches
// of makhana, and a parrot perched at the top. The vine sways from its root, the
// parrot nods and the makhana bob (see ".mural-" and ".vine-" in globals.css).
// `flip` mirrors it for the right-hand side; `dark` gives cream outlines for a
// dark green panel.

const C = {
  leaf: "#2F7D5B",
  leafLight: "#4BA57B",
  violet: "#8B5FBF",
  lilac: "#C3A4E6",
  gold: "#E3A72F",
  clay: "#C2502A",
  parrot: "#58B368",
  cream: "#F6E7B8",
  paper: "#FFFDF8",
  ink: "#1B2420",
};

const Ink = (props) => <path className="ink" pathLength="1" {...props} />;
const thin = { strokeWidth: 1.4 };

const STEM = "M100 372 C 54 316 146 262 100 204 C 60 152 136 108 100 52";
const LEAF = "M0 0 C 14 -17 42 -15 54 0 C 42 15 14 17 0 0 Z";
const PETAL = "M0 0 C -11 -13 -8 -31 0 -40 C 8 -31 11 -13 0 0 Z";

// [x, y, angle, points left?, lighter green?]
const leaves = [
  [82, 334, -22, true, false],
  [122, 286, -18, false, true],
  [86, 236, -26, true, true],
  [112, 176, -20, false, false],
  [88, 122, -28, true, false],
  [110, 82, -30, false, true],
];

function Flower({ x, y, angle = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <g className="mural-sway">
        {[
          [-52, C.lilac],
          [52, C.lilac],
          [-26, C.violet],
          [26, C.violet],
          [0, C.lilac],
        ].map(([a, colour]) => (
          <g key={a} transform={`rotate(${a})`}>
            <path className="fill" d={PETAL} fill={colour} />
            <Ink d={PETAL} />
          </g>
        ))}
        <circle className="fill" cx="0" cy="-4" r="5" fill={C.gold} />
        <circle className="ink" pathLength="1" cx="0" cy="-4" r="5" style={thin} />
      </g>
    </g>
  );
}

function Parrot() {
  const BODY = "M-6 6 C -4 -22 30 -26 34 -4 C 36 12 22 24 8 22 L -22 52 L -12 20 C -10 14 -8 10 -6 6 Z";
  return (
    <g className="vine-nod">
      <path className="fill" d={BODY} fill={C.parrot} />
      <path className="fill" d="M-12 20 L -22 52 L 8 22 Z" fill={C.leaf} />
      <Ink d={BODY} />
      <Ink d="M0 4 C 10 0 18 6 16 18 M-4 12 C 4 10 10 14 9 21" style={thin} />
      {/* collar, beak, eye */}
      <Ink d="M10 -18 C 16 -10 26 -8 33 -10" style={{ ...thin, "--ink-c": C.clay }} />
      <path className="fill" d="M32 -12 C 46 -14 48 -2 38 4 C 38 -2 36 -6 32 -6 Z" fill={C.clay} />
      <Ink d="M32 -12 C 46 -14 48 -2 38 4 C 38 -2 36 -6 32 -6" />
      <circle className="fill" cx="24" cy="-13" r="4" fill={C.paper} />
      <circle className="fill" cx="25" cy="-13" r="1.800" fill={C.ink} />
      {/* feet on the stem */}
      <Ink d="M6 22 v 8 M14 21 v 8" style={thin} />
    </g>
  );
}

export default function Vine({ flip = false, dark = false, className = "" }) {
  return (
    <svg viewBox="0 0 200 380" className={`mithila ${className}`} data-draw aria-hidden="true" style={dark ? { "--ink-c": C.cream } : undefined}>
      <g transform={flip ? "translate(200 0) scale(-1 1)" : undefined}>
        <g className="vine-sway">
          <g style={{ "--d": "0s" }}>
            <Ink d={STEM} style={{ strokeWidth: 3 }} />
            {/* twigs to the flowers */}
            <Ink d="M118 262 q 26 -6 40 -22" />
            <Ink d="M84 150 q -24 -4 -40 -20" />
          </g>

          <g style={{ "--d": "0.35s" }}>
            {leaves.map(([x, y, angle, left, light]) => (
              <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${left ? -1 : 1} 1) rotate(${angle})`}>
                <path className="fill" d={LEAF} fill={light ? C.leafLight : C.leaf} />
                <Ink d={LEAF} />
                <Ink d="M4 0 H 48 M16 0 l 8 -8 M16 0 l 8 8 M30 0 l 7 -7 M30 0 l 7 7" style={thin} />
              </g>
            ))}
          </g>

          <g style={{ "--d": "0.8s" }}>
            <Flower x={160} y={238} angle={24} />
            <Flower x={42} y={128} angle={-26} />
          </g>

          {/* bunches of makhana */}
          <g className="fill" style={{ "--d": "1.1s" }}>
            <g className="mural-hop" style={{ animationDuration: "3.6s" }}>
              <PuffShape x={52} y={300} r={9} rotate={30} />
              <PuffShape x={38} y={288} r={7} rotate={160} />
              <PuffShape x={40} y={308} r={6} rotate={250} />
            </g>
            <g className="mural-hop" style={{ animationDuration: "3.6s", animationDelay: "-1.6s" }}>
              <PuffShape x={152} y={186} r={9} rotate={200} />
              <PuffShape x={166} y={174} r={7} rotate={80} />
              <PuffShape x={164} y={196} r={6} rotate={320} />
            </g>
            <g className="mural-hop" style={{ animationDuration: "4.2s", animationDelay: "-0.8s" }}>
              <PuffShape x={150} y={96} r={7} rotate={120} />
              <PuffShape x={30} y={220} r={7} rotate={10} />
            </g>
          </g>

          <g style={{ "--d": "1.2s" }} transform="translate(96 32)">
            <Parrot />
          </g>
        </g>
      </g>
    </svg>
  );
}
