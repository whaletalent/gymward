import React, { useState } from "react";
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { Link, router } from "expo-router";
import { useAuthStore } from "../../stores/authStore";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { theme } from "../../theme";

export default function RegisterScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const register = useAuthStore((s) => s.register);

  const handleRegister = async () => {
    setError("");
    setLoading(true);
    try {
      await register(email, password, name);
      router.replace("/(tabs)/home");
    } catch (err: any) {
      setError(err?.message ?? "Erro ao criar conta. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.header}>
        <Text style={styles.logo}>MaxxRep</Text>
        <Text style={styles.subtitle}>Crie sua conta e comece a treinar</Text>
      </View>

      <View style={styles.form}>
        <Input label="Nome" placeholder="Seu nome" value={name} onChangeText={setName} />
        <Input
          label="Email"
          placeholder="seu@email.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Input
          label="Senha"
          placeholder="••••••••"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Button title="Criar Conta" onPress={handleRegister} loading={loading} />

        <Link href="/(auth)/login" style={styles.link}>
          <Text style={styles.linkText}>Já tem conta? <Text style={styles.linkHighlight}>Entrar</Text></Text>
        </Link>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: theme.spacing.lg, backgroundColor: theme.colors.background },
  header: { alignItems: "center", marginBottom: theme.spacing.xxl },
  logo: { fontSize: theme.fontSize.xxxl, fontWeight: theme.fontWeight.extrabold, color: theme.colors.primary },
  subtitle: { fontSize: theme.fontSize.md, color: theme.colors.textSecondary, marginTop: theme.spacing.sm },
  form: { gap: theme.spacing.sm },
  error: { color: theme.colors.danger, fontSize: theme.fontSize.sm, textAlign: "center" },
  link: { alignSelf: "center", marginTop: theme.spacing.lg },
  linkText: { color: theme.colors.textSecondary, fontSize: theme.fontSize.md },
  linkHighlight: { color: theme.colors.primary, fontWeight: theme.fontWeight.bold },
});
