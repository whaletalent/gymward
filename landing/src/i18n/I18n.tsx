// Tiny i18n layer: a typed dictionary per locale, a context, and document metadata kept in sync.
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { en, type Dict } from "./en";
import { ptBR } from "./pt-BR";
import {
  DEFAULT_LOCALE,
  resolveLocale,
  storeLocale,
  type Locale,
} from "./locale";

export const DICTS: Record<Locale, Dict> = { en, "pt-BR": ptBR };

/** Locale-aware number: 62.5 → "62.5" / "62,5", 1860 → "1,860" / "1.860". */
export function formatNumber(
  locale: Locale,
  value: number,
  opts?: Intl.NumberFormatOptions,
): string {
  return new Intl.NumberFormat(locale, opts).format(value);
}

export type I18n = {
  locale: Locale;
  t: Dict;
  setLocale: (locale: Locale) => void;
  /** formatNumber bound to the current locale. */
  num: (value: number, opts?: Intl.NumberFormatOptions) => string;
};

function makeI18n(locale: Locale, setLocale: (l: Locale) => void): I18n {
  return {
    locale,
    t: DICTS[locale],
    setLocale,
    num: (value, opts) => formatNumber(locale, value, opts),
  };
}

// Without a provider (isolated component tests) components render in the default locale.
const I18nContext = createContext<I18n>(makeI18n(DEFAULT_LOCALE, () => {}));

export const useI18n = () => useContext(I18nContext);

function setMeta(selector: string, content: string) {
  document.head.querySelector(selector)?.setAttribute("content", content);
}

/** <html lang>, <title>, description and og tags for the given locale. */
export function applyDocumentLocale(locale: Locale) {
  const { meta } = DICTS[locale];
  document.documentElement.lang = locale;
  document.title = meta.title;
  setMeta('meta[name="description"]', meta.description);
  setMeta('meta[property="og:title"]', meta.ogTitle);
  setMeta('meta[property="og:description"]', meta.ogDescription);
  setMeta('meta[property="og:locale"]', locale === "pt-BR" ? "pt_BR" : "en_US");
  document.getElementById("boot")?.setAttribute("aria-label", meta.loading);
}

/** A manual choice beats ?lang=: drop the param so a reload keeps what the visitor picked. */
function dropLangQuery() {
  try {
    const url = new URL(window.location.href);
    if (!url.searchParams.has("lang")) return;
    url.searchParams.delete("lang");
    window.history.replaceState(window.history.state, "", url);
  } catch {
    /* non-standard location (sandboxed preview): nothing to drop */
  }
}

export function I18nProvider({
  children,
  initialLocale,
}: {
  children: ReactNode;
  /** Fixed starting locale (tests); detected from query / storage / browser otherwise. */
  initialLocale?: Locale;
}) {
  const [locale, setLocaleState] = useState<Locale>(
    () => initialLocale ?? resolveLocale(),
  );

  const setLocale = useCallback((next: Locale) => {
    storeLocale(next);
    dropLangQuery();
    setLocaleState(next);
  }, []);

  useEffect(() => applyDocumentLocale(locale), [locale]);

  const value = useMemo(() => makeI18n(locale, setLocale), [locale, setLocale]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
