import React from "react";
import { StyleSheet } from "react-native";
import Animated from "react-native-reanimated";
import { Text } from "./Text";
import { PressableScale } from "./PressableScale";
import { theme } from "../../theme";
import { DUR } from "../../theme/motion";

interface ChipProps {
  label: string;
  selected?: boolean;
  tone?: "neutral" | "blue";
  onPress?: () => void;
}

export function Chip({ label, selected, tone = "neutral", onPress }: ChipProps) {
  const c = theme.colors;
  const blue = tone === "blue";
  const bg = selected ? c.text : "transparent";
  const border = selected ? c.text : blue ? c.blue : c.borderStrong;
  const color = selected ? c.onAccent : blue ? "#B7BBFA" : c.chipText;

  return (
    <PressableScale haptic="select" onPress={onPress} accessibilityRole="button" accessibilityState={{ selected: !!selected }}>
      <Animated.View
        style={{
          ...styles.chip,
          ...{
            backgroundColor: bg,
            borderColor: border,
            transitionProperty: ["backgroundColor", "borderColor"],
            transitionDuration: `${DUR.state}ms`,
            transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
          },
        }}
      >
        <Text style={{ color, fontSize: 13.5, fontWeight: selected ? "700" : "400" }}>{label}</Text>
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
