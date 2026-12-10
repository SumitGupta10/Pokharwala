"use client";

import { useState } from "react";
import OrderView from "@/components/OrderView";
import Mural from "@/components/Mural";

export default function TrackPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [order, setOrder] = useState(null);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setOrder(null);
    try {
      const res = await fetch("/api/orders/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderNumber, phone }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) setOrder(data.order);
      else setError(data.message || "Could not find that order.");
    } catch {
      setError("Network problem. Please try again.");
    }
    setBusy(false);
  }

  return (
    <div className="shell max-w-4xl pb-10 pt-12">
      <div className="text-center">
        <Mural kind="parcel" className="mx-auto mb-4 w-full max-w-[210px] sm:max-w-[250px]" />
        <p className="eyebrow">Where is my makhana?</p>
        <h1 className="mt-2 text-5xl font-semibold text-cream">Track your order</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">Enter the order number from your confirmation page and the mobile number you ordered with.</p>
      </div>

      <form onSubmit={submit} className="card mx-auto mt-8 grid max-w-2xl gap-4 p-6 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <div className="field">
          <label htmlFor="t-order">Order number</label>
          <input id="t-order" className="input uppercase" value={orderNumber} onChange={(e) => setOrderNumber(e.target.value)} placeholder="MK…" maxLength={20} required />
        </div>
        <div className="field">
          <label htmlFor="t-phone">Mobile number</label>
          <input id="t-phone" className="input" type="tel" inputMode="numeric" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit mobile" maxLength={14} required />
        </div>
        <button type="submit" className="btn btn-primary h-[3.05rem]" disabled={busy}>
          {busy ? "Checking…" : "Track"}
        </button>
      </form>

      {error && (
        <p className="mx-auto mt-5 max-w-2xl rounded-xl border border-gold/60 bg-gold-soft/60 px-4 py-3 text-sm font-medium" role="alert">
          {error}
        </p>
      )}

      {order && (
        <div className="mt-8">
          <OrderView order={order} />
        </div>
      )}
    </div>
  );
}
