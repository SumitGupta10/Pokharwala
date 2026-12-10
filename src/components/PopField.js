"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Puff } from "./PackArt";
import { ArrowIcon } from "./Icons";
import { popBurst } from "@/lib/fx";

const TOTAL = 24;

// A small game that shows where makhana comes from: every puff starts as a hard,
// black seed. Hover or tap a seed to pop it.
export default function PopField() {
  const [popped, setPopped] = useState(() => Array(TOTAL).fill(false));
  const field = useRef(null);
  const count = popped.filter(Boolean).length;
  const done = count === TOTAL;

  function pop(i) {
    if (popped[i]) return;
    setPopped((p) => {
      if (p[i]) return p;
      const next = [...p];
      next[i] = true;
      if (next.every(Boolean) && field.current) {
        const r = field.current.getBoundingClientRect();
        popBurst(r.left + r.width / 2, r.top + r.height / 2, { count: 26, power: 220, upward: false });
      }
      return next;
    });
  }

  function popAll() {
    popped.forEach((isPopped, i) => {
      if (!isPopped) setTimeout(() => pop(i), 40 * i);
    });
  }

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
      <div>
        <p className="eyebrow">Try it yourself</p>
        <h2 className="mt-2 text-4xl font-semibold text-cream sm:text-5xl">Every puff starts as a hard black seed.</h2>
        <p className="mt-4 max-w-md leading-relaxed text-muted">
          In Mithila the seeds are roasted in iron pans, then struck by hand so the white puff bursts out of its shell. Hover over the seeds, or tap them, to pop your own.
        </p>

        <div className="mt-7 flex items-end gap-4">
          <p className="font-display text-6xl font-semibold leading-none text-cream" aria-live="polite">
            {count}
            <span className="text-2xl text-muted"> / {TOTAL}</span>
          </p>
          <p className="pb-1 text-sm font-semibold text-leaf">{done ? "All popped!" : "popped"}</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {done ? (
            <>
              <Link href="/shop" className="btn btn-primary">
                Now taste the real thing <ArrowIcon width={18} height={18} />
              </Link>
              <button type="button" className="btn btn-ghost" onClick={() => setPopped(Array(TOTAL).fill(false))}>
                Start again
              </button>
            </>
          ) : (
            <button type="button" className="btn btn-ghost" onClick={popAll}>
              Pop them all
            </button>
          )}
        </div>
      </div>

      <div ref={field} className="pop-field pond-texture grid grid-cols-6 gap-2 rounded-[2rem] bg-pond-deep p-4 shadow-[inset_0_0_60px_rgba(0,0,0,0.45)] sm:grid-cols-8 sm:gap-3 sm:p-6">
        {popped.map((isPopped, i) => (
          <button
            key={i}
            type="button"
            className={`seed ${isPopped ? "is-popped" : ""}`}
            onClick={() => pop(i)}
            onPointerEnter={(e) => e.pointerType === "mouse" && pop(i)}
            aria-label={isPopped ? "Popped makhana" : "Makhana seed, press to pop"}
            aria-pressed={isPopped}
          >
            <span className="seed-shell seed-shell-left" aria-hidden="true" />
            <span className="seed-shell seed-shell-right" aria-hidden="true" />
            <Puff size={48} className="seed-puff" />
          </button>
        ))}
      </div>
    </div>
  );
}
