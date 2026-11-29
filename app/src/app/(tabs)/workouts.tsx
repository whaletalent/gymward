import React from "react";
import { View, StyleSheet, ActivityIndicator } from "react-native";
import { Text } from "../../components/ui/Text";
import { Button } from "../../components/ui/Button";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTabBarSpace } from "../../components/ui/FloatingTabBar";
import { router } from "expo-router";
import DraggableFlatList, {
  RenderItemParams,
} from "react-native-draggable-flatlist";
import { theme } from "../../theme";
import { useWorkouts, useReorderWorkouts } from "../../hooks/useWorkouts";
import { WorkoutCard } from "../../components/WorkoutCard";
import { useWorkoutDraft } from "../../stores/workoutDraftStore";
import { Workout } from "../../types";
import { useTranslation } from "react-i18next";

export default function WorkoutsScreen() {
  const { t } = useTranslation(["workouts", "common"]);
  const tabSpace = useTabBarSpace();
  const { data: workouts, isLoading } = useWorkouts();
  const reorder = useReorderWorkouts();
  const startNew = useWorkoutDraft((s) => s.startNew);

  const onNew = () => {
    startNew();
    router.push("/workout/add-exercises");
  };

  return (
    <SafeAreaView edges={["top"]} style={styles.container}>
      <View style={styles.header}>
        <Text variant="display" style={styles.title}>
          {t("list.title")}
        </Text>
        <Button
          title={t("list.new")}
          icon="plus"
          onPress={onNew}
          style={styles.newBtn}
        />
      </View>
      <Text style={styles.helper}>{t("list.helper")}</Text>

      {isLoading ? (
        <ActivityIndicator
          color={theme.colors.green}
          size="large"
          style={{ marginTop: theme.spacing.xl }}
        />
      ) : (
        <DraggableFlatList<Workout>
          data={workouts || []}
          keyExtractor={(w) => w.id}
          onDragEnd={({ data }) => reorder.mutate(data.map((w) => w.id))}
          containerStyle={styles.listContainer}
          contentContainerStyle={[styles.list, { paddingBottom: tabSpace }]}
          ListEmptyComponent={
            <Text style={styles.empty}>{t("list.empty")}</Text>
          }
          renderItem={({ item, drag, isActive }: RenderItemParams<Workout>) => (
            <WorkoutCard
              workout={item}
              index={Math.max(
                0,
                (workouts ?? []).findIndex((w) => w.id === item.id),
              )}
              drag={drag}
              isActive={isActive}
              onPress={(w) =>
                router.push({
                  pathname: "/workout/create",
                  params: { id: w.id },
                })
              }
              onStart={(w) => router.push(`/workout/session?workoutId=${w.id}`)}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.ground },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: theme.spacing.md,
  },
  title: { fontSize: 28, fontWeight: "700", color: theme.colors.text },
  newBtn: { height: 44, paddingHorizontal: 18, gap: 6 },
  helper: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 16,
  },
  listContainer: { flex: 1 },
  list: { paddingHorizontal: 20 },
  empty: {
    color: theme.colors.textMuted,
    textAlign: "center",
    marginTop: theme.spacing.xl,
    fontSize: theme.fontSize.md,
  },
});
