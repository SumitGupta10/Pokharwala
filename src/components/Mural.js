"use client";

import { FishShape, Lotus, Peacock, Sun } from "./MithilaArt";
import { useLang } from "./LangProvider";
import { PuffShape } from "./PackArt";

// The round painting in page headers, in the Mithila (Madhubani) style: a
// medallion with a ring of sun rays turning slowly round it, a different motif
// in the middle for each page, and either a pair of fish or a circle of makhana
// going round. Lotus buds sway in the corners. Like the other paintings it is
// inked first and coloured after (data-draw), then keeps moving (see ".mural-"
// in globals.css).
//
//   kind="basket"   shop       basket of makhana, fish circling
//   kind="sun"      process    the sun that dries the seeds, makhana circling
//   kind="sacks"    wholesale  two full sacks, fish circling
//   kind="lotus"    about      lotus in the pond, fish circling
//   kind="parcel"   track      a tied parcel, makhana circling
//   kind="peacock"  contact    peacock, makhana circling
//
// Pass `dark` when it sits on a dark green panel: the parts drawn straight onto
// the panel then get cream outlines.

const C = {
  lotus: "#D4577B",
  blush: "#F3A6BC",
  gold: "#E3A72F",
  clay: "#C2502A",
  leaf: "#2F7D5B",
  indigo: "#2C4A8C",
  water: "#CFE8DC",
  sand: "#FBE7B2",
  rose: "#F8DCCB",
  paper: "#FFFDF8",
  cream: "#F6E7B8",
};

const Ink = (props) => <path className="ink" pathLength="1" {...props} />;
const InkCircle = (props) => <circle className="ink" pathLength="1" {...props} />;
const thin = { strokeWidth: 1.4 };

const CX = 210;
const CY = 200;
const wave = (x, y, n) => `M${x} ${y} ` + Array.from({ length: n }, () => "q 14 -9 28 0 t 28 0").join(" ");
const PETAL = "M0 0 C -12 -14 -9 -34 0 -44 C 9 -34 12 -14 0 0 Z";
const BASKET = "M-38 -6 Q 0 8 38 -6 L 27 28 Q 0 38 -27 28 Z";
const SACK = "M-24 -20 Q -34 18 -24 34 H 24 Q 34 18 24 -20 Q 0 -10 -24 -20 Z";

function Basket() {
  return (
    <>
      <g className="fill">
        <PuffShape x={CX - 16} y={CY - 6} r={11} rotate={20} />
        <PuffShape x={CX + 2} y={CY - 12} r={13} rotate={140} />
        <PuffShape x={CX + 19} y={CY - 5} r={11} rotate={260} />
        <PuffShape x={CX - 7} y={CY - 24} r={10} rotate={80} />
        <PuffShape x={CX + 11} y={CY - 26} r={9} rotate={310} />
      </g>
      <g transform={`translate(${CX} ${CY + 6})`}>
        <path className="fill" d={BASKET} fill={C.gold} />
        <Ink d={BASKET} />
        <Ink d="M-34 6 Q 0 18 34 6 M-30 17 Q 0 28 30 17" style={thin} />
        <Ink d="M-20 -2 L -14 31 M0 2 V 35 M20 -2 L 14 31" style={thin} />
      </g>
      {/* makhana popping out of the basket */}
      <g className="fill">
        <g className="mural-hop">
          <PuffShape x={CX - 26} y={CY - 44} r={7} rotate={60} />
        </g>
        <g className="mural-hop" style={{ animationDelay: "-0.9s" }}>
          <PuffShape x={CX + 1} y={CY - 52} r={8} rotate={200} />
        </g>
        <g className="mural-hop" style={{ animationDelay: "-1.7s" }}>
          <PuffShape x={CX + 27} y={CY - 42} r={7} rotate={330} />
        </g>
      </g>
    </>
  );
}

export function Sack({ x, y, colour }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="fill" d={SACK} fill={colour} />
      <Ink d={SACK} />
      {/* tied neck */}
      <path className="fill" d="M-16 -20 Q -22 -36 -8 -32 Q 0 -40 8 -32 Q 22 -36 16 -20 Q 0 -12 -16 -20 Z" fill={colour} />
      <Ink d="M-16 -20 Q -22 -36 -8 -32 Q 0 -40 8 -32 Q 22 -36 16 -20" />
      <Ink d="M-17 -19 Q 0 -11 17 -19" />
      {/* stitched label with a makhana on it */}
      <circle className="fill" cx="0" cy="10" r="13" fill={C.paper} />
      <InkCircle cx="0" cy="10" r="13" style={thin} />
      <g className="fill">
        <PuffShape x={0} y={10} r={8} rotate={40} />
      </g>
    </g>
  );
}

