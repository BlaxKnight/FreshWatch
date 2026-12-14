import { createContext, useContext, useMemo } from "react";
import en from "./en.js";
import fa from "./fa.js";
import { makeT } from "./translate.js";

const dictionaries = { en, fa };
const I18nContext = createContext(makeT(en));

export function I18nProvider({ lang, children }) {
  const t = useMemo(() => makeT(dictionaries[lang] || en, en), [lang]);
  return <I18nContext.Provider value={t}>{children}</I18nContext.Provider>;
}

export const useT = () => useContext(I18nContext);

export function detectLang() {
  return typeof navigator !== "undefined" && /^fa/i.test(navigator.language || "") ? "fa" : "en";
}
