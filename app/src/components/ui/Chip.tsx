import React from "react";
import { StyleSheet } from "react-native";
import Animated from "react-native-reanimated";
import { Text } from "./Text";
import { PressableScale } from "./PressableScale";
import { theme } from "../../theme";
import { COLOR_TRANSITION } from "../../theme/motion";

interface ChipProps {
  label: string;
  selected?: boolean;
  tone?: "neutral" | "blue";
  accent?: string;
  size?: "sm" | "md";
  onPress?: () => void;
}

export function Chip({ label, selected, tone = "neutral", accent, size = "sm", onPress }: ChipProps) {
  const c = theme.colors;
  const md = size === "md";
  const blue = tone === "blue";
  const fill = accent ?? c.text;
  const bg = selected ? fill : "rgba(244,246,244,0)";
  const border = selected ? fill : blue ? c.blue : c.borderStrong;
  const color = selected ? c.onAccent : blue ? c.blueLabel : c.chipText;

  return (
    <PressableScale haptic="select" hitSlop={{ top: 5, bottom: 5, left: 4, right: 4 }} onPress={onPress} accessibilityRole="button" accessibilityState={{ selected: !!selected }}>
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
        <Text style={{ color, fontSize: md ? 14 : 13.5, fontWeight: selected ? "700" : md ? "600" : "400" }}>{label}</Text>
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
});
