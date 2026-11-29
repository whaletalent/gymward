// app/src/components/Toast.tsx
// Toast de topo (PR) como em Rest.dc.html: cartão amarelo com troféu. Entra descendo de fora da tela
// (translateY −(altura + topo) → 0, 400 ms EASE_OUT); com movimento reduzido, só opacidade.
// Renderize-o por último na árvore da tela para ficar acima do descanso em tela cheia.
import React, { useEffect, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text } from "./ui/Text";
import { Icon } from "./ui/Icon";
import { theme } from "../theme";
import { DUR, EASE_OUT } from "../theme/motion";

interface ToastProps {
  message: string | null;
  visible: boolean;
  onHide: () => void;
  /** Identidade do toast: o tempo de exibição recomeça só quando ela muda (padrão: a mensagem). */
  id?: string | number;
  /** Linha em destaque acima da mensagem (ex.: "Novo recorde!"). */
  title?: string;
  /** success = cartão amarelo com troféu (padrão); error = cartão coral com ×. */
  tone?: "success" | "error";
}

const ENTER_MS = 400;
const EXIT_MS = 250;
const HOLD_MS = 2500;

export function Toast({
  message,
  visible,
  onHide,
  id,
  title,
  tone = "success",
}: ToastProps) {
  const isError = tone === "error";
  const insets = useSafeAreaInsets();
  const reduced = useReducedMotion();
  const top = insets.top + 12;
  const [height, setHeight] = useState<number | null>(null);
  const ty = useSharedValue(0);
  const op = useSharedValue(0);
  const toastKey = id ?? message;
  // Toast cuja entrada já rodou — um relayout do mesmo toast não repete a entrada.
  const enteredKey = useRef<string | number | null>(null);
  // Posição fora da tela, atualizada a cada medida; a saída lê daqui (não reinicia o timer).
  const offscreen = useRef(0);
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;
  const onHideRef = useRef(onHide);
  onHideRef.current = onHide;

  // Entrada: roda na primeira medida de cada toast. Relayout (texto quebrando, fonte) só atualiza a medida.
  useEffect(() => {
    if (!visible || toastKey == null || height == null) return;
    offscreen.current = -(height + top);
    if (enteredKey.current === toastKey) return;
    if (enteredKey.current === null) {
      ty.set(reduced ? 0 : offscreen.current);
      op.set(0);
    }
    enteredKey.current = toastKey;
    ty.set(withTiming(0, { duration: ENTER_MS, easing: EASE_OUT }));
    op.set(
      withTiming(1, {
        duration: reduced ? DUR.state : ENTER_MS,
        easing: EASE_OUT,
      }),
    );
  }, [visible, toastKey, height, top, reduced, ty, op]);

  // Tempo de exibição: chaveado na identidade do toast, não no layout.
  useEffect(() => {
    if (!visible || toastKey == null) return;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    const exitTimer = setTimeout(() => {
      if (!reducedRef.current)
        ty.set(
          withTiming(offscreen.current, {
            duration: EXIT_MS,
            easing: EASE_OUT,
          }),
        );
      op.set(withTiming(0, { duration: EXIT_MS, easing: EASE_OUT }));
      hideTimer = setTimeout(() => {
        enteredKey.current = null;
        onHideRef.current();
      }, EXIT_MS);
    }, HOLD_MS);

    return () => {
      clearTimeout(exitTimer);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, [visible, toastKey, ty, op]);

  useEffect(() => {
    if (!visible) {
      enteredKey.current = null;
      setHeight(null);
    }
  }, [visible]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: op.get(),
    transform: [{ translateY: ty.get() }],
  }));

  if (!visible || !message) return null;

  return (
    <Animated.View
      pointerEvents="none"
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      onLayout={(e) => setHeight(e.nativeEvent.layout.height)}
      style={[
        styles.toast,
        isError && styles.toastError,
        { top },
        animatedStyle,
      ]}
    >
      <View style={styles.badge}>
        {isError ? (
          <Icon
            name="close"
            size={20}
            strokeWidth={2.6}
            color={theme.colors.danger}
          />
        ) : (
          <Icon name="trophy" size={22} color={theme.colors.yellow} />
        )}
      </View>
      <View style={styles.texts}>
        {title ? (
          <Text variant="display" style={styles.title}>
            {title}
          </Text>
        ) : null}
        <Text style={styles.message}>{message}</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: "absolute",
    left: 20,
    right: 20,
    zIndex: 1000,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: theme.colors.yellow,
    borderRadius: theme.radius.cardSm,
    paddingVertical: 12,
    paddingHorizontal: 14,
    shadowColor: theme.colors.onAccent,
    shadowOpacity: 0.45,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 12 },
    elevation: 12,
  },
  toastError: { backgroundColor: theme.colors.danger },
  badge: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: theme.colors.onAccent,
    alignItems: "center",
    justifyContent: "center",
  },
  texts: { flex: 1, minWidth: 0 },
  title: { fontSize: 16, fontWeight: "700", color: theme.colors.onAccent },
  message: { fontSize: 14, fontWeight: "600", color: theme.colors.onAccent },
});
