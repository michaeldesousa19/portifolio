import { en } from "./en";
import { es } from "./es";
import { pt } from "./pt";
import type { Dictionary, Locale } from "./types";

export const locales: Locale[] = ["pt", "es", "en"];

export const localeLabels: Record<Locale, string> = {
  pt: "PT",
  es: "ES",
  en: "EN",
};

export const localeNames: Record<Locale, string> = {
  pt: "Português",
  es: "Español",
  en: "English",
};

export const dictionaries: Record<Locale, Dictionary> = { pt, es, en };

export const defaultLocale: Locale = "pt";

export function isLocale(value: string | null): value is Locale {
  return value === "pt" || value === "es" || value === "en";
}

export function detectLocale(): Locale {
  if (typeof window === "undefined") return defaultLocale;

  const saved = window.localStorage.getItem("mds-lang");
  if (isLocale(saved)) return saved;

  const language = window.navigator.language.toLowerCase();
  if (language.startsWith("pt")) return "pt";
  if (language.startsWith("es")) return "es";
  if (language.startsWith("en")) return "en";
  return defaultLocale;
}

export type { Dictionary, Locale } from "./types";
