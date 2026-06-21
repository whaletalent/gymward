// app/src/app/assessment.tsx
import React, { useEffect, useRef, useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { Text } from "../components/ui/Text";
import { Stack, router } from "expo-router";
import { theme } from "../theme";
import { useAssessment, useSaveAssessment } from "../hooks/useAssessment";
import {
  ActivityLevel,
  BiologicalSex,
  Goal,
  SaveAssessmentInput,
  TrainingExperience,
} from "../types";

const headerOptions = {
  headerShown: true,
  title: "Avaliação física",
  headerStyle: { backgroundColor: theme.colors.surface },
  headerTintColor: theme.colors.text,
};

const SEX_OPTS: { key: BiologicalSex; label: string }[] = [
  { key: "masculino", label: "Masculino" },
  { key: "feminino", label: "Feminino" },
];
const ACTIVITY_OPTS: { key: ActivityLevel; label: string }[] = [
  { key: "sedentario", label: "Sedentário" },
  { key: "leve", label: "Levemente ativo" },
  { key: "moderado", label: "Moderadamente ativo" },
  { key: "ativo", label: "Ativo" },
  { key: "muito_ativo", label: "Muito ativo" },
];
const GOAL_OPTS: { key: Goal; label: string }[] = [
  { key: "perder", label: "Perder peso" },
  { key: "manter", label: "Manter" },
  { key: "ganhar", label: "Ganhar massa" },
];
const EXP_OPTS: { key: TrainingExperience; label: string }[] = [
  { key: "nao_treino", label: "Não treino" },
  { key: "ate_6m", label: "Até 6 meses" },
  { key: "6_12m", label: "6 a 12 meses" },
  { key: "1_2a", label: "1 a 2 anos" },
  { key: "2a_mais", label: "Mais de 2 anos" },
];
const POSTURE_OPTS: { key: string; label: string }[] = [
  { key: "ombros_desalinhados", label: "Ombros desalinhados" },
  { key: "escoliose", label: "Escoliose" },
  { key: "hiperlordose", label: "Hiperlordose" },
  { key: "cifose", label: "Cifose" },
  { key: "inclinacao_pelvica", label: "Inclinação pélvica" },
  { key: "assimetrias_musculares", label: "Assimetrias musculares" },
];

// "DD/MM/AAAA" -> "AAAA-MM-DD" (ou null se inválido).
function parseBrDate(s: string): string | null {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s.trim());
  if (!m) return null;
  const [, dd, mm, yyyy] = m;
  const d = new Date(`${yyyy}-${mm}-${dd}T00:00:00`);
  if (
    d.getFullYear() !== Number(yyyy) ||
    d.getMonth() + 1 !== Number(mm) ||
    d.getDate() !== Number(dd)
  )
    return null;
  return `${yyyy}-${mm}-${dd}`;
}
// "AAAA-MM-DD" -> "DD/MM/AAAA"
function isoToBr(iso: string | null): string {
  if (!iso) return "";
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : "";
}
// Máscara progressiva enquanto digita.
function maskBrDate(s: string): string {
  const digits = s.replace(/\D/g, "").slice(0, 8);
  const parts = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 8)].filter(Boolean);
  return parts.join("/");
}

