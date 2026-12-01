import i18n from "../i18n"; // first: translations must be ready before any module renders text
import React, { useEffect, useState } from "react";
import { AppState } from "react-native";
import { Stack } from "expo-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useAuthStore } from "../stores/authStore";
import {
  initNotifications,
  syncStreakReminder,
} from "../services/notifications";
import { listenForPushTaps, refreshPushLocale } from "../services/pushService";
import {
  loadLanguagePreference,
  refreshSystemLanguage,
} from "../i18n/language";
import { theme } from "../theme";
import * as SplashScreen from "expo-splash-screen";
import { AnimatedSplash } from "../components/AnimatedSplash";
import { useFonts } from "expo-font";
import {
  Oxanium_500Medium,
  Oxanium_600SemiBold,
  Oxanium_700Bold,
  Oxanium_800ExtraBold,
} from "@expo-google-fonts/oxanium";
import {
  Barlow_400Regular,
  Barlow_500Medium,
  Barlow_600SemiBold,
  Barlow_700Bold,
} from "@expo-google-fonts/barlow";

const queryClient = new QueryClient();

// Keep the (blank) native splash until the animated overlay has laid out.
SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const bootstrap = useAuthStore((s) => s.bootstrap);
  const authLoading = useAuthStore((s) => s.isLoading);
  const [splashDone, setSplashDone] = useState(false);
  const [languageLoaded, setLanguageLoaded] = useState(false);

  const [fontsLoaded, fontError] = useFonts({
    Oxanium_500Medium,
    Oxanium_600SemiBold,
    Oxanium_700Bold,
    Oxanium_800ExtraBold,
    Barlow_400Regular,
    Barlow_500Medium,
    Barlow_600SemiBold,
    Barlow_700Bold,
  });

  // The cache keys carry no user id: drop everything when the signed-in user changes (logout,
  // or another account on the same device), or the next user sees the previous one's data.
  useEffect(
    () =>
      useAuthStore.subscribe((state, prev) => {
        if (state.user?.id !== prev.user?.id) queryClient.clear();
      }),
    [],
  );

  useEffect(() => {
    bootstrap();
    loadLanguagePreference().finally(() => setLanguageLoaded(true));
  }, []);

  // Language switch: refetch server data that comes back localized (exercise names), reschedule
  // the local reminder in the new language and tell the server which language to push in.
  useEffect(() => {
    const onChange = () => {
      queryClient.invalidateQueries();
      syncStreakReminder().catch(() => {});
      refreshPushLocale();
    };
    i18n.on("languageChanged", onChange);
    return () => i18n.off("languageChanged", onChange);
  }, []);

  useEffect(() => {
    // Fire-and-forget, so catch here: offline they reject and would surface as unhandled rejections.
    initNotifications().catch(() => {});
    syncStreakReminder().catch(() => {});
    const sub = AppState.addEventListener("change", (state) => {
      if (state !== "active") return;
      refreshSystemLanguage();
      syncStreakReminder().catch(() => {});
    });
    return () => sub.remove();
  }, []);

  // Push taps (and the tap that launched the app) navigate, so wait until the Stack is mounted.
  const ready = fontsLoaded || !!fontError;
  useEffect(() => {
    if (!ready) return;
    return listenForPushTaps();
  }, [ready]);

  // The splash overlay covers the app until fonts and the auth bootstrap are done.
  const appReady = ready && !authLoading && languageLoaded;

  return (
    <GestureHandlerRootView
      style={{ flex: 1, backgroundColor: theme.colors.ground }}
    >
      {/* Hold rendering until the fonts load; if they fail, carry on with the system font. */}
      {ready && (
        <SafeAreaProvider>
          <QueryClientProvider client={queryClient}>
            <StatusBar style="light" />
            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: theme.colors.ground },
                headerTitleStyle: { fontFamily: theme.fonts.display700 },
              }}
            />
          </QueryClientProvider>
        </SafeAreaProvider>
      )}
      {!splashDone && (
        <AnimatedSplash ready={appReady} onFinish={() => setSplashDone(true)} />
      )}
    </GestureHandlerRootView>
  );
}
