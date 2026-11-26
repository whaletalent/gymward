import React from "react";
import { View, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Text } from "./ui/Text";
import { theme } from "../theme";

interface CardioRowProps {
  targetDurationMin: number;
  actualDurationMin: number | null;
  completed: boolean;
  onChangeDuration: (minutes: number | null) => void;
  onComplete: () => void;
}

export function CardioRow({
  targetDurationMin, actualDurationMin, completed, onChangeDuration, onComplete,
}: CardioRowProps) {
  return (
    <View style={[styles.row, completed && styles.rowCompleted]}>
      <Text style={styles.label}>Duração</Text>

      <TextInput
        style={[styles.input, completed && styles.inputCompleted]}
        value={actualDurationMin?.toString() || ""}
        onChangeText={(t) => onChangeDuration(t ? Number(t) || 0 : null)}
        placeholder={targetDurationMin.toString()}
        placeholderTextColor={theme.colors.textMuted}
        keyboardType="numeric"
        editable={!completed}
      />

      <Text style={styles.unit}>min</Text>

      <TouchableOpacity
        style={[styles.checkBtn, completed && styles.checkBtnCompleted]}
        onPress={onComplete}
        disabled={completed}
      >
        <Text style={[styles.checkText, completed && styles.checkTextCompleted]}>{completed ? "✓" : "○"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row", alignItems: "center", gap: theme.spacing.sm,
    paddingVertical: theme.spacing.md, paddingHorizontal: theme.spacing.sm,
    backgroundColor: theme.colors.surface, borderRadius: theme.borderRadius.sm,
    marginBottom: theme.spacing.xs,
  },
  rowCompleted: { backgroundColor: theme.colors.card, opacity: 0.7 },
  label: { color: theme.colors.textSecondary, fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.semibold },
  input: {
    backgroundColor: theme.colors.surfaceLight, color: theme.colors.text,
    fontSize: theme.fontSize.lg, fontWeight: theme.fontWeight.bold,
    textAlign: "center", width: 72, paddingVertical: 8,
    borderRadius: theme.borderRadius.sm,
  },
  inputCompleted: { color: theme.colors.textMuted },
  unit: { color: theme.colors.textMuted, fontSize: theme.fontSize.md },
  checkBtn: {
    width: 36, height: 36, borderRadius: 18, borderWidth: 2,
    borderColor: theme.colors.primary, alignItems: "center", justifyContent: "center",
    marginLeft: "auto",
  },
  checkBtnCompleted: { backgroundColor: theme.colors.secondary, borderColor: theme.colors.secondary },
  checkTextCompleted: { color: theme.colors.onAccent },
  checkText: { color: theme.colors.text, fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold },
});
