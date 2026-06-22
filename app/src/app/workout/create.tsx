import React, { useEffect, useRef } from "react";
import { View, StyleSheet, TextInput, TouchableOpacity, Alert, ActivityIndicator } from "react-native";
import { Text } from "../../components/ui/Text";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import DraggableFlatList, { RenderItemParams, ScaleDecorator } from "react-native-draggable-flatlist";
import { theme } from "../../theme";
import { useWorkoutDraft, EditorItem } from "../../stores/workoutDraftStore";
import { useSaveWorkout } from "../../hooks/useWorkouts";
import { fetchWorkout } from "../../services/workoutService";

const headerOptions = {
  headerShown: true,
  title: "Editar treino",
  headerStyle: { backgroundColor: theme.colors.surface },
  headerTintColor: theme.colors.text,
};

export default function WorkoutEditorScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const insets = useSafeAreaInsets();
  const draft = useWorkoutDraft();
  const save = useSaveWorkout();
  const [loading, setLoading] = React.useState(false);
  const loadedFor = useRef<string | null>(null);

  // Ao abrir para editar (id presente) e o rascunho não for desse treino, carrega do banco.
  useEffect(() => {
    if (id && draft.id !== id && loadedFor.current !== id) {
      loadedFor.current = id;
      setLoading(true);
      fetchWorkout(String(id))
        .then((w) => draft.loadFromWorkout(w))
        .catch(() => Alert.alert("Erro", "Não foi possível carregar o treino."))
        .finally(() => setLoading(false));
    }
  }, [id, draft]);

  const onAddExercises = () => router.push("/workout/add-exercises");

  const onSave = async () => {
    if (!draft.name.trim()) {
      Alert.alert("Erro", "Dê um nome ao treino.");
      return;
    }
    if (draft.items.length === 0) {
      Alert.alert("Erro", "Adicione pelo menos um exercício.");
      return;
    }
    try {
      await save.mutateAsync({
        id: draft.id,
        name: draft.name.trim(),
        items: draft.items.map((it, i) => ({
          exerciseId: it.exercise.id,
          order: i + 1,
          targetSets: it.targetSets,
          targetReps: it.targetReps,
          restSeconds: it.restSeconds,
          targetWeight: it.targetWeight,
          durationMinutes: it.durationMinutes,
        })),
      });
      draft.clear();
      router.dismissAll();
      router.replace("/workouts");
    } catch {
      Alert.alert("Erro", "Não foi possível salvar o treino.");
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <Stack.Screen options={headerOptions} />
        <ActivityIndicator color={theme.colors.primary} size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ ...headerOptions, title: draft.id ? "Editar treino" : "Novo treino" }} />

      <DraggableFlatList<EditorItem>
        data={draft.items}
        keyExtractor={(item) => item.key}
        onDragEnd={({ data }) => draft.setItems(data)}
        containerStyle={styles.listContainer}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View>
            <Text style={styles.label}>Nome do treino</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: Treino A — Peito + Tríceps"
              placeholderTextColor={theme.colors.textMuted}
              value={draft.name}
              onChangeText={draft.setName}
            />
            <Text style={styles.sectionTitle}>Exercícios ({draft.items.length})</Text>
          </View>
        }
        renderItem={({ item, drag, isActive }: RenderItemParams<EditorItem>) => (
          <ScaleDecorator>
            <EditorRow
              item={item}
              drag={drag}
              isActive={isActive}
              onChange={(patch) => draft.updateItem(item.key, patch)}
              onRemove={() => draft.removeItem(item.key)}
            />
          </ScaleDecorator>
        )}
        ListFooterComponent={
          <TouchableOpacity style={styles.addBtn} onPress={onAddExercises} activeOpacity={0.8}>
            <Text style={styles.addBtnText}>+ Adicionar exercícios</Text>
          </TouchableOpacity>
        }
      />

      <View style={[styles.footer, { paddingBottom: insets.bottom + theme.spacing.lg }]}>
        <TouchableOpacity
          style={[styles.saveBtn, save.isPending && styles.saveBtnDisabled]}
          onPress={onSave}
          disabled={save.isPending}
          activeOpacity={0.8}
        >
          <Text style={styles.saveText}>{save.isPending ? "Salvando..." : "Salvar treino"}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function Stepper({ value, onChange, min = 1 }: { value: number; onChange: (v: number) => void; min?: number }) {
  return (
    <View style={styles.stepper}>
      <TouchableOpacity onPress={() => onChange(Math.max(min, value - 1))} style={styles.stepBtn}>
        <Text style={styles.stepBtnText}>−</Text>
      </TouchableOpacity>
      <Text style={styles.stepValue}>{value}</Text>
      <TouchableOpacity onPress={() => onChange(value + 1)} style={styles.stepBtn}>
        <Text style={styles.stepBtnText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

function EditorRow({
  item, drag, isActive, onChange, onRemove,
}: {
  item: EditorItem;
  drag: () => void;
  isActive: boolean;
  onChange: (patch: Partial<EditorItem>) => void;
  onRemove: () => void;
}) {
  const isCardio = item.exercise.category === "Cardio";
  return (
    <View style={[styles.row, isActive && styles.rowActive]}>
      <View style={styles.rowHead}>
        <TouchableOpacity onLongPress={drag} delayLongPress={150} style={styles.dragHandle}>
          <Ionicons name="reorder-three" size={22} color={theme.colors.textMuted} />
        </TouchableOpacity>
        <Text style={styles.rowName} numberOfLines={1}>{item.exercise.name}</Text>
        <TouchableOpacity onPress={onRemove}>
          <Text style={styles.removeBtn}>✕</Text>
        </TouchableOpacity>
      </View>

      {isCardio ? (
        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Minutos</Text>
          <Stepper value={item.durationMinutes ?? 10} onChange={(v) => onChange({ durationMinutes: v })} />
        </View>
      ) : (
        <>
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Séries</Text>
            <Stepper value={item.targetSets} onChange={(v) => onChange({ targetSets: v })} />
          </View>
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Reps</Text>
            <Stepper value={item.targetReps} onChange={(v) => onChange({ targetReps: v })} />
          </View>
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>Peso (kg)</Text>
            <TextInput
              style={styles.numInput}
              keyboardType="numeric"
              placeholder="—"
              placeholderTextColor={theme.colors.textMuted}
              value={item.targetWeight != null ? String(item.targetWeight) : ""}
              onChangeText={(t) => {
                const n = t ? Number(t.replace(",", ".")) : null;
                onChange({ targetWeight: n != null && Number.isFinite(n) ? n : null });
              }}
            />
          </View>
        </>
      )}

      <View style={styles.field}>
        <Text style={styles.fieldLabel}>Descanso (s)</Text>
        <Stepper value={item.restSeconds} min={0} onChange={(v) => onChange({ restSeconds: v })} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  center: { alignItems: "center", justifyContent: "center" },
  listContainer: { flex: 1 },
  list: { padding: theme.spacing.lg, paddingBottom: theme.spacing.xxl },
  label: { fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.semibold, color: theme.colors.text, marginBottom: theme.spacing.sm },
  input: {
    backgroundColor: theme.colors.surface, color: theme.colors.text, fontSize: theme.fontSize.md,
    padding: theme.spacing.md, borderRadius: theme.borderRadius.md, borderWidth: 1, borderColor: theme.colors.surfaceLight,
  },
  sectionTitle: { fontSize: theme.fontSize.lg, fontWeight: theme.fontWeight.bold, color: theme.colors.text, marginTop: theme.spacing.lg, marginBottom: theme.spacing.md, fontFamily: theme.fonts.title },
  row: { backgroundColor: theme.colors.surface, borderRadius: theme.borderRadius.md, padding: theme.spacing.md, marginBottom: theme.spacing.sm, borderWidth: 1, borderColor: theme.colors.surfaceLight },
  rowActive: { borderColor: theme.colors.primary },
  rowHead: { flexDirection: "row", alignItems: "center", marginBottom: theme.spacing.sm },
  dragHandle: { paddingRight: theme.spacing.sm },
  rowName: { flex: 1, fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold, color: theme.colors.text },
  removeBtn: { color: theme.colors.danger, fontSize: theme.fontSize.lg, paddingHorizontal: theme.spacing.sm },
  field: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: theme.spacing.xs },
  fieldLabel: { fontSize: theme.fontSize.sm, color: theme.colors.textSecondary },
  stepper: { flexDirection: "row", alignItems: "center", gap: theme.spacing.sm },
  stepBtn: { width: 34, height: 34, borderRadius: theme.borderRadius.sm, backgroundColor: theme.colors.surfaceLight, alignItems: "center", justifyContent: "center" },
  stepBtnText: { color: theme.colors.text, fontSize: theme.fontSize.lg, fontWeight: theme.fontWeight.bold },
  stepValue: { minWidth: 28, textAlign: "center", color: theme.colors.text, fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold },
  numInput: {
    minWidth: 70, textAlign: "center", backgroundColor: theme.colors.surfaceLight, color: theme.colors.text,
    fontSize: theme.fontSize.md, paddingVertical: 6, paddingHorizontal: theme.spacing.sm, borderRadius: theme.borderRadius.sm,
  },
  addBtn: { borderWidth: 2, borderColor: theme.colors.primary, borderStyle: "dashed", borderRadius: theme.borderRadius.md, padding: theme.spacing.md, alignItems: "center", marginTop: theme.spacing.sm },
  addBtnText: { color: theme.colors.primary, fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold },
  footer: { padding: theme.spacing.lg, borderTopWidth: 1, borderTopColor: theme.colors.surfaceLight, backgroundColor: theme.colors.surface },
  saveBtn: { backgroundColor: theme.colors.primary, borderRadius: theme.borderRadius.md, paddingVertical: theme.spacing.md, alignItems: "center" },
  saveBtnDisabled: { opacity: 0.6 },
  saveText: { color: theme.colors.background, fontWeight: theme.fontWeight.bold, fontSize: theme.fontSize.md },
});
