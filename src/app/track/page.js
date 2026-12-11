"use client";

import { useState } from "react";
import OrderView from "@/components/OrderView";
import Mural from "@/components/Mural";
import { useLang } from "@/components/LangProvider";

export default function TrackPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [order, setOrder] = useState(null);
  const { t } = useLang();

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
      else setError(data.message || t("Could not find that order.", "यह ऑर्डर नहीं मिला।"));
    } catch {
      setError(t("Network problem. Please try again.", "नेटवर्क की दिक्कत है। कृपया फिर से कोशिश करें।"));
    }
    setBusy(false);
  }

  return (
    <div className="shell max-w-4xl pb-10 pt-12">
      <div className="text-center">
        <Mural kind="parcel" className="mx-auto mb-4 w-full max-w-[210px] sm:max-w-[250px]" />
        <p className="eyebrow">{t("Where is my makhana?", "मेरा मखाना कहाँ पहुँचा?")}</p>
        <h1 className="mt-2 text-5xl font-semibold text-cream">{t("Track your order", "अपना ऑर्डर ट्रैक करें")}</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          {t(
            "Enter the order number from your confirmation page and the mobile number you ordered with.",
            "पुष्टि वाले पेज पर दिया ऑर्डर नंबर और जिस मोबाइल नंबर से ऑर्डर किया था, वह डालें।"
          )}
        </p>
      </div>

      <form onSubmit={submit} className="card mx-auto mt-8 grid max-w-2xl gap-4 p-6 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <div className="field">
          <label htmlFor="t-order">{t("Order number", "ऑर्डर नंबर")}</label>
          <input id="t-order" className="input uppercase" value={orderNumber} onChange={(e) => setOrderNumber(e.target.value)} placeholder="MK…" maxLength={20} required />
        </div>
        <div className="field">
          <label htmlFor="t-phone">{t("Mobile number", "मोबाइल नंबर")}</label>
          <input id="t-phone" className="input" type="tel" inputMode="numeric" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={t("10-digit mobile", "10 अंकों का मोबाइल नंबर")} maxLength={14} required />
        </div>
        <button type="submit" className="btn btn-primary h-[3.05rem]" disabled={busy}>
          {busy ? t("Checking…", "देख रहे हैं…") : t("Track", "ट्रैक करें")}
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
