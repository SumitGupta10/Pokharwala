"use client";

import { useEffect, useState } from "react";
import { CheckIcon } from "./Icons";
import { useLang } from "./LangProvider";
import { fieldError } from "@/lib/errors-hi";
import { indianStates } from "@/lib/site";

export const quoteGrades = ["6 Suta Jumbo", "5 Suta Premium", "4 Suta Classic", "Mixed grade", "Kheer cut / broken", "Roasted & flavoured", "Not sure yet"];
export const MIN_QUOTE_KG = 25;

// Hindi text for the dropdowns. The option values stay English (they go to the API).
const gradesHi = {
  "6 Suta Jumbo": "6 सूता जंबो",
  "5 Suta Premium": "5 सूता प्रीमियम",
  "4 Suta Classic": "4 सूता क्लासिक",
  "Mixed grade": "मिला-जुला ग्रेड",
  "Kheer cut / broken": "खीर कट / टूटा",
  "Roasted & flavoured": "भुना और फ्लेवर वाला",
  "Not sure yet": "अभी तय नहीं",
};

const statesHi = {
  "Andaman and Nicobar Islands": "अंडमान और निकोबार द्वीप समूह",
  "Andhra Pradesh": "आंध्र प्रदेश",
  "Arunachal Pradesh": "अरुणाचल प्रदेश",
  Assam: "असम",
  Bihar: "बिहार",
  Chandigarh: "चंडीगढ़",
  Chhattisgarh: "छत्तीसगढ़",
  "Dadra and Nagar Haveli and Daman and Diu": "दादरा और नगर हवेली और दमन और दीव",
  Delhi: "दिल्ली",
  Goa: "गोवा",
  Gujarat: "गुजरात",
  Haryana: "हरियाणा",
  "Himachal Pradesh": "हिमाचल प्रदेश",
  "Jammu and Kashmir": "जम्मू और कश्मीर",
  Jharkhand: "झारखंड",
  Karnataka: "कर्नाटक",
  Kerala: "केरल",
  Ladakh: "लद्दाख",
  Lakshadweep: "लक्षद्वीप",
  "Madhya Pradesh": "मध्य प्रदेश",
  Maharashtra: "महाराष्ट्र",
  Manipur: "मणिपुर",
  Meghalaya: "मेघालय",
  Mizoram: "मिज़ोरम",
  Nagaland: "नागालैंड",
  Odisha: "ओडिशा",
  Puducherry: "पुडुचेरी",
  Punjab: "पंजाब",
  Rajasthan: "राजस्थान",
  Sikkim: "सिक्किम",
  "Tamil Nadu": "तमिलनाडु",
  Telangana: "तेलंगाना",
  Tripura: "त्रिपुरा",
  "Uttar Pradesh": "उत्तर प्रदेश",
  Uttarakhand: "उत्तराखंड",
  "West Bengal": "पश्चिम बंगाल",
};

const empty = { business: "", name: "", phone: "", email: "", street: "", city: "", state: "", pincode: "", grade: "", quantityKg: "", neededBy: "", message: "", website: "" };

