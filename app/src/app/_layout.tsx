import React, { useEffect } from "react";
import { AppState } from "react-native";
import { Stack } from "expo-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useAuthStore } from "../stores/authStore";
import { initNotifications, syncStreakReminder } from "../services/notifications";
import { listenForPushTaps } from "../services/pushService";
import { theme } from "../theme";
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

export default function RootLayout() {
  const bootstrap = useAuthStore((s) => s.bootstrap);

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

  useEffect(() => {
    bootstrap();
  }, []);

  useEffect(() => {
    initNotifications();
    syncStreakReminder();
    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") syncStreakReminder();
    });
    return () => sub.remove();
  }, []);

  // Push taps (and the tap that launched the app) navigate, so wait until the Stack is mounted.
  const ready = fontsLoaded || !!fontError;
  useEffect(() => {
    if (!ready) return;
    return listenForPushTaps();
  }, [ready]);

  // Segura a render até as fontes carregarem; se falhar, segue com a fonte do sistema (sem travar).
  if (!fontsLoaded && !fontError) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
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
    </GestureHandlerRootView>
  );
}
