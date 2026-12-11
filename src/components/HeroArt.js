"use client";

import { useEffect, useRef, useState } from "react";
import { PuffShape } from "./PackArt";
import { FishShape } from "./MithilaArt";
import { popBurst } from "@/lib/fx";
import { useLang } from "./LangProvider";

const mound = [
  // back row
  [-92, -6, 20, 20],
  [-58, -22, 22, 120],
  [-20, -32, 23, 250],
  [20, -34, 23, 60],
  [58, -24, 22, 310],
  [92, -8, 20, 160],
  // middle
  [-76, 6, 21, 200],
  [-40, -4, 23, 40],
  [0, -10, 24, 140],
  [40, -6, 23, 280],
  [76, 4, 21, 90],
  // top
  [-30, -56, 20, 330],
  [8, -62, 21, 100],
  [42, -52, 19, 210],
  [-6, -84, 18, 30],
  // front
  [-56, 16, 20, 170],
  [-18, 14, 22, 300],
  [20, 16, 22, 70],
  [56, 16, 20, 230],
];

function LilyPad({ x, y, r, rotate = 0, color = "#2F7D5B" }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path d={`M0 0 L ${r} ${-r * 0.22} A ${r} ${r} 0 1 0 ${r} ${r * 0.22} Z`} fill={color} />
      <path d={`M0 0 L ${-r * 0.8} ${-r * 0.3} M0 0 L ${-r * 0.2} ${r * 0.85} M0 0 L ${-r * 0.3} ${-r * 0.85}`} stroke="#0F3B2E" strokeOpacity="0.25" strokeWidth="1.5" />
    </g>
  );
}

function Lotus({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -34 C 12 -20 12 -4 0 8 C -12 -4 -12 -20 0 -34Z" fill="#E77A9B" />
      <path d="M-26 -18 C -10 -18 -2 -8 0 8 C -16 6 -26 -4 -26 -18Z" fill="#F3A6BC" />
      <path d="M26 -18 C 10 -18 2 -8 0 8 C 16 6 26 -4 26 -18Z" fill="#F3A6BC" />
      <path d="M-36 0 C -20 -6 -8 0 0 8 C -14 14 -28 12 -36 0Z" fill="#F9CAD7" />
      <path d="M36 0 C 20 -6 8 0 0 8 C 14 14 28 12 36 0Z" fill="#F9CAD7" />
      <circle cx="0" cy="2" r="4" fill="#E3A72F" />
    </g>
  );
}

