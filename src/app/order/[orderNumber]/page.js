import Link from "next/link";
import crypto from "node:crypto";
import OrderView from "@/components/OrderView";
import { CheckIcon } from "@/components/Icons";
import { connectDb } from "@/lib/db";
import { publicOrder } from "@/lib/orders";
import { shipping } from "@/lib/site";
import { inr } from "@/lib/format";
import Order from "@/models/Order";

export const dynamic = "force-dynamic";
export const metadata = { title: "Your order", robots: { index: false } };

function sameToken(a, b) {
  const x = Buffer.from(String(a || ""));
  const y = Buffer.from(String(b || ""));
  return x.length > 0 && x.length === y.length && crypto.timingSafeEqual(x, y);
}

export default async function OrderPage({ params, searchParams }) {
  const { orderNumber } = await params;
  const { t } = await searchParams;

  let order = null;
  let unavailable = false;
  try {
    await connectDb();
    const doc = await Order.findOne({ orderNumber: String(orderNumber).toUpperCase() }).lean();
    if (doc && sameToken(doc.accessToken, t)) order = JSON.parse(JSON.stringify(publicOrder(doc)));
  } catch {
    unavailable = true;
  }

  if (!order) {
    return (
      <div className="shell py-24 text-center">
        <h1 className="text-4xl font-semibold text-cream">{unavailable ? "Order details are unavailable right now" : "We could not open this order"}</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          {unavailable
            ? "Please try again in a minute. If you placed an order, it is safe."
            : "Use your order number and mobile number on the Track Order page to see your order."}
        </p>
        <Link href="/track" className="btn btn-primary mt-8">Track order</Link>
      </div>
    );
  }

  const fresh = order.status === "confirmed";

  return (
    <div className="shell max-w-4xl pb-10 pt-12">
      {fresh && (
        <div className="mb-8 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-leaf text-white">
            <CheckIcon width={32} height={32} strokeWidth={2.6} />
          </span>
          <h1 className="mt-5 text-4xl font-semibold text-cream sm:text-5xl">Thank you, {order.customerName?.split(" ")[0]}!</h1>
          <p className="mx-auto mt-3 max-w-lg text-lg text-muted">
            Your order is placed. We will pack it and dispatch it in {shipping.dispatchDays}. Pay {inr(order.total)} in cash when it arrives.
          </p>
        </div>
      )}
      {!fresh &&<h1 className="mb-8 text-center text-4xl font-semibold text-cream">Your order</h1>}

      <OrderView order={order} />

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link href="/shop" className="btn btn-ghost">Continue shopping</Link>
        <Link href="/track" className="btn btn-primary">Track this order later</Link>
      </div>
      <p className="mt-5 text-center text-sm text-muted">
        Save your order number <strong className="text-ink">{order.orderNumber}</strong>. You need it with your mobile number to track the order.
      </p>
    </div>
  );
}
