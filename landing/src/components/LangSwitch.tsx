// EN / PT toggle in the header. The choice is saved (localStorage) and beats browser detection.
import { useI18n } from "../i18n/I18n";
import type { Locale } from "../i18n/locale";

const OPTIONS: { locale: Locale; short: string; key: "en" | "pt" }[] = [
  { locale: "en", short: "EN", key: "en" },
  { locale: "pt-BR", short: "PT", key: "pt" },
];

export function LangSwitch() {
  const { locale, setLocale, t } = useI18n();
  return (
    <div className="lang-switch" role="group" aria-label={t.lang.groupLabel}>
      {OPTIONS.map((o) => (
        <button
          key={o.locale}
          type="button"
          className="lang-switch__btn"
          lang={o.locale}
          aria-label={t.lang[o.key]}
          aria-pressed={locale === o.locale}
          onClick={() => setLocale(o.locale)}
        >
          {o.short}
        </button>
      ))}
    </div>
  );
}
