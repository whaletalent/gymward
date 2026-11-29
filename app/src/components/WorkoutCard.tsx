import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { Text } from "./ui/Text";
import { AccentCard } from "./ui/AccentCard";
import { Button } from "./ui/Button";
import { Icon } from "./ui/Icon";
import { PressableScale } from "./ui/PressableScale";
import { theme } from "../theme";
import { Workout } from "../types";
import { useAssessment } from "../hooks/useAssessment";
import { energyProfile, workoutKcal } from "../utils/metrics";
import { workoutVisual } from "../utils/workoutVisual";
import { tapLight } from "../utils/haptics";
import { useTranslation } from "react-i18next";

interface WorkoutCardProps {
  workout: Workout;
  index: number;
  drag?: () => void;
  isActive?: boolean;
  onPress: (workout: Workout) => void;
  onStart: (workout: Workout) => void;
}

// Soltar: mola de release (gestures skill) — segue o dedo 1:1 enquanto ativo, mola ao soltar.
const RELEASE_SPRING = { duration: 400, dampingRatio: 0.8 };

export function WorkoutCard({
  workout,
  index,
  drag,
  isActive = false,
  onPress,
  onStart,
}: WorkoutCardProps) {
  const { t } = useTranslation(["workouts", "common"]);
  const { data: assessment } = useAssessment();
  const profile = energyProfile(assessment);
  const kcal = profile
    ? Math.round(workoutKcal(workout.exercises, profile))
    : null;
  const visual = workoutVisual(index);
  const count = workout.exercises.length;

  const reduced = useReducedMotion();
  const lift = useSharedValue(0);
  useEffect(() => {
    lift.value = withSpring(isActive ? 1 : 0, RELEASE_SPRING);
  }, [isActive, lift]);

  const scaleStyle = useAnimatedStyle(() =>
    reduced ? {} : { transform: [{ scale: 1 + 0.02 * lift.value }] },
  );
  const shadowStyle = useAnimatedStyle(() => ({ opacity: lift.value }));

  return (
    <Animated.View style={[styles.wrap, scaleStyle]}>
      <Animated.View
        pointerEvents="none"
        style={[styles.shadow, shadowStyle]}
      />
      <PressableScale
        variant="card"
        onPress={() => onPress(workout)}
        onLongPress={() => {
          if (!drag) return;
          tapLight();
          drag();
        }}
        disabled={isActive}
        style={styles.front}
        accessibilityRole="button"
        accessibilityLabel={workout.name}
      >
        <AccentCard
          color={visual.color}
          ink={visual.ink}
          radius={theme.radius.card}
          image={visual.image}
          imageStyle={styles.tile}
          style={styles.card}
        >
          <View style={styles.top}>
            <Text variant="display" style={styles.name} numberOfLines={2}>
              {workout.name}
            </Text>
            <Icon name="drag" size={20} color={visual.ink} />
          </View>
          <Text tabular style={[styles.meta, { color: visual.ink }]}>
            {t("common:count.exercises", { count })}
            {kcal != null
              ? ` · ≈ ${t("common:units.kcal", { value: kcal })}`
              : ""}
          </Text>
          <Button
            title={t("card.start")}
            variant="dark"
            accent={visual.color}
            onPress={() => onStart(workout)}
            style={styles.start}
            labelStyle={styles.startLabel}
          />
        </AccentCard>
      </PressableScale>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 16 },
  shadow: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: theme.radius.card,
    backgroundColor: theme.colors.onAccent,
    shadowColor: theme.colors.onAccent,
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.6,
    shadowRadius: 24,
    elevation: 12,
  },
  // Android: o Z-order segue o elevation. A camada de sombra tem 12; a frente tem 13 (estático, nunca animado).
  // A frente não tem fundo próprio, então não projeta sombra — só garante que o cartão fique acima da camada.
  front: { elevation: 13 },
  card: {
    height: 196,
    paddingTop: 18,
    paddingRight: 18,
    paddingBottom: 18,
    paddingLeft: 156,
    gap: 8,
  },
  // Ilustração 128px, recuo 14 (prancha: left/top/bottom 14, raio 22).
  tile: {
    left: 14,
    top: 14,
    bottom: 14,
    right: undefined,
    width: 128,
    height: undefined,
    borderRadius: theme.radius.tile,
    backgroundColor: theme.colors.surface,
  },
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 6,
  },
  name: {
    flex: 1,
    fontSize: 18,
    lineHeight: 20,
    fontWeight: "700",
    color: theme.colors.onAccent,
  },
  meta: { fontSize: 13, fontWeight: "600" },
  startLabel: { letterSpacing: 0.6 },
  start: { marginTop: "auto", height: 42 },
});
