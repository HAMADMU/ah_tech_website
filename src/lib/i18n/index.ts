import { en, type Dictionary } from "./en";
import { ar } from "./ar";

export type Locale = "en" | "ar";
export const locales: Locale[] = ["en", "ar"];
export const defaultLocale: Locale = "en";

const dictionaries: Record<Locale, Dictionary> = { en, ar };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export const htmlLang: Record<Locale, string> = { en: "en-GB", ar: "ar" };
export const dirOf = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");

/** English lives at the root (/services); Arabic under /ar (/ar/services). */
export function localePath(locale: Locale, path: string) {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === "en") return clean;
  return clean === "/" ? "/ar" : `/ar${clean}`;
}

/** Turns /ar/services into /services, and leaves English paths as they are. */
export function stripLocale(pathname: string) {
  if (pathname === "/ar") return "/";
  if (pathname.startsWith("/ar/")) return pathname.slice(3);
  return pathname;
}

export function localeFromPath(pathname: string): Locale {
  return pathname === "/ar" || pathname.startsWith("/ar/") ? "ar" : "en";
}

export type { Dictionary };
