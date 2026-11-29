import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  LayoutChangeEvent,
  View,
  StyleSheet,
  TextInput,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import Animated, {
  LayoutAnimationConfig,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import Svg, { Defs, LinearGradient, Rect, Stop } from "react-native-svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Stack, router, useLocalSearchParams } from "expo-router";
import DraggableFlatList, {
  RenderItemParams,
  ScaleDecorator,
} from "react-native-draggable-flatlist";
import { Text } from "../../components/ui/Text";
import { TextField } from "../../components/ui/TextField";
import { Button } from "../../components/ui/Button";
import { Icon } from "../../components/ui/Icon";
import { PressableScale } from "../../components/ui/PressableScale";
import { Stepper, tileStyles } from "../../components/workout/Stepper";
import { theme } from "../../theme";
import { EASE_OUT } from "../../theme/motion";
import { useWorkoutDraft, EditorItem } from "../../stores/workoutDraftStore";
import { useSaveWorkout } from "../../hooks/useWorkouts";
import { fetchWorkout } from "../../services/workoutService";
import { useWeightText } from "../../hooks/useWeightText";
import { useTranslation } from "react-i18next";
import { catalogLabel } from "../../i18n/labels";

const BODY_MS = 240;

// Corpo expansível: anima a ALTURA real do container (a célula cresce e os vizinhos acompanham).
// O conteúdo é medido por onLayout num filho absoluto, então a altura animada não o afeta
// (sem laço medida↔animação). A 1ª medida (card aberto na montagem) entra sem animação.
function ExpandableBody({
  expanded,
  children,
}: {
  expanded: boolean;
  children: React.ReactNode;
}) {
  const reduced = useReducedMotion();
  // -1 = altura automática (card nascido aberto, antes da 1ª medida: sem frame de altura 0).
  const h = useSharedValue(expanded ? -1 : 0);
  const measured = useRef<number | null>(null);
  const expandedRef = useRef(expanded);
  expandedRef.current = expanded;
  const bornOpen = useRef(expanded);
  const [measuredOnce, setMeasuredOnce] = useState(!expanded);
  const [mounted, setMounted] = useState(expanded);

  const unmountIfCollapsed = useCallback(() => {
    if (!expandedRef.current) setMounted(false);
  }, []);

  useEffect(() => {
    if (expanded) {
      setMounted(true);
      if (measured.current != null) {
        h.set(
          reduced
            ? measured.current
            : withTiming(measured.current, {
                duration: BODY_MS,
                easing: EASE_OUT,
              }),
        );
      }
    } else if (reduced) {
      h.set(0);
      setMounted(false);
    } else {
      h.set(
        withTiming(0, { duration: BODY_MS, easing: EASE_OUT }, (finished) => {
          if (finished) scheduleOnRN(unmountIfCollapsed);
        }),
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expanded]);

  const onLayout = (e: LayoutChangeEvent) => {
    const next = e.nativeEvent.layout.height;
    const first = measured.current == null;
    if (!first && measured.current === next) return;
    measured.current = next;
    if (first) setMeasuredOnce(true);
    if (!expandedRef.current) return;
    // 1ª medida de um card que nasceu aberto: sem animação.
    h.set(
      (first && bornOpen.current) || reduced
        ? next
        : withTiming(next, { duration: BODY_MS, easing: EASE_OUT }),
    );
  };

  const style = useAnimatedStyle(() =>
    h.get() < 0 ? {} : { height: h.get() },
  );
  if (!mounted) return null;
  const autoHeight = !measuredOnce;
  return (
    <Animated.View style={[styles.bodyClip, style]}>
      <View
        style={[styles.bodyInner, autoHeight && styles.bodyInFlow]}
        onLayout={onLayout}
      >
        {children}
      </View>
    </Animated.View>
  );
}

export default function WorkoutEditorScreen() {
  const { t } = useTranslation(["workouts", "common"]);
  const { id } = useLocalSearchParams<{ id?: string }>();
  const insets = useSafeAreaInsets();
  const draft = useWorkoutDraft();
  const save = useSaveWorkout();
  const [loading, setLoading] = React.useState(false);
  const loadedFor = useRef<string | null>(null);
  // undefined = padrão (primeiro exercício aberto); null = todos recolhidos.
  const [expandedKey, setExpandedKey] = useState<string | null | undefined>(
    undefined,
  );
  const openKey =
    expandedKey === undefined ? (draft.items[0]?.key ?? null) : expandedKey;

  // Ao abrir para editar (id presente) e o rascunho não for desse treino, carrega do banco.
  useEffect(() => {
    if (id && draft.id !== id && loadedFor.current !== id) {
      loadedFor.current = id;
      setLoading(true);
      fetchWorkout(String(id))
        .then((w) => draft.loadFromWorkout(w))
        .catch(() =>
          Alert.alert(t("editor.errorTitle"), t("editor.loadFailed")),
        )
        .finally(() => setLoading(false));
    }
  }, [id, draft, t]);

  const onAddExercises = () =>
    router.push({
      pathname: "/workout/add-exercises",
      params: { from: "editor" },
    });

  const onSave = async () => {
    if (!draft.name.trim()) {
      Alert.alert(t("editor.errorTitle"), t("editor.nameRequired"));
      return;
    }
    if (draft.items.length === 0) {
      Alert.alert(t("editor.errorTitle"), t("editor.exercisesRequired"));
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
      Alert.alert(t("editor.errorTitle"), t("editor.saveFailed"));
    }
  };

  const onBack = () =>
    router.canGoBack() ? router.back() : router.replace("/workouts");
  const footerBottom = Math.max(insets.bottom, 12) + 16;

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <Stack.Screen options={{ headerShown: false }} />
        <ActivityIndicator color={theme.colors.green} size="large" />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <Stack.Screen options={{ headerShown: false }} />

      <View style={[styles.top, { paddingTop: insets.top + 12 }]}>
        <PressableScale
          style={styles.back}
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel={t("common:actions.back")}
        >
          <Icon
            name="chevron-left"
            size={20}
            color={theme.colors.text}
            strokeWidth={2}
          />
        </PressableScale>
        <Text variant="display" accessibilityRole="header" style={styles.title}>
          {draft.id ? t("editor.editTitle") : t("editor.newTitle")}
        </Text>
      </View>

      <LayoutAnimationConfig skipEntering>
        <DraggableFlatList<EditorItem>
          data={draft.items}
          keyExtractor={(item) => item.key}
          onDragEnd={({ data }) => draft.setItems(data)}
          containerStyle={styles.listContainer}
          contentContainerStyle={styles.list}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.header}>
              <TextField
                label={t("editor.nameLabel")}
                shape="rounded"
                placeholder={t("editor.namePlaceholder")}
                value={draft.name}
                onChangeText={draft.setName}
                containerStyle={styles.nameField}
                style={styles.nameInput}
              />
              <View style={styles.sectionRow}>
                <Text
                  variant="display"
                  accessibilityRole="header"
                  style={styles.sectionTitle}
                >
                  {t("editor.exercises")}{" "}
                  <Text variant="display" style={styles.sectionCount}>
                    ({draft.items.length})
                  </Text>
                </Text>
                <PressableScale
                  onPress={onAddExercises}
                  hitSlop={{ top: 12, bottom: 12, left: 8, right: 8 }}
                  accessibilityRole="button"
                  accessibilityLabel={t("editor.addExercises")}
                >
                  <Text style={styles.addLink}>
                    + {t("editor.addExercises")}
                  </Text>
                </PressableScale>
              </View>
            </View>
          }
          renderItem={({
            item,
            drag,
            isActive,
          }: RenderItemParams<EditorItem>) => (
            <ScaleDecorator>
              <EditorRow
                item={item}
                drag={drag}
                isActive={isActive}
                expanded={openKey === item.key}
                onToggle={() =>
                  setExpandedKey(openKey === item.key ? null : item.key)
                }
                onChange={(patch) => draft.updateItem(item.key, patch)}
                onRemove={() => draft.removeItem(item.key)}
              />
            </ScaleDecorator>
          )}
        />
      </LayoutAnimationConfig>

      <View style={[styles.footer, { paddingBottom: footerBottom }]}>
        <Svg
          style={styles.fade}
          width="100%"
          height="100%"
          preserveAspectRatio="none"
          pointerEvents="none"
        >
          <Defs>
            <LinearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
              <Stop
                offset="0"
                stopColor={theme.colors.ground}
                stopOpacity="0"
              />
              <Stop
                offset="0.45"
                stopColor={theme.colors.ground}
                stopOpacity="1"
              />
              <Stop
                offset="1"
                stopColor={theme.colors.ground}
                stopOpacity="1"
              />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height="100%" fill="url(#fade)" />
        </Svg>
        <Button
          title={save.isPending ? t("editor.saving") : t("editor.save")}
          size="lg"
          onPress={onSave}
          disabled={save.isPending}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

function EditorRow({
  item,
  drag,
  isActive,
  expanded,
  onToggle,
  onChange,
  onRemove,
}: {
  item: EditorItem;
  drag: () => void;
  isActive: boolean;
  expanded: boolean;
  onToggle: () => void;
  onChange: (patch: Partial<EditorItem>) => void;
  onRemove: () => void;
}) {
  const { t } = useTranslation(["workouts", "common"]);
  const isCardio = item.exercise.category === "Cardio";
  const summary = isCardio
    ? `${t("common:units.minutes", { value: item.durationMinutes ?? 10 })} · ${t("common:units.seconds", { value: item.restSeconds })}`
    : `${item.targetSets}x${item.targetReps} · ${t("common:units.seconds", { value: item.restSeconds })}`;

  return (
    <Animated.View
      style={[
        styles.card,
        expanded ? styles.cardOpen : styles.cardClosed,
        isActive && styles.cardActive,
      ]}
    >
      <View style={styles.cardHead}>
        <PressableScale
          onLongPress={drag}
          delayLongPress={150}
          hitSlop={{ top: 4, bottom: 4, left: 8, right: 8 }}
          style={styles.dragHandle}
          accessibilityRole="button"
          accessibilityLabel={t("editor.a11yDrag", {
            name: item.exercise.name,
          })}
        >
          <Icon
            name="drag"
            size={20}
            color={theme.colors.textMuted}
            strokeWidth={2}
          />
        </PressableScale>
        <PressableScale
          variant="card"
          onPress={onToggle}
          style={styles.headMain}
          accessibilityRole="button"
          accessibilityState={{ expanded }}
          accessibilityLabel={t(
            expanded ? "editor.a11yCollapse" : "editor.a11yExpand",
            { name: item.exercise.name },
          )}
        >
          <Text variant="display" style={styles.name} numberOfLines={1}>
            {item.exercise.name}
          </Text>
          {isCardio ? (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {catalogLabel("category", "Cardio")}
              </Text>
            </View>
          ) : null}
          {expanded ? null : <Text style={styles.summary}>{summary}</Text>}
        </PressableScale>
        {expanded ? (
          <PressableScale
            onPress={onRemove}
            hitSlop={4}
            style={styles.remove}
            accessibilityRole="button"
            accessibilityLabel={t("editor.a11yRemove", {
              name: item.exercise.name,
            })}
          >
            <Icon
              name="close"
              size={14}
              color={theme.colors.coral}
              strokeWidth={2.6}
            />
          </PressableScale>
        ) : null}
      </View>

      <ExpandableBody expanded={expanded}>
        <View style={styles.grid}>
          {isCardio ? (
            <Stepper
              label={t("editor.minutes")}
              value={item.durationMinutes ?? 10}
              max={120}
              onChange={(v) => onChange({ durationMinutes: v })}
            />
          ) : (
            <>
              <Stepper
                label={t("editor.sets")}
                value={item.targetSets}
                max={10}
                onChange={(v) => onChange({ targetSets: v })}
              />
              <Stepper
                label={t("editor.reps")}
                value={item.targetReps}
                max={50}
                onChange={(v) => onChange({ targetReps: v })}
              />
              <View style={tileStyles.tile}>
                <Text style={tileStyles.label}>{t("editor.weightKg")}</Text>
                <WeightField
                  value={item.targetWeight ?? null}
                  onChange={(w) => onChange({ targetWeight: w })}
                />
              </View>
            </>
          )}
          <Stepper
            label={t("editor.restSeconds")}
            value={item.restSeconds}
            step={15}
            min={0}
            max={300}
            onChange={(v) => onChange({ restSeconds: v })}
          />
        </View>
      </ExpandableBody>
    </Animated.View>
  );
}

// Peso do alvo com decimal ("62,5"/"62.5") — lógica de texto em useWeightText.
function WeightField({
  value,
  onChange,
}: {
  value: number | null;
  onChange: (w: number | null) => void;
}) {
  const { t } = useTranslation(["workouts", "common"]);
  const { text, onChangeText, commit } = useWeightText(value, onChange);

  return (
    <TextInput
      style={styles.weightInput}
      keyboardType="decimal-pad"
      placeholder="—"
      placeholderTextColor={theme.colors.textMuted}
      accessibilityLabel={t("editor.a11yWeight")}
      value={text}
      onChangeText={onChangeText}
      onBlur={commit}
      onSubmitEditing={commit}
    />
  );
}

const FOOTER_FADE = 40;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.ground },
  center: { alignItems: "center", justifyContent: "center" },
  top: {
    paddingHorizontal: 20,
    paddingBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  back: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { flex: 1, fontSize: 24, color: theme.colors.text, fontWeight: "700" },
  listContainer: { flex: 1 },
  list: { paddingHorizontal: 20, paddingBottom: 24 },
  header: { gap: 14, marginBottom: 14 },
  nameField: { marginBottom: 0 },
  nameInput: { fontFamily: theme.fonts.display600, fontSize: 17 },
  sectionRow: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
  },
  sectionTitle: { fontSize: 18, fontWeight: "700", color: theme.colors.text },
  sectionCount: { fontSize: 18, fontWeight: "700", color: theme.colors.green },
  addLink: { fontSize: 14, fontWeight: "700", color: theme.colors.green },
  card: {
    backgroundColor: theme.colors.surface,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: theme.colors.greenClear,
    overflow: "hidden",
  },
  cardOpen: { borderRadius: 26 },
  cardClosed: { borderRadius: 22 },
  cardActive: { borderColor: theme.colors.green },
  cardHead: { flexDirection: "row", alignItems: "center", gap: 10 },
  dragHandle: {
    width: 28,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  headMain: {
    flex: 1,
    minWidth: 0,
    minHeight: 36,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  name: { flex: 1, fontSize: 16, fontWeight: "700", color: theme.colors.text },
  summary: {
    fontSize: 13,
    fontWeight: "600",
    color: theme.colors.textSecondary,
  },
  badge: {
    height: 24,
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: theme.colors.sage,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: { fontSize: 12, fontWeight: "700", color: theme.colors.onAccent },
  remove: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.colors.elevated,
    alignItems: "center",
    justifyContent: "center",
  },
  bodyClip: { overflow: "hidden" },
  bodyInner: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    paddingTop: 12,
  },
  bodyInFlow: { position: "relative" },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  weightInput: {
    height: 44,
    padding: 0,
    fontFamily: theme.fonts.display700,
    fontSize: 20,
    color: theme.colors.text,
    fontVariant: ["tabular-nums"],
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 8,
    backgroundColor: theme.colors.ground,
  },
  fade: {
    position: "absolute",
    left: 0,
    right: 0,
    top: -FOOTER_FADE,
    height: FOOTER_FADE + 8,
  },
});
