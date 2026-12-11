import crypto from "node:crypto";

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I, easy to read on the phone

export function newOrderNumber() {
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const bytes = crypto.randomBytes(5);
  let tail = "";
  for (const b of bytes) tail += ALPHABET[b % ALPHABET.length];
  return `MM${ymd}${tail}`;
}

export function newAccessToken() {
  return crypto.randomBytes(18).toString("base64url");
}

// The parts of an order that are safe to show the buyer.
export function publicOrder(order) {
  return {
    orderNumber: order.orderNumber,
    status: order.status,
    paymentStatus: order.payment?.status || "pending",
    items: order.items.map((i) => ({ slug: i.slug, name: i.name, variantLabel: i.variantLabel, qty: i.qty, price: i.price })),
    subtotal: order.subtotal,
    shippingFee: order.shippingFee,
    total: order.total,
    customerName: order.customer?.name,
    city: order.address?.city,
    state: order.address?.state,
    pincode: order.address?.pincode,
    tracking: order.tracking?.awb
      ? { courier: order.tracking.courier, awb: order.tracking.awb, url: order.tracking.url }
      : null,
    history: (order.history || []).map((h) => ({ status: h.status, at: h.at })),
    createdAt: order.createdAt,
  };
}
