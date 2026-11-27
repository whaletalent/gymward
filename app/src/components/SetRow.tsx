// app/src/components/SetRow.tsx
// Linha da tabela "Série | Peso | Reps" na folha clara da sessão (Session.dc.html).
// Série pendente: campos editáveis com o alvo como placeholder fantasma ("✓ vazio aceita o alvo").
// Série concluída: valores estáticos sobre o verde; tocar o ✓ de novo desfaz a série.
// Peso aceita decimal ("62,5"/"62.5"): o texto cru fica no campo enquanto digita.
import React, { useEffect, useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import Animated from "react-native-reanimated";
import { Text } from "./ui/Text";
import { SetCheck, setRowColors } from "./session/SetCheck";
import { theme } from "../theme";
import { COLOR_TRANSITION } from "../theme/motion";
import { formatWeight, parseWeightInput } from "../utils/weightInput";

interface SetRowProps {
  setNumber: number;
  targetReps: number;
  targetWeight: number;
  actualReps: number | null;
  actualWeight: number | null;
  completed: boolean;
  /** Primeira série pendente do exercício: linha branca com campos destacados. */
  current: boolean;
  onChangeReps: (reps: number | null) => void;
  onChangeWeight: (weight: number | null) => void;
  onComplete: () => void;
  onUndo: () => void;
}

export function SetRow({
  setNumber, targetReps, targetWeight, actualReps, actualWeight, completed, current,
  onChangeReps, onChangeWeight, onComplete, onUndo,
}: SetRowProps) {
  const [weightText, setWeightText] = useState(() => formatWeight(actualWeight));
  // Valor mudou por fora (ex.: desfazer restaura o digitado) — reflete no campo se o texto não bate.
  useEffect(() => {
    setWeightText((t) => (parseWeightInput(t) === actualWeight ? t : formatWeight(actualWeight)));
  }, [actualWeight]);

  const onWeightText = (t: string) => {
    setWeightText(t);
    // Texto válido (ou vazio) já vai para o store; inválido não mexe no valor gravado.
    if (!t.trim()) onChangeWeight(null);
    else {
      const n = parseWeightInput(t);
      if (n != null) onChangeWeight(n);
    }
  };
  // Blur/submit: confirma o número e normaliza o texto ("62." → "62"; inválido volta ao valor atual).
  const commitWeight = () => {
    const n = weightText.trim() ? parseWeightInput(weightText) : null;
    const next = weightText.trim() && n == null ? actualWeight : n;
    if (next !== actualWeight) onChangeWeight(next);
    setWeightText(formatWeight(next));
  };

  const colors = setRowColors(completed, current);
  const fieldStyle = [
    styles.input,
    current ? styles.inputCurrent : null,
    { color: colors.text },
  ];
  const ghost = current ? theme.colors.sheetGhost : theme.colors.sheetMuted;

  return (
    <Animated.View
      style={[
        styles.row,
        { backgroundColor: colors.backgroundColor, borderColor: colors.borderColor },
        COLOR_TRANSITION,
      ]}
    >
      <Text variant="display" style={[styles.label, { color: colors.text }]}>S{setNumber}</Text>

      {completed ? (
        <>
          <Text variant="display" tabular style={[styles.value, { color: colors.text }]} numberOfLines={1}>
            {actualWeight ? `${formatWeight(actualWeight)} kg` : "—"}
          </Text>
          <Text style={[styles.times, { color: colors.text }]}>×</Text>
          <Text variant="display" tabular style={[styles.value, { color: colors.text }]} numberOfLines={1}>
            {actualReps ?? targetReps}
          </Text>
        </>
      ) : (
        <>
          <TextInput
            style={fieldStyle}
            value={weightText}
            onChangeText={onWeightText}
            onBlur={commitWeight}
            onSubmitEditing={commitWeight}
            placeholder={targetWeight > 0 ? (current ? formatWeight(targetWeight) : `${formatWeight(targetWeight)} kg`) : "kg"}
            placeholderTextColor={ghost}
            keyboardType="decimal-pad"
            accessibilityLabel={`Peso da série ${setNumber}`}
          />
          <Text style={[styles.times, { color: colors.text }]}>×</Text>
          <TextInput
            style={fieldStyle}
            value={actualReps?.toString() || ""}
            onChangeText={(t) => onChangeReps(t ? Number(t) || 0 : null)}
            placeholder={targetReps.toString()}
            placeholderTextColor={ghost}
            keyboardType="numeric"
            accessibilityLabel={`Repetições da série ${setNumber}`}
          />
        </>
      )}

      <View style={styles.checkCol}>
        <SetCheck
          completed={completed}
          current={current}
          onPress={() => {
            if (completed) return onUndo();
            commitWeight();
            onComplete();
          }}
          accessibilityLabel={completed ? `Desfazer série ${setNumber}` : `Concluir série ${setNumber}`}
        />
      </View>
    </Animated.View>
  );
}

// Grade da prancha: 40px | 1fr | 16px | 1fr | 48px, gap 8 — o cabeçalho da sessão usa as mesmas larguras.
export const SET_GRID = { label: 40, times: 16, check: 48, gap: 8 } as const;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: SET_GRID.gap,
    borderRadius: 20,
    borderWidth: 2,
    paddingVertical: 4,
    paddingLeft: 10,
    paddingRight: 2,
  },
  label: { width: SET_GRID.label, fontSize: 16, fontWeight: "700" },
  value: { flex: 1, minWidth: 0, fontSize: 18, fontWeight: "700" },
  times: { width: SET_GRID.times, textAlign: "center", fontSize: 16 },
  input: {
    flex: 1,
    minWidth: 0,
    height: 40,
    paddingVertical: 0,
    paddingHorizontal: 0,
    borderRadius: 12,
    fontFamily: theme.fonts.display700,
    fontSize: 18,
    fontVariant: ["tabular-nums"],
  },
  inputCurrent: { backgroundColor: theme.colors.sheetField, paddingHorizontal: 10 },
  checkCol: { width: SET_GRID.check, alignItems: "center" },
});
