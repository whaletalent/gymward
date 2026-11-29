// i18n bootstrap. Import this module once, before any screen renders (the root layout does).
// The app speaks English and Brazilian Portuguese: the device locale picks one (any pt* → pt-BR,
// anything else → English) and the user can override it in the profile (see ./language).
import "intl-pluralrules"; // Hermes has no Intl.PluralRules; i18next needs it for _one/_other.
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { getLocales } from "expo-localization";
import { defaultNS, namespaces, resources } from "./resources";

export const LANGUAGES = ["en", "pt-BR"] as const;
export type AppLanguage = (typeof LANGUAGES)[number];

/** Language the device asks for: any Portuguese variant → pt-BR, everything else → English. */
export function deviceLanguage(): AppLanguage {
  const primary = getLocales()[0];
  const code = (
    primary?.languageCode ??
    primary?.languageTag ??
    ""
  ).toLowerCase();
  return code.startsWith("pt") ? "pt-BR" : "en";
}

i18n.use(initReactI18next).init({
  resources,
  lng: deviceLanguage(),
  fallbackLng: "en",
  supportedLngs: [...LANGUAGES],
  load: "currentOnly",
  ns: namespaces,
  defaultNS,
  interpolation: { escapeValue: false }, // React already escapes
  returnNull: false,
  initAsync: false, // resources are bundled: ready synchronously, before the first render
});

/** Active app language (always one of LANGUAGES). */
export function currentLanguage(): AppLanguage {
  return i18n.language === "pt-BR" ? "pt-BR" : "en";
}

export default i18n;
