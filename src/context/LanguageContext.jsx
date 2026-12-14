import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import en from "../locales/en.json";
import ar from "../locales/ar.json";

const STORAGE_KEY = "sinets-lang";
const DICTIONARIES = { en, ar };

function getInitialLanguage() {
  if (typeof window === "undefined") return "en";
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    if (urlLang === "ar" || urlLang === "en") {
      window.localStorage.setItem(STORAGE_KEY, urlLang);
      return urlLang;
    }
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "ar" || stored === "en") {
      return stored;
    }
  } catch {
    // Fallback cleanly if storage is unavailable
  }
  return "en";
}

function resolvePath(dict, key) {
  if (!key) return undefined;
  return key.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), dict);
}

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLanguage);

  const dir = lang === "ar" ? "rtl" : "ltr";
  const isRTL = lang === "ar";

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute("lang", lang);
    html.setAttribute("dir", dir);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors in restricted browsing modes
    }
  }, [lang, dir]);

  const setLang = useCallback((nextLang) => {
    if (nextLang !== "en" && nextLang !== "ar") return;
    setLangState(nextLang);
    try {
      const url = new URL(window.location.href);
      if (nextLang === "ar") {
        url.searchParams.set("lang", "ar");
      } else {
        url.searchParams.delete("lang");
      }
      window.history.replaceState({}, "", url.pathname + url.search + url.hash);
    } catch {
      // Ignore URL history update errors
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "en" ? "ar" : "en");
  }, [lang, setLang]);

  const t = useCallback(
    (key, fallback = "") => {
      const value = resolvePath(DICTIONARIES[lang], key);
      if (value !== undefined) return value;
      const enValue = resolvePath(DICTIONARIES.en, key);
      if (enValue !== undefined) return enValue;
      return fallback || key;
    },
    [lang]
  );

  const pick = useCallback(
    (localized) => {
      if (localized == null) return "";
      if (typeof localized === "string" || typeof localized === "number") return localized;
      if (Array.isArray(localized)) return localized;
      return localized[lang] ?? localized.en ?? "";
    },
    [lang]
  );

  const value = useMemo(
    () => ({ lang, dir, isRTL, setLang, toggleLang, t, pick }),
    [lang, dir, isRTL, setLang, toggleLang, t, pick]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
