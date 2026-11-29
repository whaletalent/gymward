import React from "react";
import { StyleSheet, View } from "react-native";
import Animated from "react-native-reanimated";
import { Text } from "./Text";
import { PressableScale } from "./PressableScale";
import { theme } from "../../theme";
import { COLOR_TRANSITION, TEXT_COLOR_TRANSITION } from "../../theme/motion";

interface ChipProps {
  label: string;
  selected?: boolean;
  tone?: "neutral" | "blue";
  accent?: string;
  size?: "sm" | "md";
  onPress?: () => void;
}

// Pesos do rótulo por tamanho, como nas pranchas: sm (AddExercises) 700 ligado / 400 desligado;
// md (Assessment) 600 nos dois estados.
const WEIGHT = {
  sm: { on: "700", off: "400" },
  md: { on: "600", off: "600" },
} as const;

const FONT = {
  "400": theme.fonts.body,
  "600": theme.fonts.bodySemiBold,
  "700": theme.fonts.bodyBold,
} as const;

export function Chip({
  label,
  selected,
  tone = "neutral",
  accent,
  size = "sm",
  onPress,
}: ChipProps) {
  const c = theme.colors;
  const md = size === "md";
  const blue = tone === "blue";
  const fill = accent ?? c.text;
  const bg = selected ? fill : c.textClear;
  const border = selected ? fill : blue ? c.blue : c.borderStrong;
  const color = selected ? c.onAccent : blue ? c.blueLabel : c.chipText;
  const w = WEIGHT[size];
  const fontSize = md ? 14 : 13.5;
  // Quando os pesos diferem, uma cópia invisível no peso mais largo fixa a largura: alternar não empurra
  // os vizinhos. O rótulo visível fica centrado por cima dela.
  const reserve = w.on !== w.off;

  return (
    <PressableScale
      haptic="select"
      hitSlop={{ top: 5, bottom: 5, left: 4, right: 4 }}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: !!selected }}
    >
      <Animated.View
        style={[
          styles.chip,
          {
            backgroundColor: bg,
            borderColor: border,
            height: md ? 36 : 34,
          },
          COLOR_TRANSITION,
        ]}
      >
        {reserve ? (
          <Text
            style={[styles.ghost, { fontSize, fontWeight: w.on }]}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          >
            {label}
          </Text>
        ) : null}
        <View style={reserve ? styles.labelOverlay : null} pointerEvents="none">
          {/* Cor do rótulo com a mesma transição (duração/curva) do fundo: mudam juntos. */}
          <Animated.Text
            style={[
              { color, fontSize, fontFamily: FONT[selected ? w.on : w.off] },
              TEXT_COLOR_TRANSITION,
            ]}
          >
            {label}
          </Animated.Text>
        </View>
      </Animated.View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  chip: {
    height: 34,
    paddingHorizontal: 13,
    borderRadius: theme.radius.pill,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  ghost: { opacity: 0 },
  labelOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
  },
});
