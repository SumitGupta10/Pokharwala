"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "../Icons";
import { formatDate, inr, statusLabels } from "@/lib/format";

const filters = [
  ["open", "To fulfil"],
  ["confirmed", "New"],
  ["packed", "Packed"],
  ["shipped", "Shipped"],
  ["delivered", "Delivered"],
  ["cash_due", "Cash due"],
  ["cancelled", "Cancelled"],
  ["all", "All"],
];

const nextStep = { confirmed: ["packed", "Mark packed"], packed: ["shipped", "Mark shipped"], shipped: ["delivered", "Mark delivered"] };

export default function AdminDashboard() {
  const router = useRouter();
  const [filter, setFilter] = useState("open");
  const [tab, setTab] = useState("orders");
  const [data, setData] = useState({ orders: [], counts: {}, enquiries: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/admin/orders?status=${filter}`, { cache: "no-store" });
      if (res.status === 401) return router.refresh();
      const json = await res.json();
      if (json.ok) setData(json);
      else setError(json.message || "Could not load orders");
    } catch {
      setError("Network problem. Try again.");
    }
    setLoading(false);
  }, [filter, router]);

  useEffect(() => {
    load();
  }, [load]);

  async function update(id, body) {
    const res = await fetch(`/api/admin/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.ok) {
      setError(json.message || "Could not update the order");
      return false;
    }
    await load();
    return true;
  }

  async function signOut() {
    await fetch("/api/admin/login", { method: "DELETE" });
    router.refresh();
  }

  const c = data.counts || {};
  const cash = data.cash || { received: 0, dueDelivered: 0, dueDeliveredCount: 0, onTheWay: 0 };

  return (
    <div className="shell py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Logo />
        <div className="flex items-center gap-2">
          <button type="button" onClick={load} className="btn btn-ghost !px-4 !py-2 text-sm">Refresh</button>
          <button type="button" onClick={signOut} className="btn btn-primary !px-4 !py-2 text-sm">Sign out</button>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="New orders to pack" value={c.confirmed?.n || 0} strong />
        <Stat label="Packed, waiting for pickup" value={c.packed?.n || 0} />
        <Stat label={`Cash due from courier (${cash.dueDeliveredCount} delivered)`} value={inr(cash.dueDelivered)} />
        <Stat label="Cash received (all time)" value={inr(cash.received)} />
      </div>

      <div className="mt-8 flex gap-2 border-b border-line">
        {[["orders", "Orders"], ["enquiries", `Enquiries (${data.enquiries?.length || 0})`]].map(([id, label]) => (
          <button key={id} type="button" onClick={() => setTab(id)} className={`-mb-px border-b-2 px-4 py-3 text-sm font-bold ${tab === id ? "border-gold text-cream" : "border-transparent text-muted"}`}>
            {label}
          </button>
        ))}
      </div>

      {error && <p className="mt-5 rounded-xl border border-gold/60 bg-gold-soft/60 px-4 py-3 text-sm font-medium" role="alert">{error}</p>}

      {tab === "orders" && (
        <>
          <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
            {filters.map(([id, label]) => (
              <button key={id} type="button" onClick={() => setFilter(id)} className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold ${filter === id ? "border-gold bg-pond text-cream" : "border-line bg-paper text-ink"}`}>
                {label}
                {id === "cash_due" ? (cash.dueDeliveredCount ? ` (${cash.dueDeliveredCount})` : "") : c[id]?.n ? ` (${c[id].n})` : ""}
              </button>
            ))}
          </div>

          {loading ? (
            <p className="py-16 text-center text-muted">Loading orders…</p>
          ) : data.orders.length === 0 ? (
            <p className="py-16 text-center text-muted">No orders here.</p>
          ) : (
            <ul className="mt-5 space-y-4">
              {data.orders.map((order) => (
                <OrderCard key={order._id} order={order} onUpdate={update} />
              ))}
            </ul>
          )}
        </>
      )}

      {tab === "enquiries" && (
        <ul className="mt-5 space-y-3">
          {(data.enquiries || []).length === 0 && <p className="py-16 text-center text-muted">No enquiries yet.</p>}
          {(data.enquiries || []).map((q) => (
            <li key={q._id} className="card p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold text-cream">
                  {q.name} · <a href={`tel:${q.phone}`} className="underline">{q.phone}</a>
                  <span className="ml-2 rounded-full bg-gold-soft px-2.5 py-0.5 text-xs font-bold uppercase text-gold">{q.type}</span>
                </p>
                <p className="text-xs text-muted">{formatDate(q.createdAt)}</p>
              </div>
              <p className="mt-1 text-sm text-muted">{[q.business, q.grade, q.quantity, q.neededBy && `needed by ${q.neededBy}`, [q.street, q.city, q.state, q.pincode].filter(Boolean).join(", "), q.email].filter(Boolean).join(" · ")}</p>
              {q.message && <p className="mt-2 whitespace-pre-wrap text-sm text-ink">{q.message}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Stat({ label, value, strong }) {
  return (
    <div className={`rounded-[1.4rem] border p-5 ${strong ? "border-gold bg-pond text-cream" : "border-line bg-paper"}`}>
      <p className={`text-sm ${strong ? "text-cream/70" : "text-muted"}`}>{label}</p>
      <p className={`font-display mt-1 text-4xl font-semibold ${strong ? "text-gold" : "text-cream"}`}>{value}</p>
    </div>
  );
}

function OrderCard({ order, onUpdate }) {
  const [courier, setCourier] = useState(order.tracking?.courier || "");
  const [awb, setAwb] = useState(order.tracking?.awb || "");
  const [url, setUrl] = useState(order.tracking?.url || "");
  const [busy, setBusy] = useState(false);
  const step = nextStep[order.status];
  const a = order.address || {};
  const cashIn = order.payment?.status === "received";
  const cancelled = order.status === "cancelled";

  async function run(body) {
    setBusy(true);
    await onUpdate(order._id, body);
    setBusy(false);
  }

  return (
    <li className="card p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-display text-xl font-semibold text-cream">{order.orderNumber}</p>
          <p className="text-xs text-muted">{formatDate(order.createdAt)}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {!cancelled && (
            <span className={`rounded-full px-3 py-1 text-xs font-bold ${cashIn ? "bg-leaf/15 text-leaf" : "bg-gold-soft text-gold"}`}>
              {cashIn ? `Cash received ${inr(order.total)}` : `COD · collect ${inr(order.total)}`}
            </span>
          )}
          <span className="rounded-full bg-pond px-3 py-1 text-xs font-bold text-cream">{statusLabels[order.status]}</span>
        </div>
      </div>

      <div className="mt-4 grid gap-5 md:grid-cols-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-leaf">Pack</p>
          <ul className="mt-1.5 space-y-1 text-sm">
            {order.items.map((i, idx) => (
              <li key={idx}>
                <strong>{i.qty} ×</strong> {i.name} <span className="text-muted">({i.variantLabel})</span>
              </li>
            ))}
          </ul>
          {order.note && <p className="mt-2 rounded-lg bg-gold-soft/60 px-3 py-2 text-sm">Note: {order.note}</p>}
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-leaf">Ship to</p>
          <address className="mt-1.5 text-sm not-italic leading-relaxed">
            <strong>{order.customer?.name}</strong>
            <br />
            {a.line1}
            {a.line2 ? <>, {a.line2}</> : null}
            {a.landmark ? <><br />Near {a.landmark}</> : null}
            <br />
            {a.city}, {a.state} - {a.pincode}
            <br />
            <a href={`tel:${order.customer?.phone}`} className="font-semibold text-cream underline">{order.customer?.phone}</a>
            {order.customer?.email ? <> · {order.customer.email}</> : null}
          </address>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-leaf">Shipment</p>
          <div className="mt-1.5 grid gap-2">
            <input className="input !py-2 text-sm" placeholder="Courier (e.g. Delhivery, Speed Post)" value={courier} onChange={(e) => setCourier(e.target.value)} aria-label="Courier" />
            <input className="input !py-2 text-sm" placeholder="Tracking / AWB number" value={awb} onChange={(e) => setAwb(e.target.value)} aria-label="Tracking number" />
            <input className="input !py-2 text-sm" placeholder="Tracking link (optional)" value={url} onChange={(e) => setUrl(e.target.value)} aria-label="Tracking link" />
            <button type="button" disabled={busy} onClick={() => run({ tracking: { courier, awb, url } })} className="btn btn-ghost !py-2 text-sm">
              Save tracking
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
        {step && (
          <button
            type="button"
            disabled={busy}
            onClick={() => run(step[0] === "shipped" ? { status: "shipped", tracking: { courier, awb, url } } : { status: step[0] })}
            className="btn btn-primary !py-2 text-sm"
          >
            {step[1]}
          </button>
        )}
        {!["cancelled", "delivered"].includes(order.status) && (
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              if (window.confirm(`Cancel order ${order.orderNumber}?`)) run({ status: "cancelled" });
            }}
            className="text-sm font-semibold text-[#b03a2e] underline"
          >
            Cancel order
          </button>
        )}
        {order.status === "delivered" && !cashIn && (
          <button type="button" disabled={busy} onClick={() => run({ cashReceived: true })} className="btn btn-gold !py-2 text-sm">
            Mark cash received
          </button>
        )}
        {cashIn && (
          <button type="button" disabled={busy} onClick={() => run({ cashReceived: false })} className="ml-auto text-xs font-semibold text-muted underline">
            Undo cash received
          </button>
        )}
      </div>
    </li>
  );
}
