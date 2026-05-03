import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "../../theme";
import { Button } from "../../components/ui/Button";
import { useAuthStore } from "../../stores/authStore";
import { router } from "expo-router";

export default function ProfileScreen() {
  const { user, profile, logout } = useAuthStore();

  const handleLogout = async () => {
    await logout();
    router.replace("/(auth)/login");
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Perfil</Text>
      <Text style={styles.name}>{profile?.name}</Text>
      <Text style={styles.email}>{user?.email}</Text>

      <View style={styles.logoutContainer}>
        <Button title="Sair" onPress={handleLogout} variant="ghost" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background, padding: theme.spacing.lg },
  title: { fontSize: theme.fontSize.xxl, fontWeight: theme.fontWeight.extrabold, color: theme.colors.text, marginBottom: theme.spacing.lg },
  name: { fontSize: theme.fontSize.xl, fontWeight: theme.fontWeight.bold, color: theme.colors.text },
  email: { fontSize: theme.fontSize.md, color: theme.colors.textSecondary, marginTop: theme.spacing.xs },
  logoutContainer: { marginTop: "auto", paddingBottom: theme.spacing.lg },
});
