import React from "react";
import { Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "../../theme";

// Stub temporário - Task 9 substitui pela tela completa de sessão de treino.
export default function SessionScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Sessão de Treino</Text>
      <Text style={styles.subtitle}>Implementação completa virá na Task 9.</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background, padding: theme.spacing.lg },
  title: { fontSize: theme.fontSize.xxl, fontWeight: theme.fontWeight.extrabold, color: theme.colors.text },
  subtitle: { fontSize: theme.fontSize.md, color: theme.colors.textSecondary, marginTop: theme.spacing.sm },
});
