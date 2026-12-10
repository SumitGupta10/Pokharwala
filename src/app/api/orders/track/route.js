import { NextResponse } from "next/server";
import { connectDb } from "@/lib/db";
import { clean, normalizePhone } from "@/lib/validate";
import { publicOrder } from "@/lib/orders";
import Order from "@/models/Order";

export const runtime = "nodejs";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request" }, { status: 400 });
  }

  const orderNumber = clean(body?.orderNumber, 20).toUpperCase().replace(/[^A-Z0-9]/g, "");
  const phone = normalizePhone(body?.phone);
  if (!orderNumber || !phone) {
    return NextResponse.json(
      { ok: false, message: "Enter your order number and the mobile number used for the order." },
      { status: 422 }
    );
  }

  try {
    await connectDb();
    const order = await Order.findOne({ orderNumber, "customer.phone": phone }).lean();
    if (!order) {
      return NextResponse.json(
        { ok: false, message: "No order matches that order number and mobile number." },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true, order: publicOrder(order) });
  } catch {
    return NextResponse.json({ ok: false, message: "Tracking is unavailable right now. Please try again." }, { status: 503 });
  }
}