// The hero picture. The fish swim around the bowl, the puffs drift with the
// mouse, and tapping the bowl throws makhana into the air.
export default function HeroArt() {
  const { t } = useLang();
  const wrap = useRef(null);
  const [swim, setSwim] = useState(false);
  const [pops, setPops] = useState(0);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    setSwim(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  function onMove(e) {
    if (e.pointerType !== "mouse" || !wrap.current) return;
    const r = wrap.current.getBoundingClientRect();
    wrap.current.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    wrap.current.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  }

  function onLeave() {
    wrap.current?.style.setProperty("--px", "0");
    wrap.current?.style.setProperty("--py", "0");
  }

  function pop(e) {
    const r = wrap.current.getBoundingClientRect();
    // Keyboard presses have no pointer position, so burst from the top of the bowl.
    const x = e.clientX || r.left + r.width / 2;
    const y = e.clientY || r.top + r.height * 0.45;
    popBurst(x, y, { count: 14, power: 150 });
    setPops((n) => n + 1);
    setShake(false);
    requestAnimationFrame(() => setShake(true));
  }

  return (
    <div ref={wrap} className="hero-art relative mx-auto aspect-square w-full max-w-[34rem]" onPointerMove={onMove} onPointerLeave={onLeave}>
      <svg viewBox="0 0 520 520" className="mithila h-full w-full" role="img" aria-label={t("A brass bowl heaped with phool makhana on a lotus pond, with two fish swimming around it", "कमल वाले पोखर पर फूल मखाने से भरा पीतल का कटोरा, जिसके चारों ओर दो मछलियाँ तैर रही हैं")}>
        <defs>
          <radialGradient id="pond" cx="0.35" cy="0.3" r="0.9">
            <stop offset="0" stopColor="#1C5A45" />
            <stop offset="1" stopColor="#0A2A21" />
          </radialGradient>
          <linearGradient id="brass" x1="0" x2="1">
            <stop offset="0" stopColor="#B97A14" />
            <stop offset="0.35" stopColor="#F2C14E" />
            <stop offset="0.7" stopColor="#E3A72F" />
            <stop offset="1" stopColor="#A66B0F" />
          </linearGradient>
          <clipPath id="pond-clip">
            <circle cx="260" cy="260" r="236" />
          </clipPath>
        </defs>

        {/* pond */}
        <circle cx="260" cy="260" r="248" fill="#E3A72F" opacity="0.22" />
        <circle cx="260" cy="260" r="236" fill="url(#pond)" />
        <g clipPath="url(#pond-clip)">
          {[70, 120, 170, 220].map((r, i) => (
            <ellipse key={r} className="ripple" style={{ animationDelay: `${i * -1.5}s` }} cx="260" cy="350" rx={r * 1.5} ry={r * 0.5} fill="none" stroke="#FAF5EA" strokeOpacity="0.09" strokeWidth="2" />
          ))}
          <LilyPad x={96} y={170} r={54} rotate={30} />
          <LilyPad x={432} y={150} r={44} rotate={200} color="#3C9068" />
          <LilyPad x={450} y={392} r={58} rotate={150} />
          <LilyPad x={70} y={400} r={40} rotate={-40} color="#3C9068" />
          <LilyPad x={250} y={70} r={34} rotate={100} color="#256B4D" />
          <Lotus x={110} y={160} s={0.9} />
          <Lotus x={440} y={384} s={1.05} />

          {/* Mithila fish circling the bowl */}
          <g style={{ "--ink-c": "#0A2A21" }}>
            <g transform={swim ? undefined : "translate(96 300) rotate(-70)"}>
              {swim && <animateMotion dur="24s" repeatCount="indefinite" rotate="auto" path="M70 330 C 70 190 450 190 450 330 C 450 470 70 470 70 330 Z" />}
              <g transform="scale(0.62)">
                <FishShape />
              </g>
            </g>
            <g transform={swim ? undefined : "translate(430 250) rotate(110)"}>
              {swim && <animateMotion dur="31s" begin="-14s" repeatCount="indefinite" rotate="auto" path="M450 300 C 450 440 80 450 80 310 C 80 170 450 160 450 300 Z" />}
              <g transform="scale(0.5)">
                <FishShape body="#E08A1E" accent="#F6D36B" />
              </g>
            </g>
          </g>
        </g>

        {/* bowl shadow */}
        <ellipse cx="260" cy="416" rx="150" ry="20" fill="#000" opacity="0.28" />

        {/* makhana mound: each puff gives a little pop now and then */}
        <g transform="translate(260 276)">
          <g className={shake ? "mound-shake" : undefined}>
            {mound.map(([x, y, r, rot], i) => (
              <g key={i} className="puff-pulse" style={{ animationDelay: `${((i * 0.37) % 5.2).toFixed(2)}s` }}>
                <PuffShape x={x} y={y} r={r} rotate={rot} />
              </g>
            ))}
          </g>
        </g>

        {/* brass bowl */}
        <path d="M118 290 Q260 322 402 290 Q392 392 310 408 H210 Q128 392 118 290 Z" fill="url(#brass)" />
        <path d="M118 290 Q260 322 402 290 Q260 340 118 290 Z" fill="#7A4D08" opacity="0.35" />
        <path d="M212 408 H308 L318 424 H202 Z" fill="#A66B0F" />
        <path d="M140 338 Q260 368 380 338" fill="none" stroke="#7A4D08" strokeOpacity="0.5" strokeWidth="2" />
        {[160, 190, 220, 250, 280, 310, 340, 366].map((x, i) => (
          <circle key={x} cx={x} cy={Math.round((353 + Math.sin((i / 7) * Math.PI) * 9) * 10) / 10} r="3.2" fill="#7A4D08" opacity="0.45" />
        ))}

        <g transform="translate(260 300)">
          <PuffShape x={-96} y={-6} r={18} rotate={40} />
          <PuffShape x={98} y={-8} r={18} rotate={220} />
        </g>
      </svg>

      {/* the bowl is a real button, so it also works with a keyboard */}
      <button
        type="button"
        onClick={pop}
        className="absolute left-[20%] top-[34%] h-[50%] w-[60%] cursor-pointer rounded-full"
        aria-label={t("Toss the makhana in the bowl", "कटोरे में मखाना उछालें")}
      />

      {/* floating puffs follow the mouse a little */}

      <div className="parallax pointer-events-none absolute -left-1 top-[14%] hidden rounded-2xl border border-line bg-paper px-4 py-3 shadow-xl sm:block" style={{ "--depth": -14 }}>
        <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-leaf">{t("Hand-sorted", "हाथ से छाँटा")}</p>
        <p className="font-display text-lg font-semibold text-cream">{t("4, 5 & 6 Suta grades", "4, 5 और 6 सूता ग्रेड")}</p>
      </div>
      <div className="parallax pointer-events-none absolute -right-1 bottom-[12%] hidden rounded-2xl bg-pond px-4 py-3 text-cream shadow-xl sm:block" style={{ "--depth": 16 }}>
        <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-gold">{t("Roasted range", "भुना मखाना")}</p>
        <p className="font-display text-lg font-semibold">{t("Never fried", "कभी तला नहीं")}</p>
      </div>

      <p className="pointer-events-none absolute bottom-[3%] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-paper/95 px-3.5 py-1.5 text-xs font-bold text-cream shadow-lg" aria-live="polite">
        {pops === 0
          ? t("Tap the bowl", "कटोरे पर टैप करें")
          : pops < 5
            ? t(`Tossed ${pops} time${pops === 1 ? "" : "s"}. Again!`, `${pops} बार उछाला। फिर से!`)
            : t("Fresh from Mithila, every time", "हर बार मिथिला से ताज़ा")}
      </p>
    </div>
  );
}
