import React, { useState } from "react";
import {
  View,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import Animated from "react-native-reanimated";
import Svg, { Defs, LinearGradient, Rect, Stop } from "react-native-svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { Text } from "../../components/ui/Text";
import { TextField } from "../../components/ui/TextField";
import { Chip } from "../../components/ui/Chip";
import { Checkbox } from "../../components/ui/Checkbox";
import { Button } from "../../components/ui/Button";
import { Icon } from "../../components/ui/Icon";
import { PressableScale } from "../../components/ui/PressableScale";
import { theme } from "../../theme";
import { COLOR_TRANSITION } from "../../theme/motion";
import { MuscleGroup, Exercise } from "../../types";
import { useExercises } from "../../hooks/useExercises";
import { ExerciseImage } from "../../components/ExerciseImage";
import { useWorkoutDraft } from "../../stores/workoutDraftStore";
import { useTranslation } from "react-i18next";
import { catalogLabel } from "../../i18n/labels";

const MUSCLES: MuscleGroup[] = [
  "Peito",
  "Costas",
  "Ombros",
  "Bíceps",
  "Tríceps",
  "Antebraço",
  "Abdômen",
  "Quadríceps",
  "Posterior",
  "Glúteos",
  "Panturrilha",
];

export default function AddExercisesScreen() {
  const { t } = useTranslation(["workouts", "common"]);
  const insets = useSafeAreaInsets();
  // Aberto pelo editor: volta para ele (que lê o rascunho) em vez de empilhar outro editor.
  const { from } = useLocalSearchParams<{ from?: string }>();
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleGroup | null>(
    null,
  );
  const [search, setSearch] = useState("");
  const [picked, setPicked] = useState<Record<string, Exercise>>({});

  const { data: exercises } = useExercises({
    muscleGroup: selectedMuscle || undefined,
    search: search || undefined,
  });
  const draftItems = useWorkoutDraft((s) => s.items);
  const addExercises = useWorkoutDraft((s) => s.addExercises);

  const alreadyIn = new Set(draftItems.map((i) => i.key));
  const inWorkoutMuscles = new Set(
    draftItems.map((i) => i.exercise.muscleGroup),
  );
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
    if (from === "editor" && router.canGoBack()) router.back();
    else router.replace("/workout/create");
  };

  const handleSelectMuscle = (muscle: MuscleGroup) => {
    setSelectedMuscle(selectedMuscle === muscle ? null : muscle);
    setSearch("");
  };

  const footerBottom = Math.max(insets.bottom, 12) + 16;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <Stack.Screen options={{ headerShown: false }} />

      <View style={[styles.top, { paddingTop: insets.top + 12 }]}>
        <View style={styles.topRow}>
          <PressableScale
            style={styles.back}
            onPress={() =>
              router.canGoBack()
                ? router.back()
                : router.replace("/workout/create")
            }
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
          <Text
            variant="display"
            accessibilityRole="header"
            style={styles.title}
          >
            {t("picker.title")}
          </Text>
        </View>

        <TextField
          placeholder={t("picker.searchPlaceholder")}
          value={search}
          onChangeText={(text) => {
            setSearch(text);
            setSelectedMuscle(null);
          }}
          accessibilityLabel={t("picker.searchLabel")}
          returnKeyType="search"
          containerStyle={styles.searchField}
          leftIcon="search"
        />
      </View>

      <FlatList
        data={exercises || []}
        keyExtractor={(item) => item.id}
        style={styles.listFlex}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          !search ? (
            <View style={styles.musclesBlock}>
              <Text variant="display" style={styles.sectionLabel}>
                {t("picker.tapMuscle")}
              </Text>
              <View style={styles.chips}>
                {MUSCLES.map((m) => (
                  <Chip
                    key={m}
                    label={catalogLabel("muscle", m)}
                    tone={inWorkoutMuscles.has(m) ? "blue" : "neutral"}
                    selected={selectedMuscle === m}
                    onPress={() => handleSelectMuscle(m)}
                  />
                ))}
              </View>
            </View>
          ) : null
        }
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const isPicked = !!picked[item.id];
          const isInWorkout = alreadyIn.has(item.id);
          return (
            <Animated.View
              style={[
                styles.row,
                {
                  borderColor: isPicked
                    ? theme.colors.green
                    : theme.colors.greenClear,
                },
                isInWorkout ? styles.rowLocked : null,
                COLOR_TRANSITION,
              ]}
            >
              <PressableScale
                variant="card"
                haptic="select"
                style={styles.rowMain}
                onPress={() => toggle(item)}
                disabled={isInWorkout}
                accessibilityRole="button"
                accessibilityState={{
                  selected: isPicked,
                  disabled: isInWorkout,
                }}
                accessibilityLabel={item.name}
              >
                <Checkbox
                  checked={isPicked || isInWorkout}
                  disabled={isInWorkout}
                />
                <View style={styles.tile}>
                  <ExerciseImage imageUrl={item.imageUrl} size={52} />
                </View>
                <View style={styles.info}>
                  <Text style={styles.name} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={styles.meta} numberOfLines={1}>
                    {catalogLabel("muscle", item.muscleGroup)} ·{" "}
                    {catalogLabel("equipment", item.equipment)}
                    {isInWorkout ? ` · ${t("picker.alreadyIn")}` : ""}
                  </Text>
                </View>
              </PressableScale>
              <PressableScale
                style={styles.detail}
                onPress={() =>
                  router.push({
                    pathname: "/exercise/[id]",
                    params: { id: item.id },
                  })
                }
                accessibilityRole="button"
                accessibilityLabel={t("picker.a11yDetails", {
                  name: item.name,
                })}
              >
                <Icon
                  name="chevron-right"
                  size={18}
                  color={theme.colors.textSecondary}
                  strokeWidth={2}
                />
              </PressableScale>
            </Animated.View>
          );
        }}
        ListEmptyComponent={
          <Text style={styles.empty}>
            {search ? t("picker.noResults") : t("picker.selectMuscle")}
          </Text>
        }
      />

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
        <Text variant="display" style={styles.count}>
          <Text variant="display" style={styles.countNum}>
            {pickedCount}
          </Text>{" "}
          {t("picker.selected", { count: pickedCount })}
        </Text>
        <Button
          title={
            pickedCount === 0
              ? t("picker.selectExercises")
              : t("picker.add", { count: pickedCount })
          }
          size="lg"
          onPress={onConfirm}
          disabled={pickedCount === 0}
          style={styles.cta}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const FOOTER_FADE = 40;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.ground },
  top: { paddingHorizontal: 20, gap: 14, paddingBottom: 14 },
  topRow: { flexDirection: "row", alignItems: "center", gap: 14 },
  back: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { flex: 1, fontSize: 22, color: theme.colors.text, fontWeight: "700" },
  searchField: { marginBottom: 0 },
  listFlex: { flex: 1 },
  list: { paddingHorizontal: 20, paddingBottom: 24 },
  musclesBlock: { gap: 10, marginBottom: 14 },
  sectionLabel: {
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 1.56,
    textTransform: "uppercase",
    color: theme.colors.textSecondary,
  },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 7 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.tile,
    borderWidth: 1,
    paddingVertical: 10,
    paddingLeft: 12,
    paddingRight: 4,
    marginBottom: 8,
  },
  rowLocked: { opacity: 0.55 },
  rowMain: {
    flex: 1,
    minWidth: 0,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  tile: {
    width: 52,
    height: 52,
    borderRadius: theme.radius.tileSm,
    overflow: "hidden",
  },
  info: { flex: 1, gap: 2 },
  name: { fontSize: 15, fontWeight: "700", color: theme.colors.text },
  meta: { fontSize: 13, color: theme.colors.textSecondary },
  detail: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  empty: {
    color: theme.colors.textMuted,
    textAlign: "center",
    marginTop: 24,
    fontSize: theme.fontSize.md,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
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
  count: { fontSize: 15, fontWeight: "700", color: theme.colors.textSecondary },
  countNum: { fontSize: 20, fontWeight: "700", color: theme.colors.green },
  cta: { flex: 1 },
});
