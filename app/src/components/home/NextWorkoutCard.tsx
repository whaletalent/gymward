import React from "react";
import { StyleSheet, View } from "react-native";
import { Text } from "../ui/Text";
import { AccentCard } from "../ui/AccentCard";
import { Button } from "../ui/Button";
import { theme } from "../../theme";
import { Workout } from "../../types";
import { useAssessment } from "../../hooks/useAssessment";
import { energyProfile, workoutKcal } from "../../utils/metrics";
import { workoutVisual } from "../../utils/workoutVisual";
import { useTranslation } from "react-i18next";
import { formatNumber } from "../../i18n/format";

interface NextWorkoutCardProps {
  workout: Workout;
  index: number;
  onStart: (workout: Workout) => void;
}

export function NextWorkoutCard({
  workout,
  index,
  onStart,
}: NextWorkoutCardProps) {
  const { t } = useTranslation("home");
  const { data: assessment } = useAssessment();
  const profile = energyProfile(assessment);
  const kcal = profile
    ? Math.round(workoutKcal(workout.exercises, profile))
    : null;
  const visual = workoutVisual(index);
  const count = workout.exercises.length;

  return (
    <AccentCard
      color={visual.color}
      ink={visual.ink}
      radius={theme.radius.card}
      image={visual.image}
      imageStyle={styles.tile}
      style={styles.card}
    >
      <View style={styles.top}>
        <View style={styles.titles}>
          <Text variant="display" style={styles.name} numberOfLines={2}>
            {workout.name}
          </Text>
          <Text tabular style={[styles.count, { color: visual.ink }]}>
            {t("card.exercises", { count })}
          </Text>
        </View>
        {kcal != null ? (
          <View
            style={styles.badge}
            accessible
            accessibilityLabel={t("card.kcalA11y", {
              kcal: formatNumber(kcal),
            })}
          >
            <Text
              variant="display"
              tabular
              numberOfLines={1}
              adjustsFontSizeToFit
              style={styles.badgeValue}
            >
              {formatNumber(kcal)}
            </Text>
            <Text variant="display" style={styles.badgeUnit}>
              kcal
            </Text>
          </View>
        ) : null}
      </View>

      <View style={styles.list}>
        {workout.exercises.slice(0, 3).map((we) => (
          <Text
            key={we.id}
            tabular
            numberOfLines={1}
            style={[styles.exercise, { color: visual.ink }]}
          >
            {we.exercise.name} — {we.targetSets}x{we.targetReps}
          </Text>
        ))}
        {count > 3 ? (
          <Text
            tabular
            style={[styles.exercise, styles.more, { color: visual.ink }]}
          >
            {t("card.more", { count: count - 3 })}
          </Text>
        ) : null}
      </View>

      <Button
        title={t("card.start")}
        icon="play"
        iconPosition="end"
        variant="dark"
        onPress={() => onStart(workout)}
        style={styles.start}
        labelStyle={styles.startLabel}
      />
    </AccentCard>
  );
}

const styles = StyleSheet.create({
  card: { height: 300, padding: 20, gap: 10 },
  // Ilustração 128×168 no canto inferior esquerdo (prancha: left 14, bottom 14, raio 22).
  tile: {
    left: 14,
    bottom: 14,
    right: undefined,
    top: undefined,
    width: 128,
    height: 168,
    borderRadius: theme.radius.tile,
    backgroundColor: theme.colors.surface,
  },
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
  },
  titles: { flex: 1, gap: 6 },
  name: {
    fontSize: 22,
    lineHeight: 24,
    fontWeight: "700",
    color: theme.colors.onAccent,
  },
  count: { fontSize: 14, fontWeight: "600" },
  badge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 5,
    borderColor: theme.colors.onAccent,
    backgroundColor: theme.colors.text,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeValue: {
    fontSize: 17,
    lineHeight: 18,
    fontWeight: "700",
    color: theme.colors.onAccent,
  },
  badgeUnit: {
    fontSize: 10,
    lineHeight: 11,
    fontWeight: "600",
    color: theme.colors.onAccent,
  },
  list: { marginLeft: 140, gap: 4 },
  exercise: { fontSize: 14, fontWeight: "600" },
  more: { opacity: 0.75 },
  startLabel: { letterSpacing: 0.6 },
  start: {
    marginLeft: 140,
    marginTop: "auto",
    height: 48,
    paddingHorizontal: 16,
  },
});
