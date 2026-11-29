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
import { useTranslation } from "react-i18next";
import { formatNumber } from "../../i18n/format";

export function AssessmentCard() {
  const { t } = useTranslation(["assessment", "common"]);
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
      imc: formatNumber(imc, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      }),
      imcClass: t(`bmiClass.${bmiClass(imc)}`),
      tdee: Math.round(tdee(b, assessment.activityLevel)),
    };
  }

  if (!metrics) return <AssessmentReminderCard style={styles.reminder} />;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text variant="display" accessibilityRole="header" style={styles.title}>
          {t("title")}
        </Text>
        <PressableScale
          onPress={() => router.push("/assessment")}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel={t("card.editA11y")}
        >
          <Text style={styles.edit}>{t("common:actions.edit")}</Text>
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
          <Text style={styles.label}>
            {t("card.bmi", { class: metrics.imcClass })}
          </Text>
        </View>
        <View style={styles.box}>
          <Text
            variant="display"
            tabular
            style={[styles.value, { color: theme.colors.coral }]}
          >
            {formatNumber(metrics.tdee)}
          </Text>
          <Text style={styles.label}>{t("card.kcalPerDay")}</Text>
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
