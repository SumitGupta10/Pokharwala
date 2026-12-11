"use client";

import { createContext, useCallback, useContext, useMemo, useTransition } from "react";
import { useRouter } from "next/navigation";
import { LANG_COOKIE, htmlLang, translator } from "@/lib/i18n";

const LangContext = createContext({ lang: "en", t: translator("en"), setLang: () => {}, switching: false });

// `lang` comes from the server (cookie), so the first paint is already in the right language.
export function LangProvider({ lang, children }) {
  const router = useRouter();
  const [switching, startTransition] = useTransition();

  const setLang = useCallback(
    (next) => {
      if (next === lang) return;
      document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
      document.documentElement.lang = htmlLang(next);
      // Re-render the server pages with the new cookie; the URL and scroll position stay.
      startTransition(() => router.refresh());
    },
    [lang, router]
  );

  const value = useMemo(() => ({ lang, t: translator(lang), setLang, switching }), [lang, setLang, switching]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

// const { lang, t, setLang } = useLang();
export function useLang() {
  return useContext(LangContext);
}
