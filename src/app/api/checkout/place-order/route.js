import { NextResponse } from "next/server";
import { connectDb } from "@/lib/db";
import { getProducts } from "@/lib/products";
import { computeTotals, MAX_QTY_PER_LINE } from "@/lib/pricing";
import { validateCheckout } from "@/lib/validate";
import { newAccessToken, newOrderNumber } from "@/lib/orders";
import { cod } from "@/lib/site";
import Order from "@/models/Order";

export const runtime = "nodejs";

const fail = (status, message, extra = {}) => NextResponse.json({ ok: false, message, ...extra }, { status });

// Places a cash-on-delivery order. Nothing is charged online: the courier
// collects the total in cash when the parcel is delivered.
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return fail(400, "Invalid request");
  }

  const checked = validateCheckout(body);
  if (checked.errors) return fail(422, "Please check your details", { errors: checked.errors });

  const requested = Array.isArray(body.items) ? body.items.slice(0, 40) : [];
  if (requested.length === 0) return fail(400, "Your cart is empty");

  // Prices always come from the database, never from the browser.
  let products;
  try {
    products = await getProducts({ strict: true });
  } catch {
    return fail(503, "We could not reach our order system. Please try again in a minute.");
  }

  const items = [];
  for (const row of requested) {
    const qty = Math.floor(Number(row?.qty));
    const product = products.find((p) => p.slug === row?.slug);
    const variant = product?.variants.find((v) => v.sku === row?.sku);
    if (!product || !variant) return fail(409, "An item in your cart is no longer available. Please review your cart.");
    if (!product.inStock) return fail(409, `${product.name} is out of stock right now. Please remove it to continue.`);
    if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QTY_PER_LINE) {
      return fail(400, `Quantity for ${product.name} must be between 1 and ${MAX_QTY_PER_LINE}.`);
    }
    const existing = items.find((i) => i.slug === product.slug && i.sku === variant.sku);
    if (existing) {
      existing.qty = Math.min(MAX_QTY_PER_LINE, existing.qty + qty);
    } else {
      items.push({
        slug: product.slug,
        sku: variant.sku,
        name: product.name,
        variantLabel: variant.label,
        category: product.category,
        grams: variant.grams,
        price: variant.price,
        qty,
      });
    }
  }

  const totals = computeTotals(items);
  if (totals.total > cod.maxOrder) {
    return fail(
      409,
      `Cash on delivery is available up to ₹${cod.maxOrder.toLocaleString("en-IN")} per order. For larger orders please send us a wholesale enquiry.`
    );
  }

  try {
    await connectDb();

    const since = new Date(Date.now() - 24 * 3600 * 1000);
    const recent = await Order.countDocuments({
      "customer.phone": checked.data.customer.phone,
      status: { $ne: "cancelled" },
      createdAt: { $gte: since },
    });
    if (recent >= cod.maxOrdersPerPhonePerDay) {
      return fail(429, "You have already placed several orders today. Please call or WhatsApp us to add more.");
    }

    const order = await Order.create({
      orderNumber: newOrderNumber(),
      accessToken: newAccessToken(),
      items,
      subtotal: totals.subtotal,
      shippingFee: totals.shippingFee,
      total: totals.total,
      customer: checked.data.customer,
      address: checked.data.address,
      note: checked.data.note,
      payment: { method: "cod", status: "pending" },
      status: "confirmed",
      history: [{ status: "confirmed", at: new Date() }],
    });

    return NextResponse.json({
      ok: true,
      orderNumber: order.orderNumber,
      accessToken: order.accessToken,
      total: order.total,
    });
  } catch (err) {
    console.error("[checkout] saving order failed:", err?.message || err);
    return fail(503, "We could not save your order. Please try again.");
  }
}
