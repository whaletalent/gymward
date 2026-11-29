import { useTranslation } from "react-i18next";
import type { AppLanguage } from "./index";

/** Active language; re-renders the caller when it changes (for format.ts helpers without t()). */
export function useLanguage(): AppLanguage {
  const { i18n } = useTranslation();
  return i18n.language === "pt-BR" ? "pt-BR" : "en";
}
