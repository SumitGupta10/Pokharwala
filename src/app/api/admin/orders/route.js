import { NextResponse } from "next/server";
import { connectDb } from "@/lib/db";
import { isAdmin } from "@/lib/adminAuth";
import Order from "@/models/Order";
import Enquiry from "@/models/Enquiry";

export const runtime = "nodejs";

const STATUSES = ["confirmed", "packed", "shipped", "delivered", "cancelled"];

export async function GET(request) {
  if (!(await isAdmin())) return NextResponse.json({ ok: false, message: "Not signed in" }, { status: 401 });

  const status = new URL(request.url).searchParams.get("status") || "open";
  const filter =
    status === "all"
      ? {}
      : status === "open"
        ? { status: { $in: ["confirmed", "packed", "shipped"] } }
        : status === "cash_due"
          ? { status: "delivered", "payment.status": { $ne: "received" } }
          : STATUSES.includes(status)
            ? { status }
            : {};

  try {
    await connectDb();
    const [orders, counts, cash, enquiries] = await Promise.all([
      Order.find(filter).sort({ createdAt: -1 }).limit(200).select("-accessToken").lean(),
      Order.aggregate([{ $group: { _id: "$status", n: { $sum: 1 } } }]),
      // Cash position: what couriers still owe us for delivered parcels, and what has come in.
      Order.aggregate([
        { $match: { status: { $ne: "cancelled" } } },
        {
          $group: {
            _id: null,
            received: { $sum: { $cond: [{ $eq: ["$payment.status", "received"] }, "$total", 0] } },
            dueDelivered: {
              $sum: {
                $cond: [{ $and: [{ $eq: ["$status", "delivered"] }, { $ne: ["$payment.status", "received"] }] }, "$total", 0],
              },
            },
            dueDeliveredCount: {
              $sum: {
                $cond: [{ $and: [{ $eq: ["$status", "delivered"] }, { $ne: ["$payment.status", "received"] }] }, 1, 0],
              },
            },
            onTheWay: { $sum: { $cond: [{ $eq: ["$status", "shipped"] }, "$total", 0] } },
          },
        },
      ]),
      Enquiry.find({}).sort({ createdAt: -1 }).limit(50).lean(),
    ]);
    return NextResponse.json({
      ok: true,
      orders: JSON.parse(JSON.stringify(orders)),
      counts: Object.fromEntries(counts.map((c) => [c._id, { n: c.n }])),
      cash: cash[0] || { received: 0, dueDelivered: 0, dueDeliveredCount: 0, onTheWay: 0 },
      enquiries: JSON.parse(JSON.stringify(enquiries)),
    });
  } catch (err) {
    return NextResponse.json({ ok: false, message: "Database unavailable: " + err.message }, { status: 503 });
  }
}
