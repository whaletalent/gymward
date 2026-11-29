import React from "react";
import { StyleSheet, View } from "react-native";
import { Text } from "../ui/Text";
import { PressableScale } from "../ui/PressableScale";
import { theme } from "../../theme";
import { useTranslation } from "react-i18next";

interface StepperProps {
  value: number;
  onChange: (v: number) => void;
  label: string;
  step?: number;
  min?: number;
  max?: number;
  unit?: string;
}

// Tile do editor: rótulo + botões circulares 44px (−/+) com háptico de seleção e valor tabular.
export function Stepper({
  value,
  onChange,
  label,
  step = 1,
  min = 1,
  max,
  unit,
}: StepperProps) {
  const { t } = useTranslation(["workouts", "common"]);
  const atMin = value <= min;
  const atMax = max != null && value >= max;
  const dec = () => {
    if (!atMin) onChange(Math.max(min, value - step));
  };
  const inc = () => {
    if (!atMax)
      onChange(max != null ? Math.min(max, value + step) : value + step);
  };
  return (
    <View style={styles.tile}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.row}>
        <PressableScale
          haptic="select"
          onPress={dec}
          disabled={atMin}
          style={[styles.btn, styles.btnDark, atMin && styles.btnLimit]}
          accessibilityRole="button"
          accessibilityLabel={t("stepper.decrease", {
            label: label.toLowerCase(),
          })}
        >
          <Text
            variant="display"
            style={[styles.btnText, { color: theme.colors.text }]}
          >
            −
          </Text>
        </PressableScale>
        <Text
          variant="display"
          tabular
          style={styles.value}
          accessibilityLiveRegion="polite"
        >
          {value}
          {unit ? <Text style={styles.unit}>{unit}</Text> : null}
        </Text>
        <PressableScale
          haptic="select"
          onPress={inc}
          disabled={atMax}
          style={[styles.btn, styles.btnGreen, atMax && styles.btnLimit]}
          accessibilityRole="button"
          accessibilityLabel={t("stepper.increase", {
            label: label.toLowerCase(),
          })}
        >
          <Text
            variant="display"
            style={[styles.btnText, { color: theme.colors.onAccent }]}
          >
            +
          </Text>
        </PressableScale>
      </View>
    </View>
  );
}

export const tileStyles = StyleSheet.create({
  tile: {
    flexBasis: "48%",
    flexGrow: 1,
    backgroundColor: theme.colors.elevated,
    borderRadius: 18,
    paddingTop: 8,
    paddingBottom: 6,
    paddingLeft: 12,
    paddingRight: 8,
    gap: 2,
  },
  label: { fontSize: 12, fontWeight: "600", color: theme.colors.textSecondary },
});

const styles = StyleSheet.create({
  ...tileStyles,
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  btn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  btnLimit: { opacity: 0.4 },
  btnDark: { backgroundColor: theme.colors.ground },
  btnGreen: { backgroundColor: theme.colors.green },
  btnText: { fontSize: 20, fontWeight: "700", lineHeight: 24 },
  value: { fontSize: 20, fontWeight: "700", color: theme.colors.text },
  unit: { fontSize: 12, color: theme.colors.textSecondary },
});
