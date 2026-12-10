import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDb } from "@/lib/db";
import { isAdmin } from "@/lib/adminAuth";
import { clean } from "@/lib/validate";
import Order from "@/models/Order";

export const runtime = "nodejs";

const STATUSES = ["confirmed", "packed", "shipped", "delivered", "cancelled"];

export async function PATCH(request, { params }) {
  if (!(await isAdmin())) return NextResponse.json({ ok: false, message: "Not signed in" }, { status: 401 });

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) return NextResponse.json({ ok: false, message: "Bad order id" }, { status: 400 });

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request" }, { status: 400 });
  }

  try {
    await connectDb();
    const order = await Order.findById(id);
    if (!order) return NextResponse.json({ ok: false, message: "Order not found" }, { status: 404 });

    if (body.status !== undefined) {
      if (!STATUSES.includes(body.status)) {
        return NextResponse.json({ ok: false, message: "Unknown status" }, { status: 400 });
      }
      if (body.status !== order.status) {
        order.status = body.status;
        order.history.push({ status: body.status, at: new Date() });
      }
    }

    // Cash from the courier (COD remittance) or from the buyer has reached us.
    if (typeof body.cashReceived === "boolean") {
      order.payment = {
        method: "cod",
        status: body.cashReceived ? "received" : "pending",
        receivedAt: body.cashReceived ? new Date() : undefined,
      };
    }

    if (body.tracking) {
      const url = clean(body.tracking.url, 300);
      order.tracking = {
        courier: clean(body.tracking.courier, 60),
        awb: clean(body.tracking.awb, 60),
        url: /^https?:\/\//i.test(url) ? url : "",
      };
    }

    await order.save();
    const out = order.toObject();
    delete out.accessToken;
    return NextResponse.json({ ok: true, order: JSON.parse(JSON.stringify(out)) });
  } catch (err) {
    return NextResponse.json({ ok: false, message: "Could not update: " + err.message }, { status: 503 });
  }
}
