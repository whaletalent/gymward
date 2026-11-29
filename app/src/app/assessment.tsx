// app/src/app/assessment.tsx
import React, { useEffect, useRef, useState } from "react";
import { View, StyleSheet, ActivityIndicator } from "react-native";
import Animated from "react-native-reanimated";
import Svg, { Defs, LinearGradient, Rect, Stop } from "react-native-svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text } from "../components/ui/Text";
import { Stack, router } from "expo-router";
import { theme } from "../theme";
import { TextField } from "../components/ui/TextField";
import { SegmentedControl } from "../components/ui/SegmentedControl";
import { Chip } from "../components/ui/Chip";
import { Button } from "../components/ui/Button";
import { Icon } from "../components/ui/Icon";
import { PressableScale } from "../components/ui/PressableScale";
import { FormScreen } from "../components/ui/FormScreen";
import { riseIn } from "../components/ui/entering";
import { useAssessment, useSaveAssessment } from "../hooks/useAssessment";
import {
  ActivityLevel,
  BiologicalSex,
  Goal,
  SaveAssessmentInput,
  TrainingExperience,
} from "../types";
import { useTranslation } from "react-i18next";
import type { AppLanguage } from "../i18n";
import { useLanguage } from "../i18n/useLanguage";

const SEX_KEYS: BiologicalSex[] = ["masculino", "feminino"];
const ACTIVITY_KEYS: ActivityLevel[] = [
  "sedentario",
  "leve",
  "moderado",
  "ativo",
  "muito_ativo",
];
const GOAL_KEYS: Goal[] = ["perder", "manter", "ganhar"];
const EXP_KEYS: TrainingExperience[] = [
  "nao_treino",
  "ate_6m",
  "6_12m",
  "1_2a",
  "2a_mais",
];
// Stored values (saved to the DB as-is); only the labels are translated.
const POSTURE_KEYS = [
  "ombros_desalinhados",
  "escoliose",
  "hiperlordose",
  "cifose",
  "inclinacao_pelvica",
  "assimetrias_musculares",
] as const;

// Birth date as typed: DD/MM/YYYY in Portuguese, MM/DD/YYYY in English. Stored as ISO YYYY-MM-DD.
function parseDisplayDate(s: string, lang: AppLanguage): string | null {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s.trim());
  if (!m) return null;
  const [, a, b, yyyy] = m;
  const [dd, mm] = lang === "en" ? [b, a] : [a, b];
  const d = new Date(`${yyyy}-${mm}-${dd}T00:00:00`);
  if (
    d.getFullYear() !== Number(yyyy) ||
    d.getMonth() + 1 !== Number(mm) ||
    d.getDate() !== Number(dd)
  )
    return null;
  return `${yyyy}-${mm}-${dd}`;
}
// "YYYY-MM-DD" -> display order of the language.
function isoToDisplay(iso: string | null, lang: AppLanguage): string {
  if (!iso) return "";
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!m) return "";
  return lang === "en" ? `${m[2]}/${m[3]}/${m[1]}` : `${m[3]}/${m[2]}/${m[1]}`;
}
// Máscara progressiva enquanto digita.
function maskDate(s: string): string {
  const digits = s.replace(/\D/g, "").slice(0, 8);
  const parts = [
    digits.slice(0, 2),
    digits.slice(2, 4),
    digits.slice(4, 8),
  ].filter(Boolean);
  return parts.join("/");
}

