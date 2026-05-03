import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "../../theme";
import { useAuthStore } from "../../stores/authStore";
import { Button } from "../../components/ui/Button";
import { router } from "expo-router";

// Stub temporário - Task 6 substitui pela home com lista de treinos.
export default function HomeScreen() {
  const { profile, logout } = useAuthStore();

  const handleLogout = async () => {
    await logout();
    router.replace("/(auth)/login");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Bem-vindo, {profile?.name ?? "Atleta"}!</Text>
        <Text style={styles.subtitle}>Auth funcionando — tabs e home reais virão na Task 6.</Text>
        <View style={styles.spacer} />
        <Button title="Sair" onPress={handleLogout} variant="ghost" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { flex: 1, padding: theme.spacing.lg, justifyContent: "center" },
  title: { fontSize: theme.fontSize.xxl, fontWeight: theme.fontWeight.extrabold, color: theme.colors.text, textAlign: "center" },
  subtitle: { fontSize: theme.fontSize.md, color: theme.colors.textSecondary, textAlign: "center", marginTop: theme.spacing.md },
  spacer: { height: theme.spacing.xxl },
});
