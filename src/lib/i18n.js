// Hindi / English switch. Safe to import from both server and client code.
//
// Usage: const t = translator(lang);  t("Shop makhana", "मखाना खरीदें")
// The English text is the fallback, so a missing Hindi string still shows something.

export const LANG_COOKIE = "lang";
export const LANGS = ["en", "hi"];

export function normalizeLang(value) {
  return value === "hi" ? "hi" : "en";
}

export function translator(lang) {
  const hi = lang === "hi";
  return (en, hiText) => (hi && hiText != null && hiText !== "" ? hiText : en);
}

export function htmlLang(lang) {
  return lang === "hi" ? "hi-IN" : "en-IN";
}
