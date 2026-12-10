// Small animation helpers. Everything here is decoration: each one does nothing
// when the visitor has asked their device for reduced motion.

export function reducedMotion() {
  return typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function spawnPuff(size) {
  const el = document.createElement("span");
  el.className = "fx-puff";
  el.style.width = el.style.height = `${size}px`;
  document.body.appendChild(el);
  // Safety net in case an animation never reports that it finished.
  setTimeout(() => el.remove(), 2600);
  return el;
}

// A burst of makhana puffs from a point on screen (viewport coordinates).
export function popBurst(x, y, { count = 10, power = 130, upward = true } = {}) {
  if (reducedMotion()) return;
  for (let i = 0; i < count; i++) {
    const size = 14 + Math.random() * 16;
    const el = spawnPuff(size);
    const angle = upward ? -Math.PI / 2 + (Math.random() - 0.5) * 2 : Math.random() * Math.PI * 2;
    const dist = power * (0.5 + Math.random() * 0.8);
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;
    const spin = (Math.random() - 0.5) * 540;
    const base = `translate(${x - size / 2}px, ${y - size / 2}px)`;
    const anim = el.animate(
      [
        { transform: `${base} scale(0.3) rotate(0deg)`, opacity: 1 },
        { transform: `${base} translate(${dx}px, ${dy}px) scale(1) rotate(${spin * 0.6}deg)`, opacity: 1, offset: 0.45 },
        { transform: `${base} translate(${dx * 1.25}px, ${dy + 170 + Math.random() * 110}px) scale(0.85) rotate(${spin}deg)`, opacity: 0 },
      ],
      { duration: 950 + Math.random() * 450, easing: "cubic-bezier(0.15, 0.7, 0.35, 1)", fill: "forwards" }
    );
    anim.onfinish = () => el.remove();
  }
}

// One puff that arcs from the pressed button into the cart button.
export function flyToCart(fromEl) {
  if (reducedMotion() || !fromEl) return;
  const target = document.getElementById("cart-button");
  if (!target) return;
  const a = fromEl.getBoundingClientRect();
  const b = target.getBoundingClientRect();
  const size = 30;
  const el = spawnPuff(size);
  const x0 = a.left + a.width / 2 - size / 2;
  const y0 = a.top + a.height / 2 - size / 2;
  const x1 = b.left + b.width / 2 - size / 2;
  const y1 = b.top + b.height / 2 - size / 2;
  const anim = el.animate(
    [
      { transform: `translate(${x0}px, ${y0}px) scale(0.6)`, opacity: 1 },
      { transform: `translate(${(x0 + x1) / 2}px, ${Math.min(y0, y1) - 110}px) scale(1.35) rotate(180deg)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${x1}px, ${y1}px) scale(0.4) rotate(360deg)`, opacity: 0.7 },
    ],
    { duration: 780, easing: "cubic-bezier(0.3, 0.5, 0.3, 1)", fill: "forwards" }
  );
  anim.onfinish = () => {
    el.remove();
    target.classList.remove("bump");
    void target.offsetWidth; // restart the bump animation
    target.classList.add("bump");
  };
}
