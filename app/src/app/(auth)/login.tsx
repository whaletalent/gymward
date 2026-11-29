import React, { useState } from "react";
import { View, Image, StyleSheet } from "react-native";
import Animated from "react-native-reanimated";
import { Text } from "../../components/ui/Text";
import { Link, router } from "expo-router";
import { useAuthStore, authErrorMessage } from "../../stores/authStore";
import { useTranslation } from "react-i18next";
import { Button } from "../../components/ui/Button";
import { TextField } from "../../components/ui/TextField";
import { AuthHero } from "../../components/auth/AuthHero";
import { FormScreen } from "../../components/ui/FormScreen";
import { riseIn } from "../../components/ui/entering";
import { theme } from "../../theme";

export default function LoginScreen() {
  const { t } = useTranslation("auth");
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
    } catch (err) {
      setError(authErrorMessage(err, "login"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormScreen topInset="fixed">
      <Animated.View entering={riseIn(0)}>
        <AuthHero image={require("../../../assets/images/login.png")} />
      </Animated.View>

      <View style={styles.content}>
        <Animated.View entering={riseIn(1)} style={styles.titleBlock}>
          <Image
            source={require("../../../assets/images/wordmark.png")}
            style={styles.logo}
            resizeMode="contain"
            accessibilityRole="image"
            accessibilityLabel="Gymward"
          />
          <Text style={styles.subtitle}>{t("login.subtitle")}</Text>
        </Animated.View>

        <Animated.View entering={riseIn(2)}>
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
            title={t("login.submit")}
            onPress={handleLogin}
            loading={loading}
            size="lg"
          />
          <Link href="/(auth)/register" style={styles.link}>
            <Text style={styles.linkText}>
              {t("login.noAccount")}{" "}
              <Text style={styles.linkHighlight}>{t("login.signUp")}</Text>
            </Text>
          </Link>
        </Animated.View>
      </View>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 24, paddingTop: 28, gap: 22 },
  titleBlock: { gap: 10 },
  logo: { width: 220, height: 34, alignSelf: "flex-start" },
  subtitle: { fontSize: 17, color: theme.colors.textSecondary },
  field: { marginBottom: 14 },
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
