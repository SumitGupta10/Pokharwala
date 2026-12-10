"use client";

import { useState } from "react";
import { CheckIcon } from "./Icons";

const empty = { name: "", phone: "", email: "", business: "", city: "", quantity: "", message: "", website: "" };

export default function EnquiryForm({ type = "contact" }) {
  const wholesale = type === "wholesale";
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setErrors({});
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, type }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setSent(true);
        setForm(empty);
      } else {
        setErrors(data.errors || {});
        setError(data.message || "Could not send. Please try again.");
      }
    } catch {
      setError("Network problem. Please try again.");
    }
    setBusy(false);
  }

  if (sent) {
    return (
      <div className="card p-8 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-leaf text-white">
          <CheckIcon width={28} height={28} strokeWidth={2.6} />
        </span>
        <h3 className="mt-4 text-2xl font-semibold text-cream">We have your {wholesale ? "enquiry" : "message"}</h3>
        <p className="mt-2 text-muted">We will call or message you back on the number you shared.</p>
        <button type="button" className="btn btn-ghost mt-6" onClick={() => setSent(false)}>
          Send another
        </button>
      </div>
    );
  }

  const input = (name, label, props = {}) => (
    <div className={`field ${props.wrap || ""}`}>
      <label htmlFor={`q-${name}`}>
        {label}
        {props.optional && <span className="ml-1 font-normal text-muted">(optional)</span>}
      </label>
      <input
        id={`q-${name}`}
        className="input"
        value={form[name]}
        onChange={set(name)}
        type={props.type || "text"}
        inputMode={props.inputMode}
        autoComplete={props.autoComplete}
        placeholder={props.placeholder}
        maxLength={props.maxLength || 120}
        aria-invalid={errors[name] ? "true" : undefined}
      />
      {errors[name] && <p className="field-error">{errors[name]}</p>}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="card grid gap-4 p-6 sm:grid-cols-2 sm:p-8">
      {input("name", "Your name", { autoComplete: "name" })}
      {input("phone", "Mobile number", { type: "tel", inputMode: "numeric", autoComplete: "tel-national", maxLength: 14 })}
      {input("email", "Email", { type: "email", autoComplete: "email", optional: true })}
      {input("city", "City", { autoComplete: "address-level2", optional: true })}
      {wholesale && input("business", "Business name", { optional: true })}
      {wholesale && input("quantity", "Quantity needed", { placeholder: "e.g. 50 kg of 5 Suta, monthly", optional: true })}
      <div className="field sm:col-span-2">
        <label htmlFor="q-message">{wholesale ? "Anything else we should know" : "Message"}</label>
        <textarea id="q-message" className="input min-h-28" value={form.message} onChange={set("message")} maxLength={1000} />
      </div>
      {/* Hidden from people; bots that fill it are ignored. */}
      <input type="text" name="website" value={form.website} onChange={set("website")} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {error && (
        <p className="rounded-xl border border-gold/60 bg-gold-soft/60 px-4 py-3 text-sm font-medium sm:col-span-2" role="alert">
          {error}
        </p>
      )}
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={busy}>
          {busy ? "Sending…" : wholesale ? "Request a quote" : "Send message"}
        </button>
      </div>
    </form>
  );
}
