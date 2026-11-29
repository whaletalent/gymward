// The user's language choice: "system" follows the device; "en"/"pt-BR" pin it.
// Persisted in AsyncStorage; changing it switches i18next at once (every useTranslation re-renders).
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import i18n, { AppLanguage, deviceLanguage } from "./index";

export type LanguagePreference = "system" | AppLanguage;

const STORAGE_KEY = "languagePreference";

function resolve(pref: LanguagePreference): AppLanguage {
  return pref === "system" ? deviceLanguage() : pref;
}

function apply(pref: LanguagePreference) {
  const lng = resolve(pref);
  if (i18n.language !== lng) i18n.changeLanguage(lng);
}

interface LanguageState {
  preference: LanguagePreference;
  setPreference: (pref: LanguagePreference) => Promise<void>;
}

export const useLanguageStore = create<LanguageState>((set) => ({
  preference: "system",
  setPreference: async (pref) => {
    set({ preference: pref });
    apply(pref);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, pref);
    } catch (e) {
      console.warn("[i18n] could not save language", e);
    }
  },
}));

function isPreference(v: unknown): v is LanguagePreference {
  return v === "system" || v === "en" || v === "pt-BR";
}

/** Reads the saved choice and applies it. Call once at startup (before hiding the splash). */
export async function loadLanguagePreference(): Promise<void> {
  try {
    const saved = await AsyncStorage.getItem(STORAGE_KEY);
    if (isPreference(saved)) {
      useLanguageStore.setState({ preference: saved });
      apply(saved);
    }
  } catch (e) {
    console.warn("[i18n] could not read language", e);
  }
}

/** Re-reads the device language when following the system (e.g. app back in the foreground). */
export function refreshSystemLanguage(): void {
  const { preference } = useLanguageStore.getState();
  if (preference === "system") apply(preference);
}
