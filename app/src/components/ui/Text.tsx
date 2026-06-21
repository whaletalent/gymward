// app/src/components/ui/Text.tsx
// Text padrão do app: usa Barlow Condensed por padrão, escolhendo a variante de peso
// correta (RN não troca peso em fontes customizadas). Respeita fontFamily já definido
// (ex.: títulos em Bebas via theme.fonts.title).
import React from "react";
import { Text as RNText, StyleSheet, TextProps } from "react-native";
import { theme } from "../../theme";

function familyForWeight(weight?: string | number): string {
  switch (String(weight)) {
    case "500":
      return theme.fonts.bodyMedium;
    case "600":
      return theme.fonts.bodySemiBold;
    case "700":
    case "bold":
      return theme.fonts.bodyBold;
    case "800":
      return theme.fonts.bodyExtraBold;
    default:
      return theme.fonts.body; // 400 / normal / undefined
  }
}

export function Text({ style, ...props }: TextProps) {
  const flat = StyleSheet.flatten(style) || {};
  const fontFamily = flat.fontFamily ?? familyForWeight(flat.fontWeight);
  return <RNText style={[{ fontFamily }, style]} {...props} />;
}
