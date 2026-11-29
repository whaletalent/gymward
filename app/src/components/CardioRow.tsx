// app/src/components/CardioRow.tsx
// Linha única de cardio (duração em minutos + ✓) na folha clara da sessão — mesma linguagem da SetRow.
// Tocar o ✓ de novo desfaz.
import React from "react";
import { View, TextInput, StyleSheet } from "react-native";
import Animated from "react-native-reanimated";
import { Text } from "./ui/Text";
import { SetCheck, setRowColors } from "./session/SetCheck";
import { theme } from "../theme";
import { COLOR_TRANSITION } from "../theme/motion";
import { useTranslation } from "react-i18next";

interface CardioRowProps {
  targetDurationMin: number;
  actualDurationMin: number | null;
  completed: boolean;
  onChangeDuration: (minutes: number | null) => void;
  onComplete: () => void;
  onUndo: () => void;
}

export function CardioRow({
  targetDurationMin,
  actualDurationMin,
  completed,
  onChangeDuration,
  onComplete,
  onUndo,
}: CardioRowProps) {
  const { t } = useTranslation("session");
  // Cardio tem um único "set": enquanto pendente ele é sempre a linha atual.
  const colors = setRowColors(completed, true);

  return (
    <Animated.View
      style={[
        styles.row,
        {
          backgroundColor: colors.backgroundColor,
          borderColor: colors.borderColor,
        },
        COLOR_TRANSITION,
      ]}
    >
      <Text variant="display" style={[styles.label, { color: colors.text }]}>
        {t("cardioRow.duration")}
      </Text>

      {completed ? (
        <Text
          variant="display"
          tabular
          style={[styles.value, { color: colors.text }]}
          numberOfLines={1}
        >
          {actualDurationMin ?? targetDurationMin}
        </Text>
      ) : (
        <TextInput
          style={[styles.input, { color: colors.text }]}
          value={actualDurationMin?.toString() || ""}
          onChangeText={(v) => onChangeDuration(v ? Number(v) || 0 : null)}
          placeholder={targetDurationMin.toString()}
          placeholderTextColor={theme.colors.sheetGhost}
          keyboardType="numeric"
          accessibilityLabel={t("cardioRow.durationA11y")}
        />
      )}

      <Text style={[styles.unit, { color: colors.text }]}>
        {t("cardioRow.unit")}
      </Text>

      <View style={styles.checkCol}>
        <SetCheck
          completed={completed}
          current
          onPress={completed ? onUndo : onComplete}
          accessibilityLabel={
            completed ? t("cardioRow.undoA11y") : t("cardioRow.completeA11y")
          }
        />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderRadius: 20,
    borderWidth: 2,
    paddingVertical: 4,
    paddingLeft: 12,
    paddingRight: 2,
  },
  label: { fontSize: 16, fontWeight: "700", marginRight: 4 },
  value: { flex: 1, minWidth: 0, fontSize: 18, fontWeight: "700" },
  input: {
    flex: 1,
    minWidth: 0,
    height: 40,
    paddingVertical: 0,
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: theme.colors.sheetField,
    fontFamily: theme.fonts.display700,
    fontSize: 18,
    fontVariant: ["tabular-nums"],
  },
  unit: { fontSize: 15, fontWeight: "600" },
  checkCol: { width: 48, alignItems: "center" },
});
