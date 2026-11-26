import React from "react";
import { View, StyleSheet, TouchableOpacity, ActivityIndicator } from "react-native";
import { Text } from "../../components/ui/Text";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { TAB_BAR_SPACE } from "../../components/ui/FloatingTabBar";
import { router } from "expo-router";
import DraggableFlatList, { RenderItemParams, ScaleDecorator } from "react-native-draggable-flatlist";
import { theme } from "../../theme";
import { useWorkouts, useReorderWorkouts } from "../../hooks/useWorkouts";
import { WorkoutCard } from "../../components/WorkoutCard";
import { useWorkoutDraft } from "../../stores/workoutDraftStore";
import { Workout } from "../../types";

export default function WorkoutsScreen() {
  const insets = useSafeAreaInsets();
  const { data: workouts, isLoading } = useWorkouts();
  const reorder = useReorderWorkouts();
  const startNew = useWorkoutDraft((s) => s.startNew);

  const onNew = () => {
    startNew();
    router.push("/workout/add-exercises");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Meu Treino</Text>
        <TouchableOpacity style={styles.newBtn} onPress={onNew} activeOpacity={0.8}>
          <Text style={styles.newBtnText}>+ Novo treino</Text>
        </TouchableOpacity>
      </View>

      {isLoading ? (
        <ActivityIndicator color={theme.colors.primary} size="large" style={{ marginTop: theme.spacing.xl }} />
      ) : (
        <DraggableFlatList<Workout>
          data={workouts || []}
          keyExtractor={(w) => w.id}
          onDragEnd={({ data }) => reorder.mutate(data.map((w) => w.id))}
          contentContainerStyle={[styles.list, { paddingBottom: TAB_BAR_SPACE + insets.bottom }]}
          ListEmptyComponent={<Text style={styles.empty}>Nenhum treino ainda. Toque em "+ Novo treino".</Text>}
          renderItem={({ item, drag, isActive }: RenderItemParams<Workout>) => (
            <ScaleDecorator>
              <TouchableOpacity onLongPress={drag} disabled={isActive} activeOpacity={0.9}>
                <WorkoutCard
                  workout={item}
                  onPress={(w) => router.push({ pathname: "/workout/create", params: { id: w.id } })}
                  onStart={(w) => router.push(`/workout/session?workoutId=${w.id}`)}
                />
              </TouchableOpacity>
            </ScaleDecorator>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: theme.spacing.lg, paddingTop: theme.spacing.md, marginBottom: theme.spacing.md,
  },
  title: { fontSize: theme.fontSize.xxl, fontWeight: theme.fontWeight.extrabold, color: theme.colors.text, fontFamily: theme.fonts.title },
  newBtn: { backgroundColor: theme.colors.primary, borderRadius: theme.borderRadius.md, paddingHorizontal: theme.spacing.md, paddingVertical: theme.spacing.sm },
  newBtnText: { color: theme.colors.background, fontWeight: theme.fontWeight.bold, fontSize: theme.fontSize.sm },
  list: { paddingHorizontal: theme.spacing.lg, paddingBottom: theme.spacing.xxl },
  empty: { color: theme.colors.textMuted, textAlign: "center", marginTop: theme.spacing.xl, fontSize: theme.fontSize.md },
});
