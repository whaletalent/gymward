// Locale detection for the landing. Order: ?lang= query → saved choice → browser languages → English.
// The inline boot script in index.html mirrors resolveLocale() so <html lang> is right before first paint;
// keep the two in sync.

export const LOCALES = ["en", "pt-BR"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";
export const STORAGE_KEY = "gymward.lang";

/** Maps any language tag (or our short query values) to a supported locale; null when it matches none. */
export function matchLocale(tag: string | null | undefined): Locale | null {
  if (!tag) return null;
  const t = tag.trim().toLowerCase();
  if (t === "pt" || t.startsWith("pt-") || t.startsWith("pt_")) return "pt-BR";
  if (t === "en" || t.startsWith("en-") || t.startsWith("en_")) return "en";
  return null;
}

/** Browser preference: Portuguese anywhere in the list (pt, pt-BR, pt-PT…) → pt-BR, otherwise English. */
export function detectLocale(languages: readonly string[] | undefined): Locale {
  return (languages ?? []).some((lang) => matchLocale(lang) === "pt-BR")
    ? "pt-BR"
    : DEFAULT_LOCALE;
}

export function readStoredLocale(): Locale | null {
  try {
    return matchLocale(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return null; // storage blocked (private mode, sandboxed iframe)
  }
}

export function storeLocale(locale: Locale): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    /* storage blocked: the choice lasts for this page view only */
  }
}

export function queryLocale(search: string): Locale | null {
  try {
    return matchLocale(new URLSearchParams(search).get("lang"));
  } catch {
    return null;
  }
}

function browserLanguages(): readonly string[] {
  if (typeof navigator === "undefined") return [];
  if (navigator.languages?.length) return navigator.languages;
  return navigator.language ? [navigator.language] : [];
}

export function resolveLocale(): Locale {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  return (
    queryLocale(window.location.search) ??
    readStoredLocale() ??
    detectLocale(browserLanguages())
  );
}
