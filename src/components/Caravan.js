"use client";

import { Sack } from "./Mural";
import { useLang } from "./LangProvider";
import { PuffShape } from "./PackArt";

// The painting in the wholesale header, in the Mithila (Madhubani) style: an
// elephant carrying sacks of makhana, framed like a picture hung on the wall.
// The elephant bobs as it walks, its trunk, ear and tail swing, and the ground
// slides under its feet (see ".caravan-" in globals.css). Like the other
// paintings it is inked first and coloured after (data-draw).

const C = {
  sand: "#FBE7B2",
  body: "#86A9D6",
  bodyDark: "#6C90C2",
  blush: "#F3A6BC",
  lotus: "#D4577B",
  gold: "#E3A72F",
  clay: "#C2502A",
  leaf: "#2F7D5B",
  indigo: "#2C4A8C",
  paper: "#FFFDF8",
  ink: "#1B2420",
};

const Ink = (props) => <path className="ink" pathLength="1" {...props} />;
const thin = { strokeWidth: 1.4 };

const BODY = "M168 150 C 168 104 214 84 272 86 C 330 88 364 120 364 172 L 364 262 L 330 262 L 330 222 C 300 234 254 234 226 222 L 226 262 L 192 262 L 192 204 C 178 196 168 176 168 150 Z";
const HEAD = "M196 124 C 182 90 124 92 114 132 C 110 152 118 170 132 178 C 158 192 190 178 196 150 Z";
const TRUNK = "M116 146 C 100 174 114 196 110 218 C 108 234 94 240 88 231 C 84 223 75 227 77 238 C 83 259 119 253 129 224 C 135 202 127 188 136 172 Z";
const EAR = "M166 112 C 198 102 214 132 206 164 C 200 184 178 188 166 172 C 158 152 158 130 166 112 Z";
const CLOTH = "M222 90 L 318 90 L 328 176 L 212 176 Z";
const wave = (x, y, n) => `M${x} ${y} ` + Array.from({ length: n }, () => "q 14 -9 28 0 t 28 0").join(" ");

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

