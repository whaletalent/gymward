import React, { useState } from "react";
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert } from "react-native";
import { Text } from "../../components/ui/Text";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "../../theme";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { ExerciseCard } from "../../components/ExerciseCard";
import { useExercises } from "../../hooks/useExercises";
import { useCreateWorkout } from "../../hooks/useWorkouts";
import { Exercise } from "../../types";

interface SelectedExercise {
  exercise: Exercise;
  targetSets: number;
  targetReps: number;
  restSeconds: number;
}

export default function CreateWorkoutScreen() {
  const [name, setName] = useState("");
  const [selected, setSelected] = useState<SelectedExercise[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  const { data: exercises } = useExercises({ search: searchQuery || undefined });
  const createWorkout = useCreateWorkout();

  const addExercise = (exercise: Exercise) => {
    if (selected.find((s) => s.exercise.id === exercise.id)) return;
    setSelected([...selected, { exercise, targetSets: 3, targetReps: 12, restSeconds: 90 }]);
    setShowSearch(false);
    setSearchQuery("");
  };

  const removeExercise = (index: number) => {
    setSelected(selected.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert("Erro", "Dê um nome ao treino");
      return;
    }
    if (selected.length === 0) {
      Alert.alert("Erro", "Adicione pelo menos um exercício");
      return;
    }

    await createWorkout.mutateAsync({
      name: name.trim(),
      exercises: selected.map((s, i) => ({
        exerciseId: s.exercise.id,
        order: i + 1,
        targetSets: s.targetSets,
        targetReps: s.targetReps,
        restSeconds: s.restSeconds,
      })),
    });

    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Novo Treino</Text>

        <Input
          label="Nome do treino"
          placeholder="Ex: Treino A — Peito + Tríceps"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.sectionTitle}>Exercícios ({selected.length})</Text>

        {selected.map((item, index) => (
          <View key={item.exercise.id} style={styles.selectedRow}>
            <View style={styles.selectedInfo}>
              <Text style={styles.selectedOrder}>{index + 1}</Text>
              <View style={styles.selectedDetails}>
                <Text style={styles.selectedName}>{item.exercise.name}</Text>
                <Text style={styles.selectedMeta}>
                  {item.targetSets}x{item.targetReps} — {item.restSeconds}s descanso
                </Text>
              </View>
            </View>
            <TouchableOpacity onPress={() => removeExercise(index)}>
              <Text style={styles.removeBtn}>✕</Text>
            </TouchableOpacity>
          </View>
        ))}

        {showSearch ? (
          <View style={styles.searchSection}>
            <Input
              placeholder="Buscar exercício..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus
            />
            {(exercises || []).slice(0, 10).map((ex) => (
              <ExerciseCard key={ex.id} exercise={ex} onPress={addExercise} />
            ))}
          </View>
        ) : (
          <TouchableOpacity style={styles.addBtn} onPress={() => setShowSearch(true)}>
            <Text style={styles.addBtnText}>+ Adicionar Exercício</Text>
          </TouchableOpacity>
        )}

        <View style={styles.saveContainer}>
          <Button
            title="Salvar Treino"
            onPress={handleSave}
            loading={createWorkout.isPending}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.lg },
  title: { fontSize: theme.fontSize.xxl, fontWeight: theme.fontWeight.extrabold, color: theme.colors.text, marginBottom: theme.spacing.lg, fontFamily: theme.fonts.title },
  sectionTitle: { fontSize: theme.fontSize.lg, fontWeight: theme.fontWeight.bold, color: theme.colors.text, marginTop: theme.spacing.lg, marginBottom: theme.spacing.md, fontFamily: theme.fonts.title },
  selectedRow: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    backgroundColor: theme.colors.surface, borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md, marginBottom: theme.spacing.sm,
    borderWidth: 1, borderColor: theme.colors.surfaceLight,
  },
  selectedInfo: { flexDirection: "row", alignItems: "center", flex: 1 },
  selectedOrder: { fontSize: theme.fontSize.lg, fontWeight: theme.fontWeight.extrabold, color: theme.colors.primary, marginRight: theme.spacing.md, width: 24 },
  selectedDetails: { flex: 1 },
  selectedName: { fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold, color: theme.colors.text },
  selectedMeta: { fontSize: theme.fontSize.sm, color: theme.colors.textMuted, marginTop: 2 },
  removeBtn: { color: theme.colors.danger, fontSize: theme.fontSize.lg, padding: theme.spacing.sm },
  addBtn: {
    borderWidth: 2, borderColor: theme.colors.primary, borderStyle: "dashed",
    borderRadius: theme.borderRadius.md, padding: theme.spacing.md,
    alignItems: "center", marginTop: theme.spacing.sm,
  },
  addBtnText: { color: theme.colors.primary, fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold },
  searchSection: { marginTop: theme.spacing.sm },
  saveContainer: { marginTop: theme.spacing.xl },
});
