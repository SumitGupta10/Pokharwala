// Server-side: read the visitor's language from the cookie set by the header toggle.
import { cookies } from "next/headers";
import { LANG_COOKIE, normalizeLang, translator } from "./i18n";

export async function getLang() {
  const store = await cookies();
  return normalizeLang(store.get(LANG_COOKIE)?.value);
}

// const { lang, t } = await getT();
export async function getT() {
  const lang = await getLang();
  return { lang, t: translator(lang) };
}
