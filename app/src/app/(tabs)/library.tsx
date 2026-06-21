import React, { useState } from "react";
import { StyleSheet, FlatList, TextInput } from "react-native";
import { Text } from "../../components/ui/Text";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { theme } from "../../theme";
import { MuscleGroup } from "../../types";
import { useExercises } from "../../hooks/useExercises";
import { BodyMap } from "../../components/BodyMap";
import { ExerciseCard } from "../../components/ExerciseCard";

export default function LibraryScreen() {
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleGroup | null>(null);
  const [search, setSearch] = useState("");

  const { data: exercises, isLoading } = useExercises({
    muscleGroup: selectedMuscle || undefined,
    search: search || undefined,
  });

  const handleSelectMuscle = (muscle: MuscleGroup) => {
    setSelectedMuscle(selectedMuscle === muscle ? null : muscle);
    setSearch("");
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Biblioteca</Text>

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
        ListHeaderComponent={
          !search ? (
            <BodyMap onSelectMuscle={handleSelectMuscle} selectedMuscle={selectedMuscle} />
          ) : null
        }
        renderItem={({ item }) => (
          <ExerciseCard exercise={item} onPress={(ex) => router.push(`/exercise/${ex.id}`)} />
        )}
        ListEmptyComponent={
          !isLoading ? (
            <Text style={styles.empty}>
              {search ? "Nenhum exercício encontrado" : "Selecione um músculo acima"}
            </Text>
          ) : null
        }
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  title: { fontSize: theme.fontSize.xxl, fontWeight: theme.fontWeight.extrabold, color: theme.colors.text, paddingHorizontal: theme.spacing.lg, marginBottom: theme.spacing.md, fontFamily: theme.fonts.title },
  search: {
    backgroundColor: theme.colors.surface,
    color: theme.colors.text,
    fontSize: theme.fontSize.md,
    padding: theme.spacing.md,
    marginHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.surfaceLight,
  },
  list: { paddingHorizontal: theme.spacing.lg },
  empty: { color: theme.colors.textMuted, textAlign: "center", marginTop: theme.spacing.xl, fontSize: theme.fontSize.md },
});
