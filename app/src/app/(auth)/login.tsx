import React, { useState } from "react";
import { View, Image, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { Text } from "../../components/ui/Text";
import { Link, router } from "expo-router";
import { useAuthStore } from "../../stores/authStore";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { theme } from "../../theme";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((s) => s.login);

  const handleLogin = async () => {
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      router.replace("/(tabs)/home");
    } catch (err: any) {
      setError(err?.message ?? "Email ou senha incorretos");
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
        <Image source={require("../../../assets/images/wordmark.png")} style={styles.logo} resizeMode="contain" accessibilityRole="image" accessibilityLabel="Gymward" />
        <Text style={styles.subtitle}>Sua jornada fitness começa aqui</Text>
      </View>

      <View style={styles.form}>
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

        <Button title="Entrar" onPress={handleLogin} loading={loading} />

        <Link href="/(auth)/register" style={styles.link}>
          <Text style={styles.linkText}>Não tem conta? <Text style={styles.linkHighlight}>Cadastre-se</Text></Text>
        </Link>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: theme.spacing.lg, backgroundColor: theme.colors.background },
  header: { alignItems: "center", marginBottom: theme.spacing.xxl },
  logo: { width: 200, aspectRatio: 1200 / 188 },
  subtitle: { fontSize: theme.fontSize.md, color: theme.colors.textSecondary, marginTop: theme.spacing.sm },
  form: { gap: theme.spacing.sm },
  error: { color: theme.colors.danger, fontSize: theme.fontSize.sm, textAlign: "center" },
  link: { alignSelf: "center", marginTop: theme.spacing.lg },
  linkText: { color: theme.colors.textSecondary, fontSize: theme.fontSize.md },
  linkHighlight: { color: theme.colors.primary, fontWeight: theme.fontWeight.bold },
});
