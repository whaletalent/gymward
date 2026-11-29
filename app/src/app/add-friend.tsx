// app/src/app/add-friend.tsx
import React, { useEffect, useState } from "react";
import {
  View,
  Image,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import Animated from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text } from "../components/ui/Text";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { theme } from "../theme";
import { Button } from "../components/ui/Button";
import { Icon } from "../components/ui/Icon";
import { BackButton } from "../components/ui/BackButton";
import { riseIn } from "../components/ui/entering";
import { findByUsername } from "../services/socialService";
import { useSendFriendRequest } from "../hooks/useSocial";
import { mutationErrorMessage } from "../utils/mutationError";
import { useTranslation } from "react-i18next";

export default function AddFriendScreen() {
  const { t } = useTranslation("social");
  const insets = useSafeAreaInsets();
  const { u } = useLocalSearchParams<{ u: string }>();
  const username = typeof u === "string" ? u : "";
  const [state, setState] = useState<"loading" | "done" | "error">("loading");
  const [message, setMessage] = useState("");
  // Hook de mutação (em vez do service direto) pra invalidar as queries sociais após o envio
  const { mutateAsync: sendRequest } = useSendFriendRequest();

  useEffect(() => {
    (async () => {
      try {
        if (!username) {
          setState("error");
          setMessage(t("addFriend.invalidLink"));
          return;
        }
        const profile = await findByUsername(username);
        if (!profile) {
          setState("error");
          setMessage(t("addFriend.notFound", { username }));
          return;
        }
        await sendRequest(profile.id);
        setState("done");
        setMessage(t("addFriend.sent", { username }));
      } catch (e) {
        setState("error");
        setMessage(mutationErrorMessage(e));
      }
    })();
  }, [username]);

  const done = state === "done";
  // Destaca o @username em verde no estado de sucesso, sem alterar o texto da mensagem.
  const handle = `@${username}`;
  const idx = done ? message.indexOf(handle) : -1;

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <Stack.Screen options={{ headerShown: false }} />

      <Animated.View entering={riseIn(0)} style={styles.topRow}>
        <BackButton fallback="/(tabs)/social" />
        <Text variant="display" accessibilityRole="header" style={styles.title}>
          {t("addFriend.title")}
        </Text>
      </Animated.View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 32 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {state === "loading" ? (
          <View style={styles.loading}>
            <ActivityIndicator color={theme.colors.green} size="large" />
          </View>
        ) : (
          <>
            <Animated.View entering={riseIn(1)} style={styles.hero}>
              <Image
                source={require("../../assets/images/add-friend.jpg")}
                style={StyleSheet.absoluteFill}
                resizeMode="cover"
                accessibilityIgnoresInvertColors
              />
              <View
                style={[
                  styles.badge,
                  {
                    backgroundColor: done
                      ? theme.colors.green
                      : theme.colors.coral,
                  },
                ]}
                accessibilityRole="image"
                accessibilityLabel={
                  done ? t("addFriend.success") : t("addFriend.error")
                }
              >
                <Icon
                  name={done ? "check" : "close"}
                  size={30}
                  color={theme.colors.onAccent}
                  strokeWidth={3}
                />
              </View>
            </Animated.View>

            <Animated.View entering={riseIn(2)} style={styles.texts}>
              <Text variant="display" style={styles.message}>
                {idx >= 0 ? (
                  <>
                    {message.slice(0, idx)}
                    <Text variant="display" style={styles.handle}>
                      {handle}
                    </Text>
                    {message.slice(idx + handle.length)}
                  </>
                ) : (
                  message
                )}
              </Text>
              {done ? (
                <Text style={styles.explainer}>{t("addFriend.explainer")}</Text>
              ) : null}
            </Animated.View>

            <Animated.View entering={riseIn(3)} style={styles.actions}>
              <Button
                title={t("addFriend.goToSocial")}
                size="lg"
                onPress={() => router.replace("/(tabs)/social")}
              />
            </Animated.View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.ground,
    paddingHorizontal: 20,
    gap: 20,
  },
  topRow: { flexDirection: "row", alignItems: "center", gap: 14 },
  title: {
    fontSize: 24,
    color: theme.colors.text,
    fontWeight: theme.fontWeight.bold,
  },
  scroll: { flex: 1 },
  scrollContent: { flexGrow: 1, gap: 20 },
  loading: { flex: 1, alignItems: "center", justifyContent: "center" },
  hero: {
    height: 340,
    borderRadius: 36,
    backgroundColor: theme.colors.surface,
    overflow: "hidden",
  },
  badge: {
    position: "absolute",
    right: 18,
    top: 18,
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  texts: { gap: 8 },
  message: {
    fontSize: 26,
    lineHeight: 30,
    fontWeight: "700",
    color: theme.colors.text,
  },
  handle: {
    fontSize: 26,
    lineHeight: 30,
    fontWeight: "700",
    color: theme.colors.green,
  },
  explainer: { fontSize: 15, color: theme.colors.textSecondary },
  actions: { marginTop: "auto" },
});
