// app/src/app/friends/username.tsx
import React, { useEffect, useState } from "react";
import { View, StyleSheet } from "react-native";
import { Text } from "../../components/ui/Text";
import { Stack, router } from "expo-router";
import { theme } from "../../theme";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { useMyUsername, useSetUsername, isUsernameAvailable } from "../../hooks/useSocial";

const USERNAME_RE = /^[a-z0-9_]{3,20}$/;

export default function UsernameScreen() {
  const { data: current } = useMyUsername();
  const setUsernameMut = useSetUsername();
  const [value, setValue] = useState("");
  const [available, setAvailable] = useState<boolean | null>(null);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (current) setValue(current);
  }, [current]);

  const normalized = value.trim().toLowerCase();
  const formatOk = USERNAME_RE.test(normalized);

  useEffect(() => {
    let cancelled = false;
    setAvailable(null);
    if (!formatOk) return;
    setChecking(true);
    const t = setTimeout(async () => {
      try {
        const result = await isUsernameAvailable(normalized);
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
  }, [normalized, formatOk]);

  const handleSave = async () => {
    setError("");
    try {
      await setUsernameMut.mutateAsync(normalized);
      router.back();
    } catch (e: any) {
      setError(e?.message ?? "Erro ao salvar username");
    }
  };

  const hint = !value
    ? "3-20 caracteres: letras minúsculas, números e _"
    : !formatOk
    ? "Inválido: use 3-20 chars (a-z, 0-9, _)"
    : checking
    ? "Verificando disponibilidade..."
    : available === false
    ? "Já está em uso"
    : available === true
    ? "Disponível ✓"
    : "";

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Seu username" }} />
      <Text style={styles.lead}>Escolha um @username único pra outros te encontrarem.</Text>
      <Input
        label="Username"
        placeholder="ex: joao_silva"
        value={value}
        onChangeText={setValue}
        autoCapitalize="none"
        autoCorrect={false}
      />
      <Text style={styles.hint}>{hint}</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button
        title="Salvar"
        onPress={handleSave}
        loading={setUsernameMut.isPending}
        disabled={!formatOk || available === false || checking}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background, padding: theme.spacing.lg },
  lead: { color: theme.colors.textSecondary, fontSize: theme.fontSize.md, marginBottom: theme.spacing.lg },
  hint: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm, marginBottom: theme.spacing.md },
  error: { color: theme.colors.danger, fontSize: theme.fontSize.sm, marginBottom: theme.spacing.md },
});