export default function AssessmentScreen() {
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

  // Pré-preenche com os dados existentes uma vez carregados. O guard evita que um
  // refetch em background sobrescreva edições não salvas (preenche só uma vez por montagem).
  const prefilled = useRef(false);
  useEffect(() => {
    if (prefilled.current || !existing) return;
    prefilled.current = true;
    if (existing.weightKg != null) setWeight(String(existing.weightKg));
    if (existing.heightCm != null) setHeight(String(existing.heightCm));
    setBirth(isoToBr(existing.birthDate));
    setSex(existing.biologicalSex);
    setActivity(existing.activityLevel);
    setGoal(existing.goal);
    setExp(existing.trainingExperience);
    setPosture(existing.posturalConditions ?? []);
  }, [existing]);

  function togglePosture(key: string) {
    setPosture((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  }

  async function handleSave() {
    setError("");
    const w = weight ? Number(weight.replace(",", ".")) : null;
    const h = height ? Number(height.replace(",", ".")) : null;
    if (w != null && (!Number.isFinite(w) || w <= 0 || w > 400)) {
      setError("Peso inválido.");
      return;
    }
    if (h != null && (!Number.isFinite(h) || h <= 0 || h > 260)) {
      setError("Altura inválida (em cm).");
      return;
    }
    let birthIso: string | null = null;
    if (birth) {
      birthIso = parseBrDate(birth);
      if (!birthIso) {
        setError("Data de nascimento inválida (DD/MM/AAAA).");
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
    } catch (e) {
      setError("Não foi possível salvar. Tente novamente.");
    }
  }

  if (isLoading) {
    return (
      <View style={[styles.container, styles.center]}>
        <Stack.Screen options={headerOptions} />
        <ActivityIndicator color={theme.colors.primary} size="large" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Stack.Screen options={headerOptions} />

      <Text style={styles.lead}>
        Esses dados ajudam o app a estimar suas métricas (IMC, gasto calórico) e calorias por
        exercício. São privados — só você vê.
      </Text>

      <Text style={styles.label}>Peso (kg)</Text>
      <TextInput
        style={styles.input}
        value={weight}
        onChangeText={setWeight}
        keyboardType="numeric"
        placeholder="ex.: 80"
        placeholderTextColor={theme.colors.textMuted}
      />

      <Text style={styles.label}>Altura (cm)</Text>
      <TextInput
        style={styles.input}
        value={height}
        onChangeText={setHeight}
        keyboardType="numeric"
        placeholder="ex.: 180"
        placeholderTextColor={theme.colors.textMuted}
      />

      <Text style={styles.label}>Data de nascimento</Text>
      <TextInput
        style={styles.input}
        value={birth}
        onChangeText={(t) => setBirth(maskBrDate(t))}
        keyboardType="numeric"
        placeholder="DD/MM/AAAA"
        placeholderTextColor={theme.colors.textMuted}
        maxLength={10}
      />

      <Text style={styles.label}>Sexo biológico</Text>
      <View style={styles.optsRow}>
        {SEX_OPTS.map((o) => (
          <Chip key={o.key} label={o.label} active={sex === o.key} onPress={() => setSex(o.key)} />
        ))}
      </View>

      <Text style={styles.label}>Nível de atividade</Text>
      <View style={styles.optsRow}>
        {ACTIVITY_OPTS.map((o) => (
          <Chip key={o.key} label={o.label} active={activity === o.key} onPress={() => setActivity(o.key)} />
        ))}
      </View>

      <Text style={styles.label}>Objetivo (opcional)</Text>
      <View style={styles.optsRow}>
        {GOAL_OPTS.map((o) => (
          <Chip key={o.key} label={o.label} active={goal === o.key} onPress={() => setGoal(goal === o.key ? null : o.key)} />
        ))}
      </View>

      <Text style={styles.label}>Experiência de treino (opcional)</Text>
      <View style={styles.optsRow}>
        {EXP_OPTS.map((o) => (
          <Chip key={o.key} label={o.label} active={exp === o.key} onPress={() => setExp(exp === o.key ? null : o.key)} />
        ))}
      </View>

      <Text style={styles.label}>Condições posturais (opcional)</Text>
      <View style={styles.optsRow}>
        {POSTURE_OPTS.map((o) => (
          <Chip key={o.key} label={o.label} active={posture.includes(o.key)} onPress={() => togglePosture(o.key)} />
        ))}
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity
        style={[styles.saveBtn, save.isPending && styles.saveBtnDisabled]}
        onPress={handleSave}
        disabled={save.isPending}
        activeOpacity={0.8}
      >
        <Text style={styles.saveBtnText}>{save.isPending ? "Salvando..." : "Salvar"}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function Chip({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity
      style={[styles.chip, active && styles.chipActive]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.lg, paddingBottom: theme.spacing.xxl },
  center: { alignItems: "center", justifyContent: "center" },
  lead: { fontSize: theme.fontSize.sm, color: theme.colors.textSecondary, marginBottom: theme.spacing.lg, lineHeight: 20 },
  label: { fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.semibold, color: theme.colors.text, marginBottom: theme.spacing.sm, marginTop: theme.spacing.md },
  input: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    color: theme.colors.text,
    fontSize: theme.fontSize.md,
    borderWidth: 1,
    borderColor: theme.colors.surfaceLight,
  },
  optsRow: { flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.sm },
  chip: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.surfaceLight,
  },
  chipActive: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary },
  chipText: { fontSize: theme.fontSize.sm, color: theme.colors.textSecondary },
  chipTextActive: { color: theme.colors.background, fontWeight: theme.fontWeight.bold },
  error: { color: theme.colors.danger, fontSize: theme.fontSize.sm, marginTop: theme.spacing.md },
  saveBtn: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.md,
    paddingVertical: theme.spacing.md,
    alignItems: "center",
    marginTop: theme.spacing.xl,
  },
  saveBtnDisabled: { opacity: 0.6 },
  saveBtnText: { fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold, color: theme.colors.background },
});
