import { createContext } from "react";
import type { Dictionary } from "./es";

export type Locale = "es";

export type I18nContextValue = {
  locale: Locale;
  dictionary: Dictionary;
  setLocale: (locale: Locale) => void;
};

export const I18nContext = createContext<I18nContextValue | null>(null);
