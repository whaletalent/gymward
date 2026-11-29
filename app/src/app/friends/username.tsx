// app/src/app/friends/username.tsx
import { mutationErrorMessage } from "../../utils/mutationError";
import React, { useEffect, useState } from "react";
import { View, Image, StyleSheet } from "react-native";
import Animated from "react-native-reanimated";
import { Text } from "../../components/ui/Text";
import { Stack, router } from "expo-router";
import { theme } from "../../theme";
import { TextField } from "../../components/ui/TextField";
import { Button } from "../../components/ui/Button";
import { Icon } from "../../components/ui/Icon";
import { PressableScale } from "../../components/ui/PressableScale";
import { FormScreen } from "../../components/ui/FormScreen";
import { riseIn } from "../../components/ui/entering";
import {
  useMyUsername,
  useSetUsername,
  isUsernameAvailable,
} from "../../hooks/useSocial";

const USERNAME_RE = /^[a-z0-9_]{3,20}$/;

// Result of an availability check, tagged with the name it was made for: a result for another
// name is stale and simply ignored (no reset effect, so no stale or "falhou" frame).
type UsernameCheck = { name: string; state: "available" | "taken" | "failed" };

export default function UsernameScreen() {
  const { data: current } = useMyUsername();
  const setUsernameMut = useSetUsername();
  const [value, setValue] = useState("");
  const [check, setCheck] = useState<UsernameCheck | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (current) setValue(current);
  }, [current]);

  const normalized = value.trim().toLowerCase();
  const formatOk = USERNAME_RE.test(normalized);

  useEffect(() => {
    if (!formatOk) return;
    let cancelled = false;
    const t = setTimeout(async () => {
      try {
        const ok = await isUsernameAvailable(normalized);
        if (!cancelled)
          setCheck({ name: normalized, state: ok ? "available" : "taken" });
      } catch {
        if (!cancelled) setCheck({ name: normalized, state: "failed" });
      }
    }, 400);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [normalized, formatOk]);

  // Derived from the check for the *current* name: any edit drops the previous result at once.
  const checkState =
    formatOk && check?.name === normalized ? check.state : null;
  const checking = formatOk && checkState === null;
  const checkFailed = checkState === "failed";
  const available =
    checkState === "available" ? true : checkState === "taken" ? false : null;

  const handleSave = async () => {
    setError("");
    try {
      await setUsernameMut.mutateAsync(normalized);
      router.back();
    } catch (e) {
      setError(mutationErrorMessage(e));
    }
  };

  const status: { tone: "ok" | "error" | "muted"; text: string } | undefined =
    !value
      ? {
          tone: "muted",
          text: "3-20 caracteres: letras minúsculas, números e _",
        }
      : !formatOk
        ? { tone: "error", text: "Inválido: use 3-20 chars (a-z, 0-9, _)" }
        : checking
          ? { tone: "muted", text: "Verificando disponibilidade..." }
          : available === false
            ? { tone: "error", text: "Já está em uso" }
            : available === true
              ? { tone: "ok", text: "Disponível ✓" }
              : checkFailed
                ? { tone: "muted", text: "Não foi possível verificar agora" }
                : undefined;

  return (
    <FormScreen
      topGap={12}
      bottomGap={theme.spacing.lg}
      contentContainerStyle={styles.scroll}
    >
      <Stack.Screen options={{ headerShown: false }} />
      <Animated.View entering={riseIn(0)} style={styles.topRow}>
        <PressableScale
          style={styles.back}
          onPress={() =>
            router.canGoBack()
              ? router.back()
              : router.replace("/(tabs)/social")
          }
          accessibilityRole="button"
          accessibilityLabel="Voltar"
        >
          <Icon
            name="chevron-left"
            size={20}
            color={theme.colors.text}
            strokeWidth={2}
          />
        </PressableScale>
        <Text variant="display" accessibilityRole="header" style={styles.title}>
          Seu username
        </Text>
      </Animated.View>

      <Animated.View entering={riseIn(1)} style={styles.hero}>
        <View style={styles.heroTop}>
          <View style={styles.at}>
            <Text variant="display" style={styles.atText}>
              @
            </Text>
          </View>
          <Text variant="display" style={styles.lead}>
            Escolha um @username único pra outros te encontrarem.
          </Text>
        </View>
        <Image
          source={require("../../../assets/images/username.webp")}
          style={styles.heroImage}
          resizeMode="contain"
          accessibilityRole="image"
          accessibilityLabel="Dois amigos batendo as mãos"
        />
      </Animated.View>

      <Animated.View entering={riseIn(2)}>
        <TextField
          label="Username"
          placeholder="ex: joao_silva"
          prefix="@"
          value={value}
          onChangeText={setValue}
          autoCapitalize="none"
          autoCorrect={false}
          status={status}
          containerStyle={styles.field}
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
      </Animated.View>

      <Animated.View entering={riseIn(3)} style={styles.actions}>
        <Button
          title="Salvar"
          onPress={handleSave}
          size="lg"
          loading={setUsernameMut.isPending}
          disabled={!formatOk || available === false || checking}
        />
      </Animated.View>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 24, gap: 24 },
  topRow: { flexDirection: "row", alignItems: "center", gap: 14 },
  back: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    color: theme.colors.text,
    fontWeight: theme.fontWeight.bold,
  },
  hero: {
    height: 248,
    borderRadius: 30,
    backgroundColor: theme.colors.blue,
    padding: 22,
    paddingBottom: 0,
    overflow: "hidden",
  },
  heroTop: { flexDirection: "row", alignItems: "flex-start", gap: 14 },
  at: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: theme.colors.onAccent,
    alignItems: "center",
    justifyContent: "center",
  },
  atText: { fontSize: 28, color: theme.colors.green, fontWeight: "800" },
  lead: {
    flex: 1,
    fontSize: 19,
    lineHeight: 23,
    color: theme.colors.onAccent,
    fontWeight: "600",
  },
  heroImage: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: -30,
    height: 215,
    width: "100%",
  },
  field: { marginBottom: 0 },
  error: {
    color: theme.colors.coral,
    fontSize: theme.fontSize.sm,
    marginTop: 8,
    marginLeft: 20,
  },
  actions: { marginTop: "auto" },
});
