import React, { useEffect, useState } from "react";
import { View, Image, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { Text } from "../../components/ui/Text";
import { Link, router } from "expo-router";
import { useAuthStore } from "../../stores/authStore";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { isUsernameAvailable } from "../../hooks/useSocial";
import { theme } from "../../theme";

const USERNAME_RE = /^[a-z0-9_]{3,20}$/;

export default function RegisterScreen() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [available, setAvailable] = useState<boolean | null>(null);
  const [checking, setChecking] = useState(false);
  const register = useAuthStore((s) => s.register);

  const normalizedUsername = username.trim().toLowerCase();
  const usernameFormatOk = USERNAME_RE.test(normalizedUsername);

  useEffect(() => {
    let cancelled = false;
    setAvailable(null);
    if (!usernameFormatOk) return;
    setChecking(true);
    const t = setTimeout(async () => {
      try {
        const result = await isUsernameAvailable(normalizedUsername);
        if (!cancelled) setAvailable(result);
      } catch {
        if (!cancelled) setAvailable(null);
      } finally {
        if (!cancelled) setChecking(false);
      }
    }, 400);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [normalizedUsername, usernameFormatOk]);

  const usernameHint = !username
    ? "3-20 caracteres: letras minúsculas, números e _"
    : !usernameFormatOk
    ? "Inválido: use 3-20 chars (a-z, 0-9, _)"
    : checking
    ? "Verificando disponibilidade..."
    : available === false
    ? "Já está em uso"
    : available === true
    ? "Disponível ✓"
    : "";

  const handleRegister = async () => {
    setError("");
    setLoading(true);
    try {
      await register(email, password, name, normalizedUsername);
      router.replace("/(tabs)/home");
    } catch (err: any) {
      const msg: string = err?.message ?? "";
      // Falha do trigger por username duplicado vem como erro genérico de banco
      setError(
        /database error|duplicate|unique/i.test(msg)
          ? "Não foi possível criar a conta. O username pode já estar em uso — tente outro."
          : msg || "Erro ao criar conta. Tente novamente."
      );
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
        <Text style={styles.subtitle}>Crie sua conta e comece a treinar</Text>
      </View>

      <View style={styles.form}>
        <Input label="Nome" placeholder="Seu nome" value={name} onChangeText={setName} />
        <View>
          <Input
            label="Username"
            placeholder="ex: joao_silva"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            autoCorrect={false}
          />
          <Text style={styles.hint}>{usernameHint}</Text>
        </View>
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

        <Button
          title="Criar Conta"
          onPress={handleRegister}
          loading={loading}
          disabled={!usernameFormatOk || available === false || checking}
        />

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
  logo: { width: 200, aspectRatio: 1200 / 188 },
  subtitle: { fontSize: theme.fontSize.md, color: theme.colors.textSecondary, marginTop: theme.spacing.sm },
  form: { gap: theme.spacing.sm },
  hint: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm, marginTop: -theme.spacing.sm, marginBottom: theme.spacing.sm },
  error: { color: theme.colors.danger, fontSize: theme.fontSize.sm, textAlign: "center" },
  link: { alignSelf: "center", marginTop: theme.spacing.lg },
  linkText: { color: theme.colors.textSecondary, fontSize: theme.fontSize.md },
  linkHighlight: { color: theme.colors.primary, fontWeight: theme.fontWeight.bold },
});
