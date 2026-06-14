import React, { useEffect } from "react";
import { AppState } from "react-native";
import { Stack } from "expo-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useAuthStore } from "../stores/authStore";
import { initNotifications, syncStreakReminder } from "../services/notifications";
import { theme } from "../theme";

const queryClient = new QueryClient();

export default function RootLayout() {
  const bootstrap = useAuthStore((s) => s.bootstrap);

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

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: theme.colors.background },
          }}
        />
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