export default function AssessmentScreen() {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation(["assessment", "common"]);
  const lang = useLanguage();
  const { data: existing, isLoading } = useAssessment();
  const save = useSaveAssessment();

  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [birth, setBirth] = useState("");
  const [sex, setSex] = useState<BiologicalSex | null>(null);
  const [activity, setActivity] = useState<ActivityLevel | null>(null);
  const [goal, setGoal] = useState<Goal | null>(null);
  const [exp, setExp] = useState<TrainingExperience | null>(null);
  const [posture, setPosture] = useState<string[]>([]);
  const [error, setError] = useState("");

  // Language switched mid-edit: re-order a typed birth date (DD/MM ↔ MM/DD).
  const prevLang = useRef(lang);
  useEffect(() => {
    if (prevLang.current === lang) return;
    const from = prevLang.current;
    prevLang.current = lang;
    setBirth((b) => {
      const iso = parseDisplayDate(b, from);
      return iso ? isoToDisplay(iso, lang) : b;
    });
  }, [lang]);

  // Pré-preenche com os dados existentes uma vez carregados. O guard evita que um
  // refetch em background sobrescreva edições não salvas (preenche só uma vez por montagem).
  const prefilled = useRef(false);
  useEffect(() => {
    if (prefilled.current || !existing) return;
    prefilled.current = true;
    if (existing.weightKg != null) setWeight(String(existing.weightKg));
    if (existing.heightCm != null) setHeight(String(existing.heightCm));
    setBirth(isoToDisplay(existing.birthDate, lang));
    setSex(existing.biologicalSex);
    setActivity(existing.activityLevel);
    setGoal(existing.goal);
    setExp(existing.trainingExperience);
    setPosture(existing.posturalConditions ?? []);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- prefill once, in the language of that moment
  }, [existing]);

  function togglePosture(key: string) {
    setPosture((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  }

  async function handleSave() {
    setError("");
    const w = weight ? Number(weight.replace(",", ".")) : null;
    const h = height ? Number(height.replace(",", ".")) : null;
    if (w != null && (!Number.isFinite(w) || w <= 0 || w > 400)) {
      setError(t("errors.weight"));
      return;
    }
    if (h != null && (!Number.isFinite(h) || h <= 0 || h > 260)) {
      setError(t("errors.height"));
      return;
    }
    let birthIso: string | null = null;
    if (birth) {
      birthIso = parseDisplayDate(birth, lang);
      if (!birthIso) {
        setError(t("errors.birth", { format: t("datePlaceholder") }));
        return;
      }
    }
    const input: SaveAssessmentInput = {
      weightKg: w,
      heightCm: h,
      birthDate: birthIso,
      biologicalSex: sex,
      activityLevel: activity,
      goal,
      trainingExperience: exp,
      posturalConditions: posture,
    };
    try {
      await save.mutateAsync(input);
      router.back();
    } catch {
      setError(t("errors.save"));
    }
  }

  if (isLoading) {
    return (
      <View style={[styles.container, styles.center]}>
        <Stack.Screen options={{ headerShown: false }} />
        <View
          style={[styles.topRow, styles.loadingTop, { top: insets.top + 12 }]}
        >
          <PressableScale
            style={styles.back}
            onPress={() =>
              router.canGoBack()
                ? router.back()
                : router.replace("/(tabs)/profile")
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
            {t("title")}
          </Text>
        </View>
        <ActivityIndicator color={theme.colors.green} size="large" />
      </View>
    );
  }

  const sexIndex = sex ? SEX_KEYS.indexOf(sex) : -1;

  return (
    <FormScreen
      topGap={12}
      // The footer fade overlaps the last FOOTER_FADE px of the scroll: pad by it so the last chips stay clear.
      bottomGap={FOOTER_FADE}
      contentContainerStyle={styles.scroll}
      footer={
        <View style={styles.footer}>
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
          <View style={styles.errorSlot}>
            {error ? (
              <Text
                accessibilityRole="alert"
                accessibilityLiveRegion="polite"
                style={styles.error}
              >
                {error}
              </Text>
            ) : null}
          </View>
          <Button
            title={t("common:actions.save")}
            size="lg"
            onPress={handleSave}
            loading={save.isPending}
          />
        </View>
      }
    >
      <Stack.Screen options={{ headerShown: false }} />
      <Animated.View entering={riseIn(0)} style={styles.topRow}>
        <PressableScale
          style={styles.back}
          onPress={() =>
            router.canGoBack()
              ? router.back()
              : router.replace("/(tabs)/profile")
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
        <Text variant="display" accessibilityRole="header" style={styles.title}>
          {t("title")}
        </Text>
      </Animated.View>

      <Animated.View entering={riseIn(1)} style={styles.lead}>
        <Icon
          name="lock"
          size={22}
          color={theme.colors.onAccent}
          strokeWidth={2}
        />
        <Text style={styles.leadText}>{t("lead")}</Text>
      </Animated.View>

      <Animated.View entering={riseIn(2)} style={styles.fieldsRow}>
        <TextField
          label={t("fields.weight")}
          value={weight}
          onChangeText={setWeight}
          keyboardType="numeric"
          placeholder={t("fields.weightPlaceholder")}
          shape="rounded"
          style={styles.numInput}
          containerStyle={styles.fieldCell}
        />
        <TextField
          label={t("fields.height")}
          value={height}
          onChangeText={setHeight}
          keyboardType="numeric"
          placeholder={t("fields.heightPlaceholder")}
          shape="rounded"
          style={styles.numInput}
          containerStyle={styles.fieldCell}
        />
        <TextField
          label={t("fields.birth")}
          value={birth}
          onChangeText={(v) => setBirth(maskDate(v))}
          keyboardType="numeric"
          placeholder={t("datePlaceholder")}
          maxLength={10}
          shape="rounded"
          style={styles.dateInput}
          containerStyle={styles.fieldCell}
        />
      </Animated.View>

      <Animated.View entering={riseIn(3)} style={styles.group}>
        <SectionLabel>{t("sections.sex")}</SectionLabel>
        <SegmentedControl
          options={SEX_KEYS.map((k) => t(`sex.${k}`))}
          value={sexIndex}
          onChange={(i) => setSex(SEX_KEYS[i])}
        />
      </Animated.View>

      <View style={styles.group}>
        <SectionLabel>{t("sections.activity")}</SectionLabel>
        <View style={styles.optsRow}>
          {ACTIVITY_KEYS.map((k) => (
            <Chip
              key={k}
              label={t(`activity.${k}`)}
              accent={theme.colors.green}
              size="md"
              selected={activity === k}
              onPress={() => setActivity(k)}
            />
          ))}
        </View>
      </View>

      <View style={styles.group}>
        <SectionLabel optional>{t("sections.goal")}</SectionLabel>
        <View style={styles.goalGrid}>
          {GOAL_KEYS.map((k) => {
            const on = goal === k;
            return (
              <PressableScale
                key={k}
                haptic="select"
                style={[styles.goalTile, on ? styles.goalTileOn : null]}
                onPress={() => setGoal(on ? null : k)}
                accessibilityRole="button"
                accessibilityState={{ selected: on }}
              >
                <Text style={[styles.goalText, on ? styles.goalTextOn : null]}>
                  {t(`goal.${k}`)}
                </Text>
              </PressableScale>
            );
          })}
        </View>
      </View>

      <View style={styles.group}>
        <SectionLabel optional>{t("sections.experience")}</SectionLabel>
        <View style={styles.optsRow}>
          {EXP_KEYS.map((k) => (
            <Chip
              key={k}
              label={t(`experience.${k}`)}
              accent={theme.colors.green}
              size="md"
              selected={exp === k}
              onPress={() => setExp(exp === k ? null : k)}
            />
          ))}
        </View>
      </View>

      <View style={styles.group}>
        <SectionLabel optional>{t("sections.posture")}</SectionLabel>
        <View style={styles.optsRow}>
          {POSTURE_KEYS.map((k) => (
            <Chip
              key={k}
              label={t(`posture.${k}`)}
              accent={theme.colors.coral}
              size="md"
              selected={posture.includes(k)}
              onPress={() => togglePosture(k)}
            />
          ))}
        </View>
      </View>
    </FormScreen>
  );
}

function SectionLabel({
  children,
  optional,
}: {
  children: string;
  optional?: boolean;
}) {
  const { t } = useTranslation(["assessment", "common"]);
  return (
    <Text style={styles.sectionLabel}>
      {children}
      {optional ? <Text style={styles.optional}> {t("optional")}</Text> : null}
    </Text>
  );
}

const FOOTER_FADE = 40;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.ground },
  center: { alignItems: "center", justifyContent: "center" },
  scroll: { paddingHorizontal: 20, gap: 16 },
  loadingTop: { position: "absolute", left: 20, right: 20 },
  topRow: { flexDirection: "row", alignItems: "center", gap: 14 },
  back: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontSize: 24, color: theme.colors.text, fontWeight: "700" },
  lead: {
    backgroundColor: theme.colors.sage,
    borderRadius: 24,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  leadText: {
    flex: 1,
    fontSize: 13.5,
    lineHeight: 18,
    fontWeight: "500",
    color: theme.colors.onAccent,
  },
  fieldsRow: { flexDirection: "row", gap: 10 },
  fieldCell: { flex: 1, marginBottom: 0 },
  numInput: {
    paddingHorizontal: 14,
    fontFamily: theme.fonts.display700,
    fontSize: 18,
  },
  dateInput: { paddingHorizontal: 10, fontSize: 14 },
  group: { gap: 8 },
  sectionLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: theme.colors.chipText,
  },
  optional: { color: theme.colors.textMuted, fontWeight: "500" },
  optsRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  // FormScreen adds the bottom safe-area inset (min 12) below this.
  footer: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
    backgroundColor: theme.colors.ground,
  },
  fade: {
    position: "absolute",
    left: 0,
    right: 0,
    top: -FOOTER_FADE,
    height: FOOTER_FADE + 8,
  },
  goalGrid: { flexDirection: "row", gap: 8 },
  goalTile: {
    flex: 1,
    height: 64,
    borderRadius: 20,
    backgroundColor: theme.colors.surface,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
  },
  goalTileOn: { backgroundColor: theme.colors.yellow },
  goalText: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.chipText,
    textAlign: "center",
  },
  goalTextOn: { color: theme.colors.onAccent, fontWeight: "700" },
  errorSlot: { minHeight: 20, justifyContent: "center", marginBottom: 8 },
  error: {
    color: theme.colors.coral,
    fontSize: theme.fontSize.sm,
    textAlign: "center",
  },
});
