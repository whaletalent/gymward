import React, { useEffect, useState } from "react";
import { View, Image, StyleSheet } from "react-native";
import Animated from "react-native-reanimated";
import { Text } from "../../components/ui/Text";
import { Link, router } from "expo-router";
import { useAuthStore, authErrorMessage } from "../../stores/authStore";
import { useTranslation } from "react-i18next";
import { Button } from "../../components/ui/Button";
import { TextField } from "../../components/ui/TextField";
import { AccentCard } from "../../components/ui/AccentCard";
import { PressableScale } from "../../components/ui/PressableScale";
import { Icon } from "../../components/ui/Icon";
import { FormScreen } from "../../components/ui/FormScreen";
import { riseIn } from "../../components/ui/entering";
import { isUsernameAvailable } from "../../hooks/useSocial";
import { theme } from "../../theme";

const USERNAME_RE = /^[a-z0-9_]{3,20}$/;

// Result of an availability check, tagged with the name it was made for: a result for another
// name is stale and simply ignored (no reset effect, so no stale or "falhou" frame).
type UsernameCheck = { name: string; state: "available" | "taken" | "failed" };

export default function RegisterScreen() {
  const { t } = useTranslation(["auth", "social", "common"]);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [check, setCheck] = useState<UsernameCheck | null>(null);
  const register = useAuthStore((s) => s.register);

  const normalizedUsername = username.trim().toLowerCase();
  const usernameFormatOk = USERNAME_RE.test(normalizedUsername);

  useEffect(() => {
    if (!usernameFormatOk) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const ok = await isUsernameAvailable(normalizedUsername);
        if (!cancelled)
          setCheck({
            name: normalizedUsername,
            state: ok ? "available" : "taken",
          });
      } catch {
        if (!cancelled) setCheck({ name: normalizedUsername, state: "failed" });
      }
    }, 400);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [normalizedUsername, usernameFormatOk]);

  const checkState =
    usernameFormatOk && check?.name === normalizedUsername ? check.state : null;
  const checking = usernameFormatOk && checkState === null;
  const checkFailed = checkState === "failed";
  const available =
    checkState === "available" ? true : checkState === "taken" ? false : null;

  const usernameStatus:
    { tone: "ok" | "error" | "muted"; text: string } | undefined = !username
    ? { tone: "muted", text: t("social:username.status.hint") }
    : !usernameFormatOk
      ? { tone: "error", text: t("social:username.status.invalid") }
      : checking
        ? { tone: "muted", text: t("social:username.status.checking") }
        : available === false
          ? { tone: "error", text: t("social:username.status.taken") }
          : available === true
            ? { tone: "ok", text: t("social:username.status.available") }
            : checkFailed
              ? { tone: "muted", text: t("social:username.status.checkFailed") }
              : undefined;

  const handleRegister = async () => {
    setError("");
    setLoading(true);
    try {
      await register(email, password, name, normalizedUsername);
      router.replace("/(tabs)/home");
    } catch (err) {
      setError(authErrorMessage(err, "register"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormScreen topGap={12} contentContainerStyle={styles.scroll}>
      <Animated.View entering={riseIn(0)} style={styles.topRow}>
        <PressableScale
          style={styles.back}
          onPress={() =>
            router.canGoBack() ? router.back() : router.replace("/(auth)/login")
          }
          accessibilityRole="button"
          accessibilityLabel={t("common:actions.back")}
        >
          <Icon
            name="chevron-left"
            size={20}
            color={theme.colors.text}
            strokeWidth={2}
          />
        </PressableScale>
        <Image
          source={require("../../../assets/images/icon-w.png")}
          style={styles.logo}
          resizeMode="contain"
          accessibilityRole="image"
          accessibilityLabel="Gymward"
        />
      </Animated.View>

      <Animated.View entering={riseIn(1)}>
        <AccentCard
          color={theme.colors.yellow}
          radius={theme.radius.card}
          image={require("../../../assets/images/register.webp")}
          imageStyle={styles.heroImage}
          imageResizeMode="contain"
          style={styles.hero}
        >
          <View style={styles.heroText}>
            <Text variant="display" style={styles.title}>
              {t("register.title")}
            </Text>
            <Text style={styles.subtitle}>{t("register.subtitle")}</Text>
          </View>
        </AccentCard>
      </Animated.View>

      <Animated.View entering={riseIn(2)}>
        <TextField
          label={t("fields.name")}
          placeholder={t("fields.namePlaceholder")}
          value={name}
          onChangeText={setName}
          containerStyle={styles.field}
        />
        <TextField
          label={t("fields.username")}
          placeholder={t("fields.usernamePlaceholder")}
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          autoCorrect={false}
          prefix="@"
          status={usernameStatus}
          containerStyle={styles.field}
        />
        <TextField
          label={t("fields.email")}
          placeholder={t("fields.emailPlaceholder")}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          containerStyle={styles.field}
        />
        <TextField
          label={t("fields.password")}
          placeholder="••••••••"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          containerStyle={styles.field}
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
      </Animated.View>

      <Animated.View entering={riseIn(3)} style={styles.actions}>
        <Button
          title={t("register.submit")}
          onPress={handleRegister}
          loading={loading}
          disabled={!usernameFormatOk || available === false || checking}
          size="lg"
        />
        <Link href="/(auth)/login" style={styles.link}>
          <Text style={styles.linkText}>
            {t("register.haveAccount")}{" "}
            <Text style={styles.linkHighlight}>{t("register.signIn")}</Text>
          </Text>
        </Link>
      </Animated.View>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingHorizontal: 24, gap: 22 },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  back: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: { width: 42, height: 25, alignSelf: "flex-start" },
  hero: { height: 150, padding: 22, justifyContent: "center" },
  heroImage: { right: -24, top: 0, width: 180, height: 190, bottom: undefined },
  heroText: { maxWidth: 170, gap: 6 },
  title: {
    fontSize: 26,
    lineHeight: 27,
    color: theme.colors.onAccent,
    fontWeight: theme.fontWeight.bold,
  },
  subtitle: { fontSize: 15, lineHeight: 20, color: theme.colors.inkYellow },
  field: { marginBottom: 12 },
  error: {
    color: theme.colors.danger,
    fontSize: theme.fontSize.sm,
    textAlign: "center",
  },
  actions: { gap: 22 },
  link: { alignSelf: "center" },
  linkText: { color: theme.colors.textSecondary, fontSize: 15 },
  linkHighlight: {
    color: theme.colors.green,
    fontWeight: theme.fontWeight.bold,
  },
});
