// app/src/components/ui/Text.tsx
// Text padrão do app: usa Barlow por padrão (variant="display" usa Oxanium), escolhendo a variante de peso
// correta (RN não troca peso em fontes customizadas). Respeita fontFamily já definido
// (ex.: theme.fonts.title).
import React from "react";
import { Text as RNText, StyleSheet, TextProps } from "react-native";
import { theme } from "../../theme";

type Variant = "body" | "display";

function familyForWeight(
  weight: string | number | undefined,
  variant: Variant,
): string {
  const w = String(weight);
  if (variant === "display") {
    switch (w) {
      case "400":
      case "normal":
      case "500":
        return theme.fonts.display500;
      case "600":
        return theme.fonts.display600;
      case "800":
        return theme.fonts.display800;
      default:
        return theme.fonts.display700; // 700 / bold / default
    }
  }
  switch (w) {
    case "500":
      return theme.fonts.bodyMedium;
    case "600":
      return theme.fonts.bodySemiBold;
    case "700":
    case "800":
    case "bold":
      return theme.fonts.bodyBold;
    default:
      return theme.fonts.body; // 400 / normal / undefined
  }
}

export function Text({
  style,
  variant = "body",
  tabular,
  ...props
}: TextProps & { variant?: Variant; tabular?: boolean }) {
  const flat = StyleSheet.flatten(style) || {};
  const fontFamily =
    flat.fontFamily ?? familyForWeight(flat.fontWeight, variant);
  // Fontes customizadas codificam o peso no nome da família. Manter o fontWeight da style
  // faz o Android tentar resolver um peso inexistente (ex.: Oxanium 900) e cair pro sistema —
  // por isso forçamos "normal" depois da style (que ainda fornece fontSize/cor).
  return (
    <RNText
      style={[
        style,
        { fontFamily, fontWeight: "normal" },
        tabular ? { fontVariant: ["tabular-nums"] } : null,
      ]}
      {...props}
    />
  );
}
