// app/src/app/friends/search.tsx
import React, { useState } from "react";
import { View, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, Share } from "react-native";
import { Text } from "../../components/ui/Text";
import { Stack, router } from "expo-router";
import { theme } from "../../theme";
import { Input } from "../../components/ui/Input";
import { useUserSearch, useSendFriendRequest, useMyUsername } from "../../hooks/useSocial";
import { SearchResult } from "../../types";
import { Avatar } from "../../components/Avatar";

const STATUS_LABEL: Record<SearchResult["status"], string> = {
  none: "Adicionar",
  outgoing: "Pendente",
  incoming: "Aceitar",
  friends: "Amigos",
};

export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const { data: results, isLoading } = useUserSearch(query);
  const { data: myUsername } = useMyUsername();
  const sendReq = useSendFriendRequest();

  const handleAction = async (item: SearchResult) => {
    if (item.status === "none" || item.status === "incoming") {
      await sendReq.mutateAsync(item.id);
    }
  };

  const handleInvite = async () => {
    if (!myUsername) return;
    await Share.share({
      message: `Bora treinar junto no Gymward! Me adiciona: gymward://add-friend?u=${myUsername}`,
    });
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Buscar amigos" }} />

      <Input
        placeholder="Buscar por nome ou @username"
        value={query}
        onChangeText={setQuery}
        autoCapitalize="none"
        autoCorrect={false}
      />

      <TouchableOpacity style={styles.inviteBtn} onPress={handleInvite} disabled={!myUsername}>
        <Text style={styles.inviteText}>📨 Compartilhar link de convite</Text>
      </TouchableOpacity>

      {query.trim().length === 0 ? (
        <Text style={styles.hint}>Digite pra buscar usuários.</Text>
      ) : isLoading ? (
        <ActivityIndicator color={theme.colors.primary} style={{ marginTop: theme.spacing.lg }} />
      ) : (
        <FlatList
          data={results ?? []}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={<Text style={styles.hint}>Nenhum usuário encontrado.</Text>}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <View style={styles.avatarWrap}>
                <Avatar uri={item.avatarUrl} name={item.name} size={40} />
              </View>
              <TouchableOpacity style={styles.info} onPress={() => router.push({ pathname: "/user/[id]", params: { id: item.id } })}>
                <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.username}>
                  {item.username ? `@${item.username}` : "sem username"} · Lv {item.level}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionBtn, (item.status === "friends" || item.status === "outgoing") && styles.actionBtnDisabled]}
                disabled={item.status === "friends" || item.status === "outgoing" || sendReq.isPending}
                onPress={() => handleAction(item)}
              >
                <Text style={[styles.actionText, (item.status === "friends" || item.status === "outgoing") && styles.actionTextDisabled]}>{STATUS_LABEL[item.status]}</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background, padding: theme.spacing.lg },
  inviteBtn: { paddingVertical: theme.spacing.sm, marginBottom: theme.spacing.md },
  inviteText: { color: theme.colors.primary, fontWeight: theme.fontWeight.bold, fontSize: theme.fontSize.md },
  hint: { color: theme.colors.textMuted, textAlign: "center", marginTop: theme.spacing.lg },
  row: {
    flexDirection: "row", alignItems: "center", backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md, padding: theme.spacing.md, marginBottom: theme.spacing.sm,
  },
  avatarWrap: { marginRight: theme.spacing.md },
  info: { flex: 1 },
  name: { color: theme.colors.text, fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold },
  username: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm },
  actionBtn: { backgroundColor: theme.colors.primary, borderRadius: theme.borderRadius.sm, paddingVertical: 8, paddingHorizontal: 14 },
  actionBtnDisabled: { backgroundColor: theme.colors.surfaceLight },
  actionTextDisabled: { color: theme.colors.textMuted },
  actionText: { color: theme.colors.onAccent, fontWeight: theme.fontWeight.bold, fontSize: theme.fontSize.sm },
});
