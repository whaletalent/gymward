// Avaliação física no Perfil: IMC (com classificação) e kcal/dia estimadas, "Editar" leva a /assessment.
// Sem avaliação completa, cai no lembrete existente (o mesmo da Home).
import React from "react";
import { StyleSheet, View } from "react-native";
import { router } from "expo-router";
import { Text } from "../ui/Text";
import { PressableScale } from "../ui/PressableScale";
import { AssessmentReminderCard } from "../AssessmentReminderCard";
import { useAssessment } from "../../hooks/useAssessment";
import { age, bmi, bmiClass, bmr, tdee } from "../../utils/metrics";
import { theme } from "../../theme";

export function AssessmentCard() {
  const { data: assessment } = useAssessment();

  let metrics: { imc: string; imcClass: string; tdee: number } | null = null;
  if (
    assessment &&
    assessment.weightKg != null &&
    assessment.heightCm != null &&
    assessment.birthDate &&
    assessment.biologicalSex &&
    assessment.activityLevel
  ) {
    const imc = bmi(assessment.weightKg, assessment.heightCm);
    const b = bmr(
      assessment.weightKg,
      assessment.heightCm,
      age(assessment.birthDate),
      assessment.biologicalSex,
    );
    metrics = {
      imc: imc.toFixed(1),
      imcClass: bmiClass(imc),
      tdee: Math.round(tdee(b, assessment.activityLevel)),
    };
  }

  if (!metrics) return <AssessmentReminderCard style={styles.reminder} />;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text variant="display" accessibilityRole="header" style={styles.title}>
          Avaliação física
        </Text>
        <PressableScale
          onPress={() => router.push("/assessment")}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Editar avaliação física"
        >
          <Text style={styles.edit}>Editar</Text>
        </PressableScale>
      </View>
      <View style={styles.metrics}>
        <View style={styles.box}>
          <Text
            variant="display"
            tabular
            style={[styles.value, { color: theme.colors.green }]}
          >
            {metrics.imc}
          </Text>
          <Text style={styles.label}>IMC · {metrics.imcClass}</Text>
        </View>
        <View style={styles.box}>
          <Text
            variant="display"
            tabular
            style={[styles.value, { color: theme.colors.coral }]}
          >
            {metrics.tdee}
          </Text>
          <Text style={styles.label}>kcal/dia (estimado)</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  reminder: { marginBottom: 0 },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: 26,
    padding: 14,
    gap: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
  },
  title: { fontSize: 16, fontWeight: "700", color: theme.colors.text },
  edit: { fontSize: 14, fontWeight: "700", color: theme.colors.green },
  metrics: { flexDirection: "row", gap: 8 },
  box: {
    flex: 1,
    backgroundColor: theme.colors.elevated,
    borderRadius: 18,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  value: { fontSize: 22, fontWeight: "700" },
  label: { fontSize: 12, color: theme.colors.textSecondary },
});
