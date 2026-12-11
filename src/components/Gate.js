"use client";

import { useLayoutEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useLang } from "./LangProvider";

// The gate between pages. Every page is a room of the house: when you go to
// another page a gate with the room's name stands shut for a moment, then swings
// open. It is skipped on the first load (the front door plays instead) and for
// people who ask for reduced motion, and it removes itself on a timer.
const rooms = [
  ["/shop", "The Store Room", "भंडार घर"],
  ["/product", "The Store Room", "भंडार घर"],
  ["/process", "The Workshop", "कारख़ाना"],
  ["/wholesale", "The Godown", "गोदाम"],
  ["/about", "Our Story", "हमारी कहानी"],
  ["/track", "The Post Room", "डाक घर"],
  ["/order", "The Post Room", "डाक घर"],
  ["/cart", "Your Basket", "आपकी टोकरी"],
  ["/checkout", "The Counter", "काउंटर"],
  ["/contact", "The Front Desk", "स्वागत कक्ष"],
  ["/policies", "House Rules", "घर के नियम"],
  ["/admin", "The Back Office", "दफ़्तर"],
];

const HOLD_MS = 320;
const SWING_MS = 800;

export default function Gate() {
  const pathname = usePathname();
  const { t } = useLang();
  const [phase, setPhase] = useState("off"); // off -> shut -> open -> off

  useLayoutEffect(() => {
    if (!window.__houseEntered) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPhase("shut");
    // Start each room at the top (the sticky header otherwise leaves the page
    // a little way down). Links to a spot on a page (#quote) are left alone.
    const top = setTimeout(() => {
      if (!window.location.hash) window.scrollTo({ top: 0, behavior: "instant" });
    }, 60);
    const a = setTimeout(() => setPhase("open"), HOLD_MS);
    const b = setTimeout(() => setPhase("off"), HOLD_MS + SWING_MS);
    return () => {
      clearTimeout(top);
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  if (phase === "off") return null;
  const match = rooms.find(([p]) => pathname.startsWith(p));
  const room = pathname === "/" ? t("The Courtyard", "आँगन") : match ? t(match[1], match[2]) : "Pokharwala";

  return (
    <div className={`gate ${phase === "open" ? "is-open" : ""}`} aria-hidden="true">
      <div className="door door-l" />
      <div className="door door-r" />
      <div className="gate-name">
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.28em] text-gold">{t("Entering", "प्रवेश")}</p>
        <p className="mt-2 font-display text-3xl font-semibold sm:text-5xl">{room}</p>
      </div>
    </div>
  );
}
