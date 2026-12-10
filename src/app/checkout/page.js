"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import MiniPack from "@/components/MiniPack";
import { CheckIcon, HandIcon } from "@/components/Icons";
import { computeTotals } from "@/lib/pricing";
import { inr } from "@/lib/format";
import { validateCheckout } from "@/lib/validate";
import { cod, indianStates } from "@/lib/site";

const empty = { name: "", phone: "", email: "", line1: "", line2: "", landmark: "", city: "", state: "", pincode: "", note: "" };

export default function CheckoutPage() {
  const { items, ready, clear } = useCart();
  const router = useRouter();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const totals = computeTotals(items);

  const set = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  async function pay(e) {
    e.preventDefault();
    if (busy) return;
    setMessage("");

    const payload = {
      customer: { name: form.name, phone: form.phone, email: form.email },
      address: { line1: form.line1, line2: form.line2, landmark: form.landmark, city: form.city, state: form.state, pincode: form.pincode },
      note: form.note,
      items: items.map((i) => ({ slug: i.slug, sku: i.sku, qty: i.qty })),
    };

    const checked = validateCheckout(payload);
    if (checked.errors) {
      setErrors(checked.errors);
      setMessage("Please fix the highlighted fields.");
      const first = Object.keys(checked.errors)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }

    setBusy(true);
    try {
      const res = await fetch("/api/checkout/place-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setMessage(data.message || "Something went wrong. Please try again.");
        setBusy(false);
        return;
      }

      // Keep the button busy while we move to the confirmation page.
      router.push(`/order/${data.orderNumber}?t=${encodeURIComponent(data.accessToken)}`);
      clear();
    } catch {
      setMessage("Network problem. Please check your connection and try again.");
      setBusy(false);
    }
  }

  if (!ready) return <div className="shell py-24 text-center text-muted">Loading checkout…</div>;

  if (items.length === 0 && busy) {
    return <div className="shell py-24 text-center text-muted">Order placed. Opening your confirmation…</div>;
  }

  if (items.length === 0) {
    return (
      <div className="shell py-24 text-center">
        <h1 className="text-5xl font-semibold text-cream">Nothing to check out</h1>
        <p className="mt-4 text-muted">Your cart is empty.</p>
        <Link href="/shop" className="btn btn-primary mt-8">Shop makhana</Link>
      </div>
    );
  }

  const field = (name, label, props = {}) => (
    <div className={`field ${props.wrap || ""}`}>
      <label htmlFor={`f-${name}`}>
        {label}
        {props.optional && <span className="ml-1 font-normal text-muted">(optional)</span>}
      </label>
      <input
        id={`f-${name}`}
        className="input"
        value={form[name]}
        onChange={set(name)}
        aria-invalid={errors[name] ? "true" : undefined}
        aria-describedby={errors[name] ? `e-${name}` : undefined}
        type={props.type || "text"}
        inputMode={props.inputMode}
        autoComplete={props.autoComplete}
        maxLength={props.maxLength}
        placeholder={props.placeholder}
      />
      {errors[name] && <p id={`e-${name}`} className="field-error">{errors[name]}</p>}
    </div>
  );

  return (
    <div className="shell pb-10 pt-10">
      <h1 className="text-5xl font-semibold text-cream">Checkout</h1>

      <form onSubmit={pay} noValidate className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <section className="card p-6">
            <h2 className="text-2xl font-semibold text-cream">Contact</h2>
            <p className="mt-1 text-sm text-muted">We send order and delivery updates to this number.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {field("name", "Full name", { autoComplete: "name", wrap: "sm:col-span-2", maxLength: 80 })}
              {field("phone", "Mobile number", { type: "tel", inputMode: "numeric", autoComplete: "tel-national", maxLength: 14, placeholder: "10-digit mobile" })}
              {field("email", "Email", { type: "email", autoComplete: "email", optional: true, maxLength: 120 })}
            </div>
          </section>

          <section className="card p-6">
            <h2 className="text-2xl font-semibold text-cream">Delivery address</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {field("line1", "House no., street, area", { autoComplete: "address-line1", wrap: "sm:col-span-2", maxLength: 200 })}
              {field("line2", "Colony / village / post office", { autoComplete: "address-line2", optional: true, maxLength: 200 })}
              {field("landmark", "Landmark", { optional: true, maxLength: 120 })}
              {field("city", "City / town / district", { autoComplete: "address-level2", maxLength: 80 })}
              {field("pincode", "PIN code", { inputMode: "numeric", autoComplete: "postal-code", maxLength: 6 })}
              <div className="field sm:col-span-2">
                <label htmlFor="f-state">State</label>
                <select
                  id="f-state"
                  className="input"
                  value={form.state}
                  onChange={set("state")}
                  autoComplete="address-level1"
                  aria-invalid={errors.state ? "true" : undefined}
                >
                  <option value="">Choose state</option>
                  {indianStates.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                {errors.state && <p className="field-error">{errors.state}</p>}
              </div>
              <div className="field sm:col-span-2">
                <label htmlFor="f-note">
                  Order note or gift message <span className="ml-1 font-normal text-muted">(optional)</span>
                </label>
                <textarea id="f-note" className="input min-h-20" value={form.note} onChange={set("note")} maxLength={300} />
              </div>
            </div>
          </section>
        </div>

        <aside className="card h-fit p-6 lg:sticky lg:top-32">
          <h2 className="text-2xl font-semibold text-cream">Your order</h2>
          <ul className="mt-5 space-y-3.5">
            {items.map((i) => (
              <li key={`${i.slug}|${i.sku}`} className="flex items-center gap-3">
                <MiniPack tone={i.tone} size={48} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink">{i.name}</p>
                  <p className="text-xs text-muted">{i.variantLabel} × {i.qty}</p>
                </div>
                <p className="text-sm font-semibold">{inr(i.price * i.qty)}</p>
              </li>
            ))}
          </ul>

          <dl className="mt-5 space-y-3 border-t border-line pt-5 text-[0.95rem]">
            <div className="flex justify-between">
              <dt className="text-muted">Subtotal</dt>
              <dd className="font-semibold">{inr(totals.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Delivery</dt>
              <dd className="font-semibold">{totals.shippingFee ? inr(totals.shippingFee) : <span className="text-leaf">Free</span>}</dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-line pt-4">
              <dt className="font-semibold text-ink">Pay on delivery</dt>
              <dd className="font-display text-3xl font-semibold text-cream">{inr(totals.total)}</dd>
            </div>
          </dl>

          <div className="mt-5 flex items-start gap-3 rounded-2xl border-[1.5px] border-gold bg-gold-soft/40 p-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-pond text-gold">
              <HandIcon width={20} height={20} />
            </span>
            <span className="text-sm leading-relaxed">
              <strong className="block text-cream">Cash on delivery</strong>
              <span className="text-muted">
                Nothing to pay now. Hand {inr(totals.total)} in cash to the courier when your parcel arrives.
              </span>
            </span>
          </div>

          {totals.total > cod.maxOrder && (
            <p className="mt-4 rounded-xl border border-gold/60 bg-gold-soft/60 px-4 py-3 text-sm font-medium text-ink">
              Cash on delivery is available up to {inr(cod.maxOrder)} per order. For larger orders please use the{" "}
              <Link href="/wholesale#quote" className="underline">wholesale enquiry</Link>.
            </p>
          )}

          {message && (
            <p className="mt-4 rounded-xl border border-gold/60 bg-gold-soft/60 px-4 py-3 text-sm font-medium text-ink" role="alert">
              {message}
            </p>
          )}

          <button type="submit" className="btn btn-primary mt-5 w-full" disabled={busy || totals.total > cod.maxOrder}>
            <CheckIcon width={18} height={18} strokeWidth={2.6} />
            {busy ? "Placing your order…" : "Place order"}
          </button>

          <p className="mt-4 text-center text-xs leading-relaxed text-muted">
            We may call you to confirm the order before dispatch. Please order only if you can receive the parcel.
          </p>
          <p className="mt-2 text-center text-xs text-muted">
            By ordering you agree to our <Link href="/policies/terms" className="underline">terms</Link> and{" "}
            <Link href="/policies/refunds" className="underline">refund policy</Link>.
          </p>
        </aside>
      </form>
    </div>
  );
}
