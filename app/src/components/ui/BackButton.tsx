// app/src/components/ui/BackButton.tsx
// Botão "Voltar" circular (44px) das telas sem header nativo. Volta na pilha ou, sem histórico
// (ex.: aberto por deep link), substitui pela rota `fallback`.
import React from "react";
import { StyleSheet, StyleProp, ViewStyle } from "react-native";
import { router, Href } from "expo-router";
import { theme } from "../../theme";
import { PressableScale } from "./PressableScale";
import { Icon } from "./Icon";

interface BackButtonProps {
  fallback: Href;
  style?: StyleProp<ViewStyle>;
}

export function BackButton({ fallback, style }: BackButtonProps) {
  return (
    <PressableScale
      style={[styles.back, style]}
      onPress={() =>
        router.canGoBack() ? router.back() : router.replace(fallback)
      }
      accessibilityRole="button"
      accessibilityLabel="Voltar"
    >
      <Icon
        name="chevron-left"
        size={20}
        color={theme.colors.text}
        strokeWidth={2}
      />
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  back: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
});
