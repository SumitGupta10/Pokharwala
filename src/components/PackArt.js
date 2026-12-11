import { tones } from "@/lib/catalog";

// A single popped makhana, drawn in SVG. Used in packs, the hero and as decoration.
export function PuffShape({ x = 0, y = 0, r = 10, rotate = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path
        d={`M0 ${-r} C ${r * 0.62} ${-r * 1.05}, ${r * 1.08} ${-r * 0.45}, ${r} ${r * 0.08} C ${r * 0.95} ${r * 0.7}, ${r * 0.4} ${r * 1.04}, ${-r * 0.1} ${r} C ${-r * 0.75} ${r * 0.98}, ${-r * 1.06} ${r * 0.4}, ${-r} ${-r * 0.12} C ${-r * 0.94} ${-r * 0.62}, ${-r * 0.5} ${-r * 0.96}, 0 ${-r} Z`}
        fill="#FFFCF2"
        stroke="#E4D8BC"
        strokeWidth={Math.max(0.6, r * 0.07)}
      />
      <ellipse cx={-r * 0.28} cy={-r * 0.32} rx={r * 0.34} ry={r * 0.22} fill="#FFFFFF" opacity="0.9" />
      <circle cx={r * 0.36} cy={r * 0.3} r={r * 0.11} fill="#9A5B2B" />
      <circle cx={-r * 0.2} cy={r * 0.5} r={r * 0.07} fill="#B7773F" />
      <circle cx={r * 0.5} cy={-r * 0.3} r={r * 0.06} fill="#B7773F" />
    </g>
  );
}

export function Puff({ size = 40, className = "", style }) {
  return (
    <svg width={size} height={size} viewBox="-12 -12 24 24" className={className} style={style} aria-hidden="true">
      <PuffShape r={10} />
    </svg>
  );
}

function wrapWords(text, maxChars) {
  const lines = [];
  let line = "";
  for (const word of text.split(" ")) {
    if (line && (line + " " + word).length > maxChars) {
      lines.push(line);
      line = word;
    } else {
      line = line ? line + " " + word : word;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

const windowPuffs = [
  [-26, 14, 13, 10],
  [0, 20, 14, 80],
  [26, 13, 13, 200],
  [-14, -6, 13, 140],
  [13, -8, 14, 30],
  [-32, -10, 10, 260],
  [32, -12, 10, 300],
  [0, -26, 11, 190],
];

// The product pack illustration. Colours come from the product's `tone`.
export default function PackArt({ product, className = "" }) {
  const tone = tones[product.tone] || tones.pond;
  // The printed pack is always in English, whatever language the page is in.
  const title = (product.nameEn || product.name).replace(/ Makhana$/i, "").replace(/^Roasted /i, "");
  const lines = wrapWords(title, 13);
  const id = `clip-${product.slug}`;

  return (
    <svg
      viewBox="0 0 240 310"
      className={`pack-art ${className}`}
      role="img"
      aria-label={`${product.name} pack`}
      style={{ filter: "drop-shadow(0 18px 18px rgba(15,59,46,0.22))" }}
    >
      <defs>
        <clipPath id={id}>
          <circle cx="120" cy="212" r="46" />
        </clipPath>
        <linearGradient id={`shine-${product.slug}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.16" />
          <stop offset="0.18" stopColor="#fff" stopOpacity="0.1" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.86" stopColor="#000" stopOpacity="0.06" />
          <stop offset="1" stopColor="#000" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      {/* pouch body */}
      <path
        d="M34 26 H206 Q212 26 211 33 L204 78 Q200 150 214 276 Q215 290 200 292 Q120 302 40 292 Q25 290 26 276 Q40 150 36 78 L29 33 Q28 26 34 26 Z"
        fill={tone.bg}
      />
      {/* top seal */}
      <path d="M34 26 H206 Q212 26 211 33 L208 52 H32 L29 33 Q28 26 34 26 Z" fill="#000" opacity="0.18" />
      {[44, 56, 68, 80, 92, 104, 116, 128, 140, 152, 164, 176, 188, 200].map((x) => (
        <rect key={x} x={x - 1} y="30" width="2" height="18" rx="1" fill="#fff" opacity="0.22" />
      ))}
      <circle cx="120" cy="39" r="5" fill="#FAF5EA" opacity="0.85" />

      {/* brand */}
      <text
        x="120"
        y="80"
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="700"
        letterSpacing="2.6"
        fill={tone.accent}
        style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
      >
        POKHARWALA
      </text>
      <path d="M84 88 H156" stroke={tone.accent} strokeWidth="1" opacity="0.6" />

      {/* product name */}
      {lines.map((line, i) => (
        <text
          key={i}
          x="120"
          y={112 + i * 22 - (lines.length - 1) * 4}
          textAnchor="middle"
          fontSize={lines.length > 2 ? 18 : 21}
          fontWeight="600"
          fill={tone.fg}
          style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
        >
          {line}
        </text>
      ))}

      {/* window */}
      <circle cx="120" cy="212" r="50" fill={tone.accent} />
      <circle cx="120" cy="212" r="46" fill="#3A2A16" />
      <g clipPath={`url(#${id})`}>
        <g transform="translate(120 216)">
          {windowPuffs.map(([x, y, r, rot], i) => (
            <PuffShape key={i} x={x} y={y} r={r} rotate={rot} />
          ))}
        </g>
      </g>

      {/* grade strip */}
      <text
        x="120"
        y="282"
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="1.6"
        fill={tone.fg}
        opacity="0.85"
        style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
      >
        {(product.grade || "").toUpperCase().slice(0, 30)}
      </text>

      {/* sheen */}
      <path
        d="M34 26 H206 Q212 26 211 33 L204 78 Q200 150 214 276 Q215 290 200 292 Q120 302 40 292 Q25 290 26 276 Q40 150 36 78 L29 33 Q28 26 34 26 Z"
        fill={`url(#shine-${product.slug})`}
      />
    </svg>
  );
}
