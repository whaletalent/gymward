// app/src/app/add-friend.tsx
import React, { useEffect, useState } from "react";
import { View, Image, StyleSheet, ActivityIndicator } from "react-native";
import Animated from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text } from "../components/ui/Text";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { theme } from "../theme";
import { Button } from "../components/ui/Button";
import { Icon } from "../components/ui/Icon";
import { PressableScale } from "../components/ui/PressableScale";
import { riseIn } from "../components/ui/entering";
import { findByUsername, sendFriendRequest } from "../services/socialService";

export default function AddFriendScreen() {
  const insets = useSafeAreaInsets();
  const { u } = useLocalSearchParams<{ u: string }>();
  const username = typeof u === "string" ? u : "";
  const [state, setState] = useState<"loading" | "done" | "error">("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    (async () => {
      try {
        if (!username) {
          setState("error");
          setMessage("Link de convite inválido.");
          return;
        }
        const profile = await findByUsername(username);
        if (!profile) {
          setState("error");
          setMessage(`Usuário @${username} não encontrado.`);
          return;
        }
        await sendFriendRequest(profile.id);
        setState("done");
        setMessage(`Pedido de amizade enviado para @${username}!`);
      } catch (e: any) {
        setState("error");
        setMessage(e?.message ?? "Não foi possível enviar o pedido.");
      }
    })();
  }, [username]);

  const done = state === "done";
  // Destaca o @username em verde no estado de sucesso, sem alterar o texto da mensagem.
  const handle = `@${username}`;
  const idx = done ? message.indexOf(handle) : -1;

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 32 }]}>
      <Stack.Screen options={{ headerShown: false }} />

      <Animated.View entering={riseIn(0)} style={styles.topRow}>
        <PressableScale
          style={styles.back}
          onPress={() => (router.canGoBack() ? router.back() : router.replace("/(tabs)/social"))}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
        >
          <Icon name="chevron-left" size={20} color={theme.colors.text} strokeWidth={2} />
        </PressableScale>
        <Text variant="display" accessibilityRole="header" style={styles.title}>Convite</Text>
      </Animated.View>

      {state === "loading" ? (
        <View style={styles.loading}>
          <ActivityIndicator color={theme.colors.primary} size="large" />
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
              style={[styles.badge, { backgroundColor: done ? theme.colors.green : theme.colors.coral }]}
              accessibilityRole="image"
              accessibilityLabel={done ? "Sucesso" : "Erro"}
            >
              <Icon name={done ? "check" : "close"} size={30} color={theme.colors.onAccent} strokeWidth={3} />
            </View>
          </Animated.View>

          <Animated.View entering={riseIn(2)} style={styles.texts}>
            <Text variant="display" style={styles.message}>
              {idx >= 0 ? (
                <>
                  {message.slice(0, idx)}
                  <Text variant="display" style={styles.handle}>{handle}</Text>
                  {message.slice(idx + handle.length)}
                </>
              ) : (
                message
              )}
            </Text>
            {done ? (
              <Text style={styles.explainer}>
                Quando aceitar, vocês aparecem no ranking de Amigos um do outro.
              </Text>
            ) : null}
          </Animated.View>

          <Animated.View entering={riseIn(3)} style={styles.actions}>
            <Button title="Ir pro Social" size="lg" onPress={() => router.replace("/(tabs)/social")} />
          </Animated.View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background, paddingHorizontal: 20, gap: 20 },
  topRow: { flexDirection: "row", alignItems: "center", gap: 14 },
  back: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontSize: 24, color: theme.colors.text, fontWeight: theme.fontWeight.bold },
  loading: { flex: 1, alignItems: "center", justifyContent: "center" },
  hero: { height: 340, borderRadius: 36, backgroundColor: theme.colors.surface, overflow: "hidden" },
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
  message: { fontSize: 26, lineHeight: 30, fontWeight: "700", color: theme.colors.text },
  handle: { fontSize: 26, lineHeight: 30, fontWeight: "700", color: theme.colors.green },
  explainer: { fontSize: 15, color: theme.colors.textSecondary },
  actions: { marginTop: "auto" },
});