function Parcel() {
  return (
    <g transform={`translate(${CX} ${CY + 6})`}>
      <rect className="fill" x="-38" y="-30" width="76" height="62" rx="6" fill={C.gold} />
      <rect className="ink" pathLength="1" x="-38" y="-30" width="76" height="62" rx="6" />
      {/* string */}
      <path className="fill" d="M-6 -30 H 6 V 32 H -6 Z M-38 -5 H 38 V 7 H -38 Z" fill={C.clay} />
      <Ink d="M-6 -30 V 32 M6 -30 V 32 M-38 -5 H 38 M-38 7 H 38" style={thin} />
      {/* bow */}
      <path className="fill" d="M0 -30 C -22 -56 -34 -34 0 -30 C 34 -34 22 -56 0 -30 Z" fill={C.lotus} />
      <Ink d="M0 -30 C -22 -56 -34 -34 0 -30 C 34 -34 22 -56 0 -30" />
      <circle className="fill" cx="0" cy="-30" r="5" fill={C.gold} />
      <InkCircle cx="0" cy="-30" r="5" />
      <g className="fill">
        <PuffShape x={-22} y={20} r={6} rotate={30} />
        <PuffShape x={22} y={-17} r={6} rotate={200} />
      </g>
    </g>
  );
}

const kinds = {
  basket: { disc: C.water, water: true, ring: "fish", centre: <Basket /> },
  sun: {
    disc: C.sand,
    ring: "puffs",
    centre: (
      <g transform={`translate(${CX} ${CY}) scale(1.12)`}>
        <Sun />
      </g>
    ),
  },
  sacks: {
    disc: C.water,
    water: true,
    ring: "fish",
    centre: (
      <>
        <Sack x={CX - 22} y={CY - 2} colour={C.sand} />
        <Sack x={CX + 24} y={CY + 6} colour={C.blush} />
      </>
    ),
  },
  lotus: {
    disc: C.water,
    water: true,
    ring: "fish",
    centre: (
      <g transform={`translate(${CX} ${CY + 14}) scale(0.78)`}>
        <Lotus />
      </g>
    ),
  },
  parcel: { disc: C.rose, ring: "puffs", centre: <Parcel /> },
  peacock: {
    disc: C.sand,
    ring: "puffs",
    centre: (
      <g transform={`translate(${CX - 4} ${CY + 18}) scale(0.7)`}>
        <Peacock />
      </g>
    ),
  },
};

const labels = {
  basket: "two fish swimming around a basket of makhana in a lotus pond",
  sun: "the sun, with makhana circling it",
  sacks: "two fish swimming around two full sacks of makhana",
  lotus: "two fish swimming around a lotus",
  parcel: "a tied parcel, with makhana circling it",
  peacock: "a peacock, with makhana circling it",
};

const labelsHi = {
  basket: "कमल वाले पोखर में मखाने की टोकरी के चारों ओर तैरती दो मछलियाँ",
  sun: "सूरज, जिसके चारों ओर मखाने घूम रहे हैं",
  sacks: "मखाने की दो भरी बोरियों के चारों ओर तैरती दो मछलियाँ",
  lotus: "कमल के चारों ओर तैरती दो मछलियाँ",
  parcel: "बँधा हुआ पार्सल, जिसके चारों ओर मखाने घूम रहे हैं",
  peacock: "मोर, जिसके चारों ओर मखाने घूम रहे हैं",
};

function Bud({ x, y, flip = false }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <g className="mural-sway">
        <Ink d="M0 0 V 34" />
        <path className="fill" d="M0 22 q 18 -12 30 -2 q -14 12 -30 2 Z" fill={C.leaf} />
        <Ink d="M0 22 q 18 -12 30 -2 q -14 12 -30 2" />
        {[
          [-30, C.blush],
          [30, C.blush],
          [0, C.lotus],
        ].map(([angle, colour]) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <path className="fill" d={PETAL} fill={colour} />
            <Ink d={PETAL} />
          </g>
        ))}
      </g>
    </g>
  );
}

