"use client";

import { useEffect, useState } from "react";
import { Puff } from "./PackArt";
import { useLang } from "./LangProvider";

// The front door of the house, shown every time the site is opened or reloaded.
// Two door leaves cover the page with the name on them while the 3D makhana
// (components/Makhana3D.js) float in front. Then the doors swing inward and you
// are inside. It always opens on a timer, so the page can never stay covered.
// Without 3D it shows three hopping makhana instead; without JavaScript, or for
// people who ask for reduced motion, it is skipped.
const HOLD_MS = 1500; // doors stay shut this long once the makhana are on screen
const SWING_MS = 1300;

export default function Loader() {
  const { t } = useLang();
  const [state, setState] = useState("show"); // show -> open (doors swinging) -> gone
  const [live3d, setLive3d] = useState(false);

  useEffect(() => {
    const timers = [];
    let started = false;
    const open = (hold) => {
      if (started) return;
      started = true;
      timers.push(
        setTimeout(() => {
          window.__houseEntered = true; // from now on, page changes use the gate
          setState("open");
        }, hold),
        setTimeout(() => setState("gone"), hold + SWING_MS)
      );
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.__houseEntered = true;
      setState("gone");
      return;
    }

    // If the 3D makhana are slow to arrive, do not keep people at the door.
    const safety = setTimeout(() => open(0), 3500);
    const onReady = () => {
      clearTimeout(safety);
      setLive3d(true);
      open(HOLD_MS);
    };
    window.addEventListener("makhana3d-ready", onReady);

    return () => {
      window.removeEventListener("makhana3d-ready", onReady);
      clearTimeout(safety);
      timers.forEach(clearTimeout);
    };
  }, []);

  if (state === "gone") return null;

  return (
    <>
      <noscript>
        <style>{".loader{display:none}"}</style>
      </noscript>
      <div className={`loader ${state === "open" ? "is-open" : ""}`} role="status" aria-label={t("Loading", "लोड हो रहा है")}>
        <div className="door door-l" aria-hidden="true" />
        <div className="door door-r" aria-hidden="true" />
        <div className="loader-brand relative text-center">
          {!live3d && (
            <div className="loader-puffs" aria-hidden="true">
              <Puff size={34} />
              <Puff size={46} />
              <Puff size={34} />
            </div>
          )}
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-gold">{t("Welcome to the house of", "आपका स्वागत है")}</p>
          <p className="mt-3 font-display text-4xl font-semibold text-cream sm:text-6xl">
            Pokhar<span className="text-gold">wala</span>
          </p>
          <p className="mt-3 text-xs font-bold uppercase tracking-[0.28em] text-cream/70">{t("Phool makhana from Bihar", "बिहार का फूल मखाना")}</p>
          <div className="loader-bar" aria-hidden="true" />
        </div>
      </div>
    </>
  );
}
