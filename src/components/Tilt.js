"use client";

import { useRef } from "react";

// Lifts its content a little while the mouse is over it, with a soft highlight
// that follows the pointer. It does not tilt: tilted text goes blurry.
// Touch screens are left alone.
export default function Tilt({ as: Tag = "div", className = "", max = 6, children, ...rest }) {
  const ref = useRef(null);

  function move(e) {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    const s = ref.current.style;
    s.transform = "translateY(-4px)";
    s.setProperty("--gx", `${(px + 0.5) * 100}%`);
    s.setProperty("--gy", `${(py + 0.5) * 100}%`);
  }

  function leave() {
    if (!ref.current) return;
    ref.current.style.transform = "";
  }

  return (
    <Tag ref={ref} className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave} {...rest}>
      {children}
    </Tag>
  );
}