function DotFlower({ x, y }) {
  return (
    <g className="fill" transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cx={Math.round(Math.cos((a * Math.PI) / 180) * 60) / 10} cy={Math.round(Math.sin((a * Math.PI) / 180) * 60) / 10} r="2.600" fill={C.clay} />
      ))}
      <circle r="2.400" fill={C.gold} />
    </g>
  );
}

export default function Mural({ kind = "basket", dark = false, className = "" }) {
  const { t } = useLang();
  const k = kinds[kind] || kinds.basket;
  const outer = dark ? { "--ink-c": C.cream } : {};
  const orbit = 92;

  return (
    <svg viewBox="0 0 420 400" className={`mithila ${className}`} data-draw role="img" aria-label={t(
        `Mithila painting of ${labels[kind] || labels.basket}, ringed by sun rays`,
        `मिथिला पेंटिंग: ${labelsHi[kind] || labelsHi.basket}, चारों ओर सूरज की किरणों का घेरा`
      )}>
      {/* ring of sun rays, turning slowly */}
      <g className="mural-spin mural-rev" style={{ "--d": "0.9s", ...outer }}>
        {Array.from({ length: 24 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 15} ${CX} ${CY})`}>
            <path className="fill" d={`M${CX - 8} ${CY - 124} L${CX} ${CY - 146} L${CX + 8} ${CY - 124} Z`} fill={i % 2 ? C.clay : C.gold} />
            <Ink d={`M${CX - 8} ${CY - 124} L${CX} ${CY - 146} L${CX + 8} ${CY - 124}`} />
          </g>
        ))}
      </g>

      {/* the medallion */}
      <g style={{ "--d": "0s" }}>
        <circle className="fill" cx={CX} cy={CY} r="120" fill={k.disc} />
        <InkCircle cx={CX} cy={CY} r="120" />
        <InkCircle cx={CX} cy={CY} r="112" style={{ strokeWidth: 1.2 }} />
      </g>
      {k.water && (
        <g className="mural-drift" style={{ "--d": "0.3s", "--ink-c": C.indigo }}>
          <Ink d={wave(126, 250, 3)} />
          <Ink d={wave(140, 266, 2)} style={thin} />
          <Ink d={wave(140, 146, 2)} style={thin} />
        </g>
      )}

      {/* going round the middle: a pair of fish (the Mithila sign of good fortune) or a circle of makhana */}
      <g className="mural-spin" style={{ "--d": "0.6s" }}>
        {k.ring === "fish" ? (
          <>
            <g transform={`translate(${CX} ${CY - 86}) scale(0.56)`}>
              <FishShape />
            </g>
            <g transform={`translate(${CX} ${CY + 86}) scale(-0.56 -0.56)`}>
              <FishShape body={C.clay} />
            </g>
          </>
        ) : (
          <g className="fill">
            {Array.from({ length: 8 }, (_, i) => {
              const a = (i / 8) * Math.PI * 2;
              return <PuffShape key={i} x={Math.round((CX + Math.cos(a) * orbit) * 10) / 10} y={Math.round((CY + Math.sin(a) * orbit) * 10) / 10} r={i % 2 ? 7 : 9} rotate={i * 47} />;
            })}
          </g>
        )}
      </g>

      <g style={{ "--d": "1.1s" }}>{k.centre}</g>

      {/* corners */}
      <g style={{ "--d": "1.3s", ...outer }}>
        <Bud x={44} y={352} />
        <Bud x={376} y={352} flip />
      </g>
      <g style={{ "--d": "1.6s" }}>
        <DotFlower x={36} y={44} />
        <DotFlower x={384} y={44} />
        <DotFlower x={70} y={84} />
        <DotFlower x={350} y={84} />
      </g>
      <g className="fill" style={{ "--d": "1.6s" }}>
        <g className="mural-hop" style={{ animationDuration: "4.4s" }}>
          <PuffShape x={62} y={36} r={8} rotate={40} />
        </g>
        <g className="mural-hop" style={{ animationDuration: "4.4s", animationDelay: "-2s" }}>
          <PuffShape x={358} y={36} r={8} rotate={220} />
        </g>
      </g>
    </svg>
  );
}
