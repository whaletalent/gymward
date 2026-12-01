// Locale-aware formatting for numbers, weights and dates, always in the active app language.
// Inside components, call these from a component that uses useTranslation() (or useLanguage())
// so it re-renders when the language changes.
// Note: Hermes has Intl.NumberFormat/DateTimeFormat but not RelativeTimeFormat/ListFormat.
import i18n, { currentLanguage } from "./index";

export function formatNumber(
  value: number,
  options?: Intl.NumberFormatOptions,
): string {
  return new Intl.NumberFormat(currentLanguage(), options).format(value);
}

/** "1.234,5 kg" / "1,234.5 kg" — up to `maxFractionDigits` decimals (default 1). */
export function formatKg(value: number, maxFractionDigits = 1): string {
  return i18n.t("common:units.kg", {
    value: formatNumber(value, { maximumFractionDigits: maxFractionDigits }),
  });
}

/** Decimal separator of the active language ("," in pt-BR, "." in English). */
export function decimalSeparator(): string {
  return currentLanguage() === "pt-BR" ? "," : ".";
}

export function toUpper(text: string): string {
  return text.toLocaleUpperCase(currentLanguage());
}