export default function Caravan({ className = "" }) {
  const { t } = useLang();
  return (
    <svg viewBox="0 0 460 360" className={`mithila ${className}`} data-draw role="img" aria-label={t("Mithila painting of an elephant carrying sacks of makhana", "मिथिला पेंटिंग: मखाने की बोरियाँ ढोता हाथी")}>
      {/* the picture frame */}
      <rect x="3" y="3" width="454" height="354" rx="26" fill={C.sand} />
      <g style={{ "--d": "0s" }}>
        <rect className="ink" pathLength="1" x="10" y="10" width="440" height="340" rx="20" />
        <rect className="ink" pathLength="1" x="20" y="20" width="420" height="320" rx="13" style={{ strokeWidth: 1.2 }} />
      </g>

      {/* ground: a band of triangles, with the road sliding by underneath */}
      <g style={{ "--d": "0.2s" }}>
        {Array.from({ length: 19 }, (_, i) => (
          <g key={i} transform={`translate(${40 + i * 20} 0)`}>
            <path className="fill" d="M0 280 L10 264 L20 280 Z" fill={i % 2 ? C.clay : C.gold} />
            <Ink d="M0 280 L10 264 L20 280" style={thin} />
          </g>
        ))}
        <Ink d="M36 280 H 424" />
      </g>
      <g className="mural-drift" style={{ "--d": "0.4s", "--ink-c": C.indigo }}>
        <Ink d={wave(62, 306, 6)} style={thin} />
        <Ink d={wave(90, 322, 5)} style={thin} />
      </g>

      {/* the elephant */}
      <g className="caravan-walk">
        <g style={{ "--d": "0.5s" }}>
          <g className="caravan-tail">
            <Ink d="M362 150 q 22 12 16 44" />
            <path className="fill" d="M378 194 l -8 14 l 14 -4 Z" fill={C.ink} />
          </g>
          <path className="fill" d={BODY} fill={C.body} />
          <Ink d={BODY} />
          {/* toenails and anklets */}
          <Ink d="M192 250 H 226 M330 250 H 364" style={thin} />
          <Ink d="M198 262 v -6 M209 262 v -6 M220 262 v -6 M336 262 v -6 M347 262 v -6 M358 262 v -6" style={thin} />
          {/* pattern on the body */}
          <Ink d="M234 200 q 10 -12 20 0 q 10 -12 20 0 q 10 -12 20 0 q 10 -12 20 0" style={thin} />
          <g className="fill">
            {[244, 264, 284, 304].map((x) => (
              <circle key={x} cx={x} cy="212" r="2.600" fill={C.paper} />
            ))}
          </g>
        </g>

        {/* the cloth on its back, and the load */}
        <g style={{ "--d": "0.8s" }}>
          <path className="fill" d={CLOTH} fill={C.clay} />
          <path className="fill" d="M212 164 H 327 L 328 176 H 212 Z" fill={C.gold} />
          <Ink d={CLOTH} />
          <Ink d="M214 164 H 326" style={thin} />
          <Ink d="M232 104 q 8 -8 16 0 q 8 -8 16 0 q 8 -8 16 0 q 8 -8 16 0 q 8 -8 16 0" style={{ ...thin, "--ink-c": C.sand }} />
          <g className="fill">
            {[238, 258, 278, 298].map((x) => (
              <circle key={x} cx={x + 2} cy="136" r="5" fill={C.gold} />
            ))}
            {[222, 244, 266, 288, 310].map((x) => (
              <circle key={x} cx={x + 4} cy="182" r="3.200" fill={C.lotus} />
            ))}
          </g>
        </g>
        <g style={{ "--d": "1.1s" }}>
          <g transform="translate(246 62) scale(0.72)">
            <Sack x={0} y={0} colour={C.paper} />
          </g>
          <g transform="translate(294 62) scale(0.72)">
            <Sack x={0} y={0} colour={C.blush} />
          </g>
          <Ink d="M222 90 H 318" />
        </g>

        {/* head, ear, trunk */}
        <g style={{ "--d": "0.6s" }}>
          <g className="caravan-trunk">
            <path className="fill" d={TRUNK} fill={C.body} />
            <Ink d={TRUNK} />
            <Ink d="M112 182 q 9 4 17 0 M111 200 q 9 4 18 0 M108 218 q 10 5 20 1" style={thin} />
          </g>
          <path className="fill" d={HEAD} fill={C.body} />
          <Ink d={HEAD} />
          <path className="fill" d="M134 172 q -16 14 -32 8 q 14 -2 22 -14 Z" fill={C.paper} />
          <Ink d="M134 172 q -16 14 -32 8 q 14 -2 22 -14" style={thin} />
          {/* forehead ornament and eye */}
          <path className="fill" d="M140 100 L 152 116 L 140 132 L 128 116 Z" fill={C.gold} />
          <Ink d="M140 100 L 152 116 L 140 132 L 128 116 Z" style={thin} />
          <circle className="fill" cx="140" cy="116" r="3.400" fill={C.lotus} />
          <circle className="fill" cx="138" cy="146" r="5.500" fill={C.paper} />
          <circle className="ink" pathLength="1" cx="138" cy="146" r="5.500" style={thin} />
          <circle className="fill" cx="137" cy="146" r="2.400" fill={C.ink} />
          <g className="caravan-ear">
            <path className="fill" d={EAR} fill={C.blush} />
            <Ink d={EAR} />
            <Ink d="M172 122 C 192 124 198 144 194 162 M176 134 C 188 138 190 150 187 160" style={thin} />
          </g>
        </g>
      </g>

      {/* makhana and little flowers fill the sky */}
      <g className="fill" style={{ "--d": "1.4s" }}>
        <g className="mural-hop" style={{ animationDuration: "3.8s" }}>
          <PuffShape x={62} y={66} r={10} rotate={30} />
          <PuffShape x={94} y={48} r={7} rotate={170} />
        </g>
        <g className="mural-hop" style={{ animationDuration: "3.8s", animationDelay: "-1.7s" }}>
          <PuffShape x={398} y={70} r={10} rotate={220} />
          <PuffShape x={370} y={48} r={7} rotate={60} />
        </g>
        <g className="mural-hop" style={{ animationDuration: "4.6s", animationDelay: "-0.9s" }}>
          <PuffShape x={60} y={236} r={8} rotate={100} />
          <PuffShape x={404} y={226} r={8} rotate={290} />
        </g>
      </g>
      <g style={{ "--d": "1.4s" }}>
        <DotFlower x={130} y={48} />
        <DotFlower x={332} y={46} />
        <DotFlower x={50} y={126} />
        <DotFlower x={410} y={130} />
        <DotFlower x={184} y={54} />
      </g>
    </svg>
  );
}
