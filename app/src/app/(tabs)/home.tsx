import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "../../theme";
import { useAuthStore } from "../../stores/authStore";

export default function HomeScreen() {
  const profile = useAuthStore((s) => s.profile);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Fala, {profile?.name?.split(" ")[0] || "Atleta"}!</Text>
            <Text style={styles.subtitle}>Bora treinar?</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.startButton} activeOpacity={0.8}>
          <Text style={styles.startButtonText}>INICIAR TREINO</Text>
        </TouchableOpacity>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Seus Treinos</Text>
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>Monte seu primeiro treino na aba Biblioteca</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.lg },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: theme.spacing.lg },
  greeting: { fontSize: theme.fontSize.xxl, fontWeight: theme.fontWeight.extrabold, color: theme.colors.text },
  subtitle: { fontSize: theme.fontSize.md, color: theme.colors.textSecondary, marginTop: theme.spacing.xs },
  startButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.lg,
    paddingVertical: 18,
    alignItems: "center",
    marginBottom: theme.spacing.xl,
  },
  startButtonText: { color: theme.colors.text, fontSize: theme.fontSize.lg, fontWeight: theme.fontWeight.extrabold, letterSpacing: 2 },
  section: { marginBottom: theme.spacing.lg },
  sectionTitle: { fontSize: theme.fontSize.xl, fontWeight: theme.fontWeight.bold, color: theme.colors.text, marginBottom: theme.spacing.md },
  placeholder: { backgroundColor: theme.colors.surface, borderRadius: theme.borderRadius.md, padding: theme.spacing.lg, alignItems: "center" },
  placeholderText: { color: theme.colors.textMuted, fontSize: theme.fontSize.md },
});
