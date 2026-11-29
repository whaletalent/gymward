// app/src/components/session/RestScreen.tsx
// Descanso em tela cheia (Rest.dc.html). O anel esvazia linearmente no UI thread (strokeDashoffset via
// useAnimatedProps + withTiming linear pelo tempo restante); o relógio mm:ss atualiza 1×/s.
// Tudo deriva de `startedAt` (Date.now() do início), então voltar do background não acumula drift.
import React, { useCallback, useEffect, useRef, useState } from "react";
import { AppState, StyleSheet, View, useWindowDimensions } from "react-native";
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedProps,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import Svg, { Circle } from "react-native-svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text } from "../ui/Text";
import { PressableScale } from "../ui/PressableScale";
import { ExerciseImage } from "../ExerciseImage";
import { theme } from "../../theme";
import { useTranslation } from "react-i18next";
import { success } from "../../utils/haptics";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

// Geometria da prancha (viewBox 290): r 128, traço 22.
const VIEW = 290;
const R = 128;
const STROKE = 22;
const CIRC = 2 * Math.PI * R;

interface RestScreenProps {
  totalSeconds: number;
  /** Date.now() de quando o descanso começou. */
  startedAt: number;
  /** "S3 · 60 kg × 12" ou o nome do próximo exercício. */
  nextLabel: string | null;
  /** Miniatura do card "A seguir". */
  nextImage?: { imageUrl: string | null; muscleGroup: string } | null;
  onSkip: () => void;
  onDone: () => void;
}

function fmt(totalSec: number) {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function RestScreen({
  totalSeconds,
  startedAt,
  nextLabel,
  nextImage,
  onSkip,
  onDone,
}: RestScreenProps) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const reduced = useReducedMotion();
  const totalMs = Math.max(1, totalSeconds * 1000);

  const remainingMs = useCallback(
    () => Math.max(0, startedAt + totalMs - Date.now()),
    [startedAt, totalMs],
  );

  // Fração restante (1 = anel cheio, 0 = vazio).
  const frac = useSharedValue(Math.min(1, remainingMs() / totalMs));
  const [leftSec, setLeftSec] = useState(() => Math.ceil(remainingMs() / 1000));
  const doneRef = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    success();
    onDoneRef.current();
  }, []);

  // (Re)inicia a varredura do anel a partir do ponto correto.
  const syncRing = useCallback(() => {
    const rem = remainingMs();
    cancelAnimation(frac);
    if (reduced) {
      // Sem varredura: o anel salta para a posição do segundo atual.
      frac.set(Math.ceil(rem / 1000) / Math.max(1, totalSeconds));
      return;
    }
    frac.set(rem / totalMs);
    if (rem > 0)
      frac.set(withTiming(0, { duration: rem, easing: Easing.linear }));
  }, [frac, reduced, remainingMs, totalMs, totalSeconds]);

  // Relógio 1 Hz alinhado às viradas de segundo; reagendado a cada tick.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const rem = remainingMs();
      const sec = Math.ceil(rem / 1000);
      setLeftSec(sec);
      if (reduced) frac.set(sec / Math.max(1, totalSeconds));
      if (rem <= 0) {
        finish();
        return;
      }
      timer = setTimeout(tick, rem % 1000 || 1000);
    };

    syncRing();
    tick();

    const sub = AppState.addEventListener("change", (state) => {
      if (state !== "active") return;
      clearTimeout(timer);
      syncRing();
      tick();
    });

    return () => {
      clearTimeout(timer);
      sub.remove();
      cancelAnimation(frac);
    };
  }, [finish, frac, reduced, remainingMs, syncRing, totalSeconds]);

  const ringProps = useAnimatedProps(() => ({
    strokeDashoffset: CIRC * (1 - frac.get()),
  }));

  const { t } = useTranslation("session");
  const size = Math.min(VIEW, width - 40, Math.round(height * 0.36));
  const k = size / VIEW;

  return (
    <View
      style={[
        StyleSheet.absoluteFill,
        styles.root,
        {
          paddingTop: insets.top + Math.round(height * 0.12),
          paddingBottom: insets.bottom + 32,
        },
      ]}
    >
      <Text variant="display" style={styles.label}>
        {t("rest.title")}
      </Text>

      <View style={[styles.ringWrap, { width: size, height: size }]}>
        <Svg
          width={size}
          height={size}
          viewBox={`0 0 ${VIEW} ${VIEW}`}
          style={[StyleSheet.absoluteFill, styles.ringSvg]}
        >
          <Circle
            cx={VIEW / 2}
            cy={VIEW / 2}
            r={R}
            fill="none"
            stroke={theme.colors.elevated}
            strokeWidth={STROKE}
          />
          <AnimatedCircle
            cx={VIEW / 2}
            cy={VIEW / 2}
            r={R}
            fill="none"
            stroke={theme.colors.green}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={CIRC}
            animatedProps={ringProps}
          />
        </Svg>
        <View style={styles.center}>
          <Text
            variant="display"
            tabular
            accessibilityRole="timer"
            style={[
              styles.clock,
              { fontSize: Math.round(76 * k), lineHeight: Math.round(76 * k) },
            ]}
          >
            {fmt(leftSec)}
          </Text>
          <Text style={styles.of}>
            {t("rest.of", { total: fmt(totalSeconds) })}
          </Text>
        </View>
      </View>

      {nextLabel ? (
        <View style={styles.next}>
          {nextImage ? (
            <View style={styles.thumb}>
              <ExerciseImage imageUrl={nextImage.imageUrl} size={56} />
            </View>
          ) : null}
          <View style={styles.nextTexts}>
            <Text style={styles.nextCaption}>{t("rest.next")}</Text>
            <Text
              variant="display"
              tabular
              style={styles.nextLabel}
              numberOfLines={1}
            >
              {nextLabel}
            </Text>
          </View>
        </View>
      ) : null}

      <View style={styles.footer}>
        <PressableScale
          haptic="light"
          onPress={onSkip}
          accessibilityRole="button"
          accessibilityLabel={t("rest.skipA11y")}
          style={styles.skip}
        >
          <Text variant="display" style={styles.skipText}>
            {t("rest.skip")}
          </Text>
        </PressableScale>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: theme.colors.ground,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  label: {
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 4.5,
    color: theme.colors.textSecondary,
  },
  ringWrap: { marginTop: 22, alignItems: "center", justifyContent: "center" },
  ringSvg: { transform: [{ rotate: "-90deg" }] },
  center: { alignItems: "center", gap: 4 },
  clock: { fontWeight: "800", letterSpacing: 1.5, color: theme.colors.text },
  of: { fontSize: 15, color: theme.colors.textSecondary },
  next: {
    marginTop: 34,
    alignSelf: "stretch",
    backgroundColor: theme.colors.surface,
    borderRadius: 26,
    paddingVertical: 16,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  thumb: { width: 56, height: 56, borderRadius: 18, overflow: "hidden" },
  nextTexts: { flex: 1, minWidth: 0, gap: 2 },
  nextCaption: {
    fontSize: 13,
    fontWeight: "600",
    color: theme.colors.textSecondary,
  },
  nextLabel: { fontSize: 16, fontWeight: "700", color: theme.colors.text },
  footer: { marginTop: "auto", alignSelf: "stretch" },
  skip: {
    height: 58,
    borderRadius: theme.radius.pill,
    borderWidth: 2,
    borderColor: theme.colors.green,
    alignItems: "center",
    justifyContent: "center",
  },
  skipText: { fontSize: 17, fontWeight: "700", color: theme.colors.green },
});
