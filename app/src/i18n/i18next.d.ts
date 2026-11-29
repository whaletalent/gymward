// Typed translation keys: t("…") only accepts keys that exist in the English resources.
import "i18next";
import type { resources, defaultNS } from "./resources";

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: typeof defaultNS;
    resources: (typeof resources)["en"];
  }
}
