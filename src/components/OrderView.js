import { CheckIcon } from "./Icons";
import { formatDate, inr, statusLabels, statusSteps } from "@/lib/format";

// Order status, items and totals. Shared by the confirmation page and Track Order.
export default function OrderView({ order }) {
  const cancelled = order.status === "cancelled";
  const delivered = order.status === "delivered";
  const reached = statusSteps.indexOf(order.status);
  const timeOf = (status) => order.history?.find((h) => h.status === status)?.at;

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-night/60 px-6 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">Order number</p>
          <p className="font-display text-2xl font-semibold text-cream">{order.orderNumber}</p>
        </div>
        <span className={`rounded-full px-4 py-1.5 text-sm font-bold ${cancelled ? "bg-[#f6d7d2] text-[#8e2b20]" : "bg-leaf/15 text-leaf"}`}>
          {statusLabels[order.status]}
        </span>
      </div>

      {!cancelled && (
        <ol className="grid grid-cols-4 gap-2 px-6 pt-7">
          {statusSteps.map((step, i) => {
            const done = i <= reached;
            return (
              <li key={step} className="relative text-center">
                {i > 0 && (
                  <span className={`absolute right-1/2 top-4 -z-0 h-0.5 w-full ${done ? "bg-leaf" : "bg-line"}`} aria-hidden="true" />
                )}
                <span
                  className={`relative z-10 mx-auto grid h-8 w-8 place-items-center rounded-full border-2 ${
                    done ? "border-leaf bg-leaf text-white" : "border-line bg-paper text-muted"
                  }`}
                >
                  {done ? <CheckIcon width={16} height={16} strokeWidth={3} /> : <span className="text-xs font-bold">{i + 1}</span>}
                </span>
                <p className={`mt-2 text-xs font-semibold sm:text-sm ${done ? "text-cream" : "text-muted"}`}>
                  {statusLabels[step].replace("Order confirmed", "Confirmed")}
                </p>
                {timeOf(step) && <p className="hidden text-[0.7rem] text-muted sm:block">{formatDate(timeOf(step))}</p>}
              </li>
            );
          })}
        </ol>
      )}

      {cancelled && <p className="px-6 pt-6 text-sm leading-relaxed text-muted">This order was cancelled. Nothing is due.</p>}

      {!cancelled && !delivered && (
        <div className="mx-6 mt-6 flex flex-wrap items-center justify-between gap-2 rounded-2xl border-[1.5px] border-gold bg-gold-soft/40 px-5 py-4">
          <p className="text-sm">
            <strong className="block text-cream">Cash on delivery</strong>
            <span className="text-muted">Please keep the exact amount ready for the courier.</span>
          </p>
          <p className="font-display text-3xl font-semibold text-cream">{inr(order.total)}</p>
        </div>
      )}

      {order.tracking && (
        <div className="mx-6 mt-6 rounded-2xl bg-pond p-5 text-cream">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">Shipment</p>
          <p className="mt-1 text-lg font-semibold">
            {order.tracking.courier || "Courier"} · {order.tracking.awb}
          </p>
          {order.tracking.url && (
            <a href={order.tracking.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold underline decoration-gold decoration-2 underline-offset-4">
              Track on courier website
            </a>
          )}
        </div>
      )}

      <div className="grid gap-8 px-6 py-7 md:grid-cols-[1.4fr_1fr]">
        <div>
          <h3 className="text-lg font-semibold text-cream">Items</h3>
          <ul className="mt-3 divide-y divide-line">
            {order.items.map((item, i) => (
              <li key={i} className="flex items-baseline justify-between gap-4 py-2.5 text-[0.95rem]">
                <span>
                  <span className="font-medium text-ink">{item.name}</span>
                  <span className="text-muted"> · {item.variantLabel} × {item.qty}</span>
                </span>
                <span className="shrink-0 font-semibold">{inr(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-cream">Summary</h3>
          <dl className="mt-3 space-y-2 text-[0.95rem]">
            <div className="flex justify-between">
              <dt className="text-muted">Subtotal</dt>
              <dd>{inr(order.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Delivery</dt>
              <dd>{order.shippingFee ? inr(order.shippingFee) : "Free"}</dd>
            </div>
            <div className="flex justify-between border-t border-line pt-2 text-base font-bold text-cream">
              <dt>{cancelled ? "Total" : delivered ? "Paid in cash" : "To pay on delivery"}</dt>
              <dd>{inr(order.total)}</dd>
            </div>
          </dl>
          <p className="mt-5 text-sm text-muted">
            Delivering to <strong className="text-ink">{order.customerName}</strong>, {order.city}, {order.state} {order.pincode}
          </p>
          <p className="mt-1 text-xs text-muted">Placed {formatDate(order.createdAt)}</p>
        </div>
      </div>
    </div>
  );
}
