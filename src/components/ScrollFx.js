"use client";

import { useEffect, useRef } from "react";

// Turns on scroll effects for the whole site:
//  - elements marked data-reveal slide in when they scroll into view
//  - artwork marked data-draw is "painted" stroke by stroke
//  - a thin gold bar at the top shows how far down the page you are
// Without JavaScript (or with reduced motion) everything is simply visible.
export default function ScrollFx() {
  const bar = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const seen = new WeakSet();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      },
      // Any overlap counts: a tilted or very tall element must still be revealed.
      { threshold: 0, rootMargin: "0px 0px -6% 0px" }
    );

    const scan = () => {
      const first = !root.classList.contains("fx");
      document.querySelectorAll("[data-reveal], [data-draw]").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        const r = el.getBoundingClientRect();
        // On first load, anything already on screen stays put so the page does not blink.
        if (first && r.top < window.innerHeight && r.bottom > 0 && !el.hasAttribute("data-draw")) el.classList.add("in");
        else io.observe(el);
      });
      root.classList.add("fx");
    };
    scan();

    let queued = false;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        scan();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const max = root.scrollHeight - window.innerHeight;
        if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Soft light that follows the mouse.
    const onMove = (e) => {
      root.style.setProperty("--mx", `${e.clientX}px`);
      root.style.setProperty("--my", `${e.clientY}px`);
      // -1 (left/top) to 1 (right/bottom): headings lean toward the mouse.
      root.style.setProperty("--tx", ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
      root.style.setProperty("--ty", ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
      root.classList.remove("fx");
    };
  }, []);

  return (
    <>
      <div ref={bar} className="scroll-bar" aria-hidden="true" />
    </>
  );
}
