"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

// The 3D makhana that live on every page. One canvas covers the window and never
// blocks clicks. It starts above the opening screen, then drops behind the header
// once the makhana have glided to the edges. Nothing is drawn for people who ask
// for reduced motion, or on devices that cannot do 3D.
export default function Makhana3D() {
  const canvas = useRef(null);
  const scene = useRef(null);
  const [front, setFront] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let timer;

    import("@/lib/makhana3d")
      .then(({ startMakhanaScene, OPENING_MS }) => {
        if (cancelled || !canvas.current) return;
        scene.current = startMakhanaScene(canvas.current);
        // Tells the opening screen that the makhana are on screen.
        window.dispatchEvent(new CustomEvent("makhana3d-ready", { detail: OPENING_MS }));
        timer = setTimeout(() => setFront(false), OPENING_MS + 900);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      clearTimeout(timer);
      scene.current?.stop();
      scene.current = null;
    };
  }, []);

  // A little hop and spin whenever you move to another page.
  useEffect(() => {
    scene.current?.kick();
  }, [pathname]);

  return <canvas ref={canvas} className="makhana-3d" style={{ zIndex: front ? 101 : 30 }} aria-hidden="true" />;
}
