import { useEffect, useMemo, useState, type ReactNode } from "react";
import { es, type Dictionary } from "./es";
import { I18nContext, type I18nContextValue, type Locale } from "./context";

const dictionaries: Record<Locale, Dictionary> = {
  es,
};

const DEFAULT_LOCALE: Locale = "es";
const HTML_LANG: Record<Locale, string> = { es: "es-MX" };
const STORAGE_KEY = "floristeria-locale";

function isLocale(value: string | null): value is Locale {
  return value !== null && Object.hasOwn(dictionaries, value);
}

function resolveInitialLocale(): Locale {
  if (typeof window === "undefined") return DEFAULT_LOCALE;

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (isLocale(stored)) return stored;

  // La detección de `en` se activará cuando exista una traducción revisada.
  const browserLanguage = window.navigator.language.split("-")[0]?.toLowerCase();
  if (browserLanguage === "en") {
    return DEFAULT_LOCALE;
  }

  return DEFAULT_LOCALE;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(resolveInitialLocale);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[locale];
    window.localStorage.setItem(STORAGE_KEY, locale);
  }, [locale]);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      dictionary: dictionaries[locale],
      setLocale: setLocaleState,
    }),
    [locale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