// Wholesale quote request. A grade can be preselected from the page with
// a link to #quote?grade=..., or by the "Request a quote" buttons (custom event).
export default function QuoteForm() {
  const { lang, t } = useLang();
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
        setError(data.message || t("Could not send. Please try again.", "भेजा नहीं जा सका। कृपया फिर से कोशिश करें।"));
        const first = Object.keys(data.errors || {})[0];
        if (first) document.getElementById(`qf-${first}`)?.focus();
      }
    } catch {
      setError(t("Network problem. Please try again.", "नेटवर्क में दिक्कत है। कृपया फिर से कोशिश करें।"));
    }
    setBusy(false);
  }

  if (sent) {
    return (
      <div className="card p-8 text-center sm:p-12">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-leaf text-white">
          <CheckIcon width={28} height={28} strokeWidth={2.6} />
        </span>
        <h3 className="mt-4 text-2xl font-semibold text-cream">{t("We have your quote request", "आपका कोटेशन अनुरोध हमें मिल गया है")}</h3>
        <p className="mt-2 text-muted">
          {t(
            "We will call or message you back on the number you shared with a price and delivery time.",
            "हम आपके दिए नंबर पर कॉल या संदेश करके दाम और डिलीवरी का समय बताएँगे।"
          )}
        </p>
        <button type="button" className="btn btn-ghost mt-6" onClick={() => setSent(false)}>
          {t("Send another", "एक और भेजें")}
        </button>
      </div>
    );
  }

  const field = (name, label, props = {}) => (
    <div className={`field ${props.wrap || ""}`}>
      <label htmlFor={`qf-${name}`}>
        {label}
        {props.optional && <span className="ml-1 font-normal text-muted">{t("(optional)", "(वैकल्पिक)")}</span>}
      </label>
      {props.options ? (
        <select id={`qf-${name}`} className="input" value={form[name]} onChange={set(name)} aria-invalid={errors[name] ? "true" : undefined}>
          <option value="">{props.placeholder || t("Select", "चुनें")}</option>
          {props.options.map((o) => (
            <option key={o} value={o}>
              {lang === "hi" ? props.optionsHi?.[o] || o : o}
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
      {errors[name] && <p className="field-error">{fieldError(errors[name], lang)}</p>}
    </div>
  );

  const heading = (text) => (
    <h3 className="border-b-2 border-gold/60 pb-2 text-xl font-semibold text-cream sm:col-span-2">{text}</h3>
  );

  return (
    <form onSubmit={submit} noValidate className="card grid gap-4 p-6 sm:grid-cols-2 sm:p-8">
      {heading(t("Your business", "आपका कारोबार"))}
      {field("business", t("Business name", "दुकान/कंपनी का नाम"), { autoComplete: "organization", optional: true })}
      {field("name", t("Contact person", "संपर्क व्यक्ति का नाम"), { autoComplete: "name" })}
      {field("phone", t("Mobile number", "मोबाइल नंबर"), { type: "tel", inputMode: "numeric", autoComplete: "tel-national", maxLength: 14 })}
      {field("email", t("Email", "ईमेल"), { type: "email", autoComplete: "email", optional: true })}

      <div className="sm:col-span-2" />
      {heading(t("Delivery address", "डिलीवरी का पता"))}
      {field("street", t("Street address", "मकान/गली का पता"), { autoComplete: "street-address", optional: true, wrap: "sm:col-span-2", maxLength: 160 })}
      {field("city", t("City", "शहर"), { autoComplete: "address-level2" })}
      {field("state", t("State", "राज्य"), { options: indianStates, optionsHi: statesHi, placeholder: t("Select state", "राज्य चुनें"), optional: true })}
      {field("pincode", t("PIN code", "पिन कोड"), { inputMode: "numeric", autoComplete: "postal-code", maxLength: 6, optional: true })}

      <div className="sm:col-span-2" />
      {heading(t("Order details", "ऑर्डर की जानकारी"))}
      {field("grade", t("Makhana grade", "मखाना ग्रेड"), { options: quoteGrades, optionsHi: gradesHi, placeholder: t("Select grade", "ग्रेड चुनें") })}
      {field("quantityKg", t("Quantity (kg)", "मात्रा (किलो)"), { type: "number", inputMode: "numeric", min: MIN_QUOTE_KG, placeholder: t(`Minimum ${MIN_QUOTE_KG}`, `कम से कम ${MIN_QUOTE_KG}`), maxLength: 6 })}
      {field("neededBy", t("Needed by", "कब तक चाहिए"), { type: "date", optional: true })}
      <div className="field sm:col-span-2">
        <label htmlFor="qf-message">
          {t("Anything else we should know", "और कुछ जो हमें जानना चाहिए")} <span className="ml-1 font-normal text-muted">{t("(optional)", "(वैकल्पिक)")}</span>
        </label>
        <textarea id="qf-message" className="input min-h-24" value={form.message} onChange={set("message")} maxLength={1000} placeholder={t("Packing, repeat orders, private label…", "पैकिंग, बार-बार ऑर्डर, अपने ब्रांड की पैकिंग…")} />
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
          {busy ? t("Sending…", "भेजा जा रहा है…") : t("Request a quote", "कोटेशन माँगें")}
        </button>
        <p className="text-sm text-muted">
          {t(
            "We reply with a price and delivery time, usually within a working day.",
            "हम दाम और डिलीवरी के समय के साथ जवाब देते हैं, आमतौर पर एक कार्य दिवस के अंदर।"
          )}
        </p>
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
