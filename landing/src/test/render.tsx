// render() inside an I18nProvider pinned to one locale, so assertions don't depend on the test machine.
import type { ReactElement } from "react";
import { render } from "@testing-library/react";
import { I18nProvider } from "../i18n/I18n";
import type { Locale } from "../i18n/locale";

export function renderIn(locale: Locale, ui: ReactElement) {
  return render(ui, {
    wrapper: ({ children }) => (
      <I18nProvider initialLocale={locale}>{children}</I18nProvider>
    ),
  });
}
