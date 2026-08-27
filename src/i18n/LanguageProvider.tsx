import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { detectLocale, dictionaries, locales } from ".";
import type { Dictionary, Locale } from "./types";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
  locales: Locale[];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => detectLocale());
  const t = dictionaries[locale];

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem("mds-lang", next);
  };

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.meta.title;

    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute("content", t.meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    ogTitle?.setAttribute("content", t.meta.title);

    const ogDescription = document.querySelector('meta[property="og:description"]');
    ogDescription?.setAttribute("content", t.meta.description);

    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    twitterTitle?.setAttribute("content", t.meta.title);

    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    twitterDescription?.setAttribute("content", t.meta.description);

    const ogLocale = document.querySelector('meta[property="og:locale"]');
    const localeMap: Record<Locale, string> = { pt: "pt_BR", es: "es_ES", en: "en_US" };
    ogLocale?.setAttribute("content", localeMap[locale]);
  }, [locale, t]);

  const value = useMemo(
    () => ({ locale, setLocale, t, locales }),
    [locale, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return context;
}
