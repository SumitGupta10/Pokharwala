"use client";

import { useLang } from "./LangProvider";

const options = [
  { id: "en", label: "EN", short: "EN", title: "English" },
  { id: "hi", label: "हिंदी", short: "हिं", title: "हिंदी" },
];

// English / हिंदी switch.
// Phones get one round button showing the language you can switch to;
// wider screens get both options side by side with the active one filled.
export default function LangToggle({ className = "" }) {
  const { lang, setLang, switching } = useLang();
  const other = options.find((o) => o.id !== lang);

  return (
    <>
      <button
        type="button"
        lang={other.id}
        onClick={() => setLang(other.id)}
        aria-label={other.id === "hi" ? "हिंदी में देखें" : "View in English"}
        title={other.title}
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-paper text-[0.86rem] font-bold text-cream sm:hidden ${switching ? "opacity-70" : ""} ${className}`}
      >
        {other.short}
      </button>

      <div
        role="group"
        aria-label="Language / भाषा"
        aria-busy={switching}
        className={`hidden h-11 shrink-0 items-center rounded-full border border-line bg-paper p-1 sm:inline-flex ${switching ? "opacity-70" : ""} ${className}`}
      >
        {options.map((o) => {
          const active = lang === o.id;
          return (
            <button
              key={o.id}
              type="button"
              lang={o.id}
              title={o.title}
              aria-pressed={active}
              onClick={() => setLang(o.id)}
              className={`h-full min-w-[2.6rem] rounded-full px-2.5 text-[0.82rem] font-bold transition-colors ${
                active ? "bg-pond" : "text-ink/70 hover:text-leaf"
              }`}
              style={active ? { color: "#f8f3e8" } : undefined}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </>
  );
}
