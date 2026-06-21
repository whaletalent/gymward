// app/src/app/add-friend.tsx
import React, { useEffect, useState } from "react";
import { View, StyleSheet, ActivityIndicator } from "react-native";
import { Text } from "../components/ui/Text";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { theme } from "../theme";
import { Button } from "../components/ui/Button";
import { findByUsername, sendFriendRequest } from "../services/socialService";

export default function AddFriendScreen() {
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

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Convite" }} />
      {state === "loading" ? (
        <ActivityIndicator color={theme.colors.primary} size="large" />
      ) : (
        <>
          <Text style={styles.emoji}>{state === "done" ? "✅" : "⚠️"}</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.btn}>
            <Button title="Ir pro Social" onPress={() => router.replace("/(tabs)/social")} />
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background, alignItems: "center", justifyContent: "center", padding: theme.spacing.xl },
  emoji: { fontSize: 56, marginBottom: theme.spacing.md },
  message: { color: theme.colors.text, fontSize: theme.fontSize.lg, textAlign: "center", marginBottom: theme.spacing.lg },
  btn: { width: "100%" },
});
