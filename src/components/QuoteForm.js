"use client";

import { useEffect, useState } from "react";
import { CheckIcon } from "./Icons";
import { indianStates } from "@/lib/site";

export const quoteGrades = ["6 Suta Jumbo", "5 Suta Premium", "4 Suta Classic", "Mixed grade", "Kheer cut / broken", "Roasted & flavoured", "Not sure yet"];
export const MIN_QUOTE_KG = 25;

const empty = { business: "", name: "", phone: "", email: "", street: "", city: "", state: "", pincode: "", grade: "", quantityKg: "", neededBy: "", message: "", website: "" };

// Wholesale quote request. A grade can be preselected from the page with
// a link to #quote?grade=..., or by the "Request a quote" buttons (custom event).
export default function QuoteForm() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const pick = (e) => setForm((f) => ({ ...f, grade: e.detail }));
    window.addEventListener("quote-grade", pick);
    return () => window.removeEventListener("quote-grade", pick);
  }, []);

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
        body: JSON.stringify({ ...form, type: "wholesale" }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setSent(true);
        setForm(empty);
      } else {
        setErrors(data.errors || {});
        setError(data.message || "Could not send. Please try again.");
        const first = Object.keys(data.errors || {})[0];
        if (first) document.getElementById(`qf-${first}`)?.focus();
      }
    } catch {
      setError("Network problem. Please try again.");
    }
    setBusy(false);
  }

  if (sent) {
    return (
      <div className="card p-8 text-center sm:p-12">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-leaf text-white">
          <CheckIcon width={28} height={28} strokeWidth={2.6} />
        </span>
        <h3 className="mt-4 text-2xl font-semibold text-cream">We have your quote request</h3>
        <p className="mt-2 text-muted">We will call or message you back on the number you shared with a price and delivery time.</p>
        <button type="button" className="btn btn-ghost mt-6" onClick={() => setSent(false)}>
          Send another
        </button>
      </div>
    );
  }

  const field = (name, label, props = {}) => (
    <div className={`field ${props.wrap || ""}`}>
      <label htmlFor={`qf-${name}`}>
        {label}
        {props.optional && <span className="ml-1 font-normal text-muted">(optional)</span>}
      </label>
      {props.options ? (
        <select id={`qf-${name}`} className="input" value={form[name]} onChange={set(name)} aria-invalid={errors[name] ? "true" : undefined}>
          <option value="">{props.placeholder || "Select"}</option>
          {props.options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={`qf-${name}`}
          className="input"
          value={form[name]}
          onChange={set(name)}
          type={props.type || "text"}
          inputMode={props.inputMode}
          autoComplete={props.autoComplete}
          placeholder={props.placeholder}
          min={props.min}
          maxLength={props.maxLength || 120}
          aria-invalid={errors[name] ? "true" : undefined}
        />
      )}
      {errors[name] && <p className="field-error">{errors[name]}</p>}
    </div>
  );

  const heading = (text) => (
    <h3 className="border-b-2 border-gold/60 pb-2 text-xl font-semibold text-cream sm:col-span-2">{text}</h3>
  );

  return (
    <form onSubmit={submit} noValidate className="card grid gap-4 p-6 sm:grid-cols-2 sm:p-8">
      {heading("Your business")}
      {field("business", "Business name", { autoComplete: "organization", optional: true })}
      {field("name", "Contact person", { autoComplete: "name" })}
      {field("phone", "Mobile number", { type: "tel", inputMode: "numeric", autoComplete: "tel-national", maxLength: 14 })}
      {field("email", "Email", { type: "email", autoComplete: "email", optional: true })}

      <div className="sm:col-span-2" />
      {heading("Delivery address")}
      {field("street", "Street address", { autoComplete: "street-address", optional: true, wrap: "sm:col-span-2", maxLength: 160 })}
      {field("city", "City", { autoComplete: "address-level2" })}
      {field("state", "State", { options: indianStates, placeholder: "Select state", optional: true })}
      {field("pincode", "PIN code", { inputMode: "numeric", autoComplete: "postal-code", maxLength: 6, optional: true })}

      <div className="sm:col-span-2" />
      {heading("Order details")}
      {field("grade", "Makhana grade", { options: quoteGrades, placeholder: "Select grade" })}
      {field("quantityKg", "Quantity (kg)", { type: "number", inputMode: "numeric", min: MIN_QUOTE_KG, placeholder: `Minimum ${MIN_QUOTE_KG}`, maxLength: 6 })}
      {field("neededBy", "Needed by", { type: "date", optional: true })}
      <div className="field sm:col-span-2">
        <label htmlFor="qf-message">
          Anything else we should know <span className="ml-1 font-normal text-muted">(optional)</span>
        </label>
        <textarea id="qf-message" className="input min-h-24" value={form.message} onChange={set("message")} maxLength={1000} placeholder="Packing, repeat orders, private label…" />
      </div>
      {/* Hidden from people; bots that fill it are ignored. */}
      <input type="text" name="website" value={form.website} onChange={set("website")} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {error && (
        <p className="rounded-xl border border-gold/60 bg-gold-soft/60 px-4 py-3 text-sm font-medium sm:col-span-2" role="alert">
          {error}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? "Sending…" : "Request a quote"}
        </button>
        <p className="text-sm text-muted">We reply with a price and delivery time, usually within a working day.</p>
      </div>
    </form>
  );
}

// Button on a grade card: fills the grade into the form and scrolls to it.
export function QuoteButton({ grade, className = "btn btn-primary", children }) {
  return (
    <a
      href="#quote"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent("quote-grade", { detail: grade }))}
    >
      {children}
    </a>
  );
}
