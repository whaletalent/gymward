import React, { useState } from "react";
import { View, StyleSheet, FlatList, TextInput, TouchableOpacity } from "react-native";
import { Text } from "../../components/ui/Text";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Stack, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "../../theme";
import { MuscleGroup, Exercise } from "../../types";
import { useExercises } from "../../hooks/useExercises";
import { BodyMap } from "../../components/BodyMap";
import { ExerciseImage } from "../../components/ExerciseImage";
import { useWorkoutDraft } from "../../stores/workoutDraftStore";

const headerOptions = {
  headerShown: true,
  title: "Adicionar exercícios",
  headerStyle: { backgroundColor: theme.colors.surface },
  headerTintColor: theme.colors.text,
};

export default function AddExercisesScreen() {
  const insets = useSafeAreaInsets();
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleGroup | null>(null);
  const [search, setSearch] = useState("");
  const [picked, setPicked] = useState<Record<string, Exercise>>({});

  const { data: exercises } = useExercises({
    muscleGroup: selectedMuscle || undefined,
    search: search || undefined,
  });
  const draftItems = useWorkoutDraft((s) => s.items);
  const addExercises = useWorkoutDraft((s) => s.addExercises);

  const alreadyIn = new Set(draftItems.map((i) => i.key));
  const pickedCount = Object.keys(picked).length;

  const toggle = (ex: Exercise) =>
    setPicked((prev) => {
      const next = { ...prev };
      if (next[ex.id]) delete next[ex.id];
      else next[ex.id] = ex;
      return next;
    });

  const onConfirm = () => {
    addExercises(Object.values(picked));
    router.replace("/workout/create");
  };

  const handleSelectMuscle = (muscle: MuscleGroup) => {
    setSelectedMuscle(selectedMuscle === muscle ? null : muscle);
    setSearch("");
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={headerOptions} />

      <View style={styles.countBar}>
        <Text style={styles.countText}>{pickedCount} selecionado{pickedCount === 1 ? "" : "s"}</Text>
      </View>

      <TextInput
        style={styles.search}
        placeholder="Buscar exercício..."
        placeholderTextColor={theme.colors.textMuted}
        value={search}
        onChangeText={(t) => { setSearch(t); setSelectedMuscle(null); }}
      />

      <FlatList
        data={exercises || []}
        keyExtractor={(item) => item.id}
        style={styles.listFlex}
        ListHeaderComponent={!search ? <BodyMap onSelectMuscle={handleSelectMuscle} selectedMuscle={selectedMuscle} /> : null}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const isPicked = !!picked[item.id];
          const isInWorkout = alreadyIn.has(item.id);
          return (
            <View style={styles.row}>
              <TouchableOpacity
                style={styles.check}
                onPress={() => toggle(item)}
                disabled={isInWorkout}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={isPicked || isInWorkout ? "checkbox" : "square-outline"}
                  size={26}
                  color={isInWorkout ? theme.colors.textMuted : isPicked ? theme.colors.primary : theme.colors.textSecondary}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.cardArea}
                onPress={() => router.push({ pathname: "/exercise/[id]", params: { id: item.id } })}
                activeOpacity={0.7}
              >
                <ExerciseImage imageUrl={item.imageUrl} muscleGroup={item.muscleGroup} size={48} />
                <View style={styles.info}>
                  <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
                  <Text style={styles.meta} numberOfLines={1}>
                    {item.muscleGroup} · {item.equipment}{isInWorkout ? " · já no treino" : ""}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={theme.colors.textMuted} />
              </TouchableOpacity>
            </View>
          );
        }}
        ListEmptyComponent={<Text style={styles.empty}>{search ? "Nenhum exercício encontrado" : "Selecione um músculo acima"}</Text>}
      />

      <View style={[styles.footer, { paddingBottom: insets.bottom + theme.spacing.lg }]}>
        <TouchableOpacity
          style={[styles.confirmBtn, pickedCount === 0 && styles.confirmBtnDisabled]}
          onPress={onConfirm}
          disabled={pickedCount === 0}
          activeOpacity={0.8}
        >
          <Text style={styles.confirmText}>Adicionar ({pickedCount})</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  countBar: { paddingHorizontal: theme.spacing.lg, paddingVertical: theme.spacing.sm, backgroundColor: theme.colors.surface },
  countText: { color: theme.colors.text, fontWeight: theme.fontWeight.bold, fontSize: theme.fontSize.md },
  search: {
    backgroundColor: theme.colors.surface, color: theme.colors.text, fontSize: theme.fontSize.md,
    padding: theme.spacing.md, marginHorizontal: theme.spacing.lg, marginTop: theme.spacing.md,
    borderRadius: theme.borderRadius.md, borderWidth: 1, borderColor: theme.colors.surfaceLight,
  },
  listFlex: { flex: 1 },
  list: { paddingHorizontal: theme.spacing.lg, paddingTop: theme.spacing.md, paddingBottom: theme.spacing.lg },
  row: { flexDirection: "row", alignItems: "center", marginBottom: theme.spacing.sm },
  check: { paddingRight: theme.spacing.sm },
  cardArea: {
    flex: 1, flexDirection: "row", alignItems: "center", gap: theme.spacing.md,
    backgroundColor: theme.colors.surface, borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md, borderWidth: 1, borderColor: theme.colors.surfaceLight,
  },
  info: { flex: 1 },
  name: { fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold, color: theme.colors.text },
  meta: { fontSize: theme.fontSize.xs, color: theme.colors.textMuted, marginTop: 2 },
  empty: { color: theme.colors.textMuted, textAlign: "center", marginTop: theme.spacing.xl, fontSize: theme.fontSize.md },
  footer: { padding: theme.spacing.lg, borderTopWidth: 1, borderTopColor: theme.colors.surfaceLight, backgroundColor: theme.colors.surface },
  confirmBtn: { backgroundColor: theme.colors.primary, borderRadius: theme.borderRadius.md, paddingVertical: theme.spacing.md, alignItems: "center" },
  confirmBtnDisabled: { opacity: 0.5 },
  confirmText: { color: theme.colors.background, fontWeight: theme.fontWeight.bold, fontSize: theme.fontSize.md },
});
