import { shipping } from "./site";

// Shared by the cart (for display) and the server (as the source of truth).
// `lines` is [{ price, qty, category }].
export function computeTotals(lines) {
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  // Bulk packs already include shipping in their price.
  const chargeable = lines.filter((l) => l.category !== "bulk").reduce((sum, l) => sum + l.price * l.qty, 0);
  const hasNonBulk = lines.some((l) => l.category !== "bulk");
  const shippingFee = !hasNonBulk || chargeable >= shipping.freeAbove ? 0 : shipping.fee;
  return {
    subtotal,
    shippingFee,
    total: subtotal + shippingFee,
    toFreeShipping: hasNonBulk ? Math.max(0, shipping.freeAbove - chargeable) : 0,
  };
}

export const MAX_QTY_PER_LINE = 20;
