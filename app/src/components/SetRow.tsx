import React from "react";
import { View, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Text } from "./ui/Text";
import { theme } from "../theme";

interface SetRowProps {
  setNumber: number;
  targetReps: number;
  targetWeight: number;
  actualReps: number | null;
  actualWeight: number | null;
  completed: boolean;
  onChangeReps: (reps: number | null) => void;
  onChangeWeight: (weight: number | null) => void;
  onComplete: () => void;
}

export function SetRow({
  setNumber, targetReps, targetWeight, actualReps, actualWeight, completed,
  onChangeReps, onChangeWeight, onComplete,
}: SetRowProps) {
  return (
    <View style={[styles.row, completed && styles.rowCompleted]}>
      <View style={styles.setNum}>
        <Text style={[styles.setNumText, completed && styles.completedText]}>S{setNumber}</Text>
      </View>

      <TextInput
        style={[styles.input, completed && styles.inputCompleted]}
        value={actualWeight?.toString() || ""}
        onChangeText={(t) => onChangeWeight(t ? Number(t) || 0 : null)}
        placeholder={targetWeight > 0 ? targetWeight.toString() : "kg"}
        placeholderTextColor={theme.colors.textMuted}
        keyboardType="numeric"
        editable={!completed}
      />

      <Text style={styles.separator}>×</Text>

      <TextInput
        style={[styles.input, completed && styles.inputCompleted]}
        value={actualReps?.toString() || ""}
        onChangeText={(t) => onChangeReps(t ? Number(t) || 0 : null)}
        placeholder={targetReps.toString()}
        placeholderTextColor={theme.colors.textMuted}
        keyboardType="numeric"
        editable={!completed}
      />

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
    paddingVertical: theme.spacing.sm, paddingHorizontal: theme.spacing.sm,
    backgroundColor: theme.colors.surface, borderRadius: theme.borderRadius.sm,
    marginBottom: theme.spacing.xs,
  },
  rowCompleted: { backgroundColor: theme.colors.card, opacity: 0.7 },
  setNum: { width: 32 },
  setNumText: { color: theme.colors.primary, fontSize: theme.fontSize.sm, fontWeight: theme.fontWeight.bold },
  completedText: { color: theme.colors.secondary },
  input: {
    backgroundColor: theme.colors.surfaceLight, color: theme.colors.text,
    fontSize: theme.fontSize.lg, fontWeight: theme.fontWeight.bold,
    textAlign: "center", width: 64, paddingVertical: 8,
    borderRadius: theme.borderRadius.sm,
  },
  inputCompleted: { color: theme.colors.textMuted },
  separator: { color: theme.colors.textMuted, fontSize: theme.fontSize.lg },
  checkBtn: {
    width: 36, height: 36, borderRadius: 18, borderWidth: 2,
    borderColor: theme.colors.primary, alignItems: "center", justifyContent: "center",
    marginLeft: "auto",
  },
  checkBtnCompleted: { backgroundColor: theme.colors.secondary, borderColor: theme.colors.secondary },
  checkTextCompleted: { color: theme.colors.onAccent },
  checkText: { color: theme.colors.text, fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold },
});
