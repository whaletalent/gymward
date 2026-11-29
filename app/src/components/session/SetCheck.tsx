// app/src/components/session/SetCheck.tsx
// Botão ✓ de uma série na tabela da sessão (folha clara). Ao concluir: fundo/borda cruzam via
// COLOR_TRANSITION e o ✓ "pula" como o Checkbox (opacidade + escala 0.6→1). Tocar o ✓ de uma série
// concluída a desfaz: o ✓ só some (opacidade), sem o pulo.
import React, { useEffect, useRef } from "react";
import { StyleSheet } from "react-native";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { Icon } from "../ui/Icon";
import { PressableScale } from "../ui/PressableScale";
import { theme } from "../../theme";
import { COLOR_TRANSITION, DUR, EASE_OUT } from "../../theme/motion";
import { select, success } from "../../utils/haptics";

interface SetCheckProps {
  completed: boolean;
  /** Linha atual (primeira série pendente): borda tinta em vez de cinza. */
  current: boolean;
  onPress: () => void;
  accessibilityLabel: string;
}

export function SetCheck({
  completed,
  current,
  onPress,
  accessibilityLabel,
}: SetCheckProps) {
  const c = theme.colors;
  const reduced = useReducedMotion();
  const p = useSharedValue(completed ? 1 : 0);
  const s = useSharedValue(1);
  const prev = useRef(completed);

  useEffect(() => {
    if (completed === prev.current) return;
    p.set(withTiming(completed ? 1 : 0, { duration: 150, easing: EASE_OUT }));
    // Pulo só em pendente → concluída; ao desfazer a escala fica em 1 e o ✓ só esmaece.
    if (completed) {
      s.set(
        withSequence(
          withTiming(0.6, { duration: 0 }),
          withTiming(1, { duration: DUR.thumb, easing: EASE_OUT }),
        ),
      );
    }
    // Haptic no mesmo frame em que a linha muda — só na transição, não ao montar.
    if (completed) success();
    else select();
    prev.current = completed;
  }, [completed, p, s]);

  const iconStyle = useAnimatedStyle(() =>
    reduced
      ? { opacity: p.get() }
      : { opacity: p.get(), transform: [{ scale: s.get() }] },
  );

  return (
    <PressableScale
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked: completed }}
    >
      <Animated.View
        style={[
          styles.btn,
          {
            backgroundColor: completed ? c.onAccent : c.onAccentClear,
            borderColor: completed || current ? c.onAccent : c.sheetLine,
          },
          COLOR_TRANSITION,
        ]}
      >
        <Animated.View style={iconStyle}>
          <Icon name="check" size={20} strokeWidth={3} color={c.green} />
        </Animated.View>
      </Animated.View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  btn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
});

/** Cores da linha da série na folha clara: concluída = verde, atual = branca com borda tinta, demais = campo. */
export function setRowColors(completed: boolean, current: boolean) {
  const c = theme.colors;
  if (completed)
    return { backgroundColor: c.green, borderColor: c.green, text: c.onAccent };
  if (current)
    return {
      backgroundColor: c.sheetRaised,
      borderColor: c.onAccent,
      text: c.onAccent,
    };
  return {
    backgroundColor: c.sheetField,
    borderColor: c.sheetField,
    text: c.sheetMuted,
  };
}
