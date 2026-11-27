// app/src/app/friends/search.tsx
import React, { useState } from "react";
import { View, StyleSheet, FlatList, ActivityIndicator, Share } from "react-native";
import Animated from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text } from "../../components/ui/Text";
import { Stack, router } from "expo-router";
import { theme } from "../../theme";
import { TextField } from "../../components/ui/TextField";
import { Button } from "../../components/ui/Button";
import { Icon } from "../../components/ui/Icon";
import { PressableScale } from "../../components/ui/PressableScale";
import { riseIn } from "../../components/ui/entering";
import { PersonRow, StatusPill, pillButtonStyle, pillLabelStyle } from "../../components/social/PersonRow";
import { useUserSearch, useSendFriendRequest, useMyUsername } from "../../hooks/useSocial";
import { SearchResult } from "../../types";

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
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

  const renderAction = (item: SearchResult) => {
    if (item.status === "friends") return <StatusPill label="Amigos" tone="friends" />;
    if (item.status === "outgoing") return <StatusPill label="Pendente" tone="pending" />;
    const incoming = item.status === "incoming";
    return (
      <Button
        title={incoming ? "Aceitar" : "Adicionar"}
        onPress={() => handleAction(item)}
        loading={sendReq.isPending && sendReq.variables === item.id}
        disabled={sendReq.isPending}
        style={[pillButtonStyle, incoming ? { backgroundColor: theme.colors.yellow } : null]}
        labelStyle={pillLabelStyle}
      />
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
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
        <Text variant="display" accessibilityRole="header" style={styles.title}>Buscar amigos</Text>
      </Animated.View>

      <Animated.View entering={riseIn(1)}>
        <TextField
          leftIcon="search"
          placeholder="Buscar por nome ou @username"
          accessibilityLabel="Buscar por nome ou @username"
          value={query}
          onChangeText={setQuery}
          autoCapitalize="none"
          autoCorrect={false}
          containerStyle={styles.field}
        />
      </Animated.View>

      <Animated.View entering={riseIn(2)}>
        <PressableScale
          variant="card"
          style={[styles.invite, !myUsername ? styles.inviteDisabled : null]}
          onPress={handleInvite}
          disabled={!myUsername}
          accessibilityRole="button"
          accessibilityLabel="Compartilhar link de convite"
        >
          <View style={styles.inviteIcon}>
            <Icon name="share" size={20} color={theme.colors.blue} strokeWidth={2} />
          </View>
          <View style={styles.inviteTexts}>
            <Text variant="display" style={styles.inviteTitle}>Compartilhar link de convite</Text>
            <Text style={styles.inviteSub}>Bora treinar junto no Gymward!</Text>
          </View>
        </PressableScale>
      </Animated.View>

      {query.trim().length === 0 ? (
        <Text style={styles.hint}>Digite pra buscar usuários.</Text>
      ) : isLoading ? (
        <ActivityIndicator color={theme.colors.primary} style={{ marginTop: theme.spacing.lg }} />
      ) : (
        <FlatList
          data={results ?? []}
          keyExtractor={(item) => item.id}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + 24 }]}
          ListEmptyComponent={<Text style={styles.hint}>Nenhum usuário encontrado.</Text>}
          renderItem={({ item }) => (
            <PersonRow
              avatarUrl={item.avatarUrl}
              name={item.name}
              subtitle={`${item.username ? `@${item.username}` : "sem username"} · Lv ${item.level}`}
              onPress={() => router.push({ pathname: "/user/[id]", params: { id: item.id } })}
              action={renderAction(item)}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background, paddingHorizontal: 20, gap: 14 },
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
  field: { marginBottom: 0 },
  invite: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: theme.colors.blue,
    borderRadius: theme.radius.card,
    paddingVertical: 16,
    paddingHorizontal: 18,
  },
  inviteDisabled: { opacity: 0.6 },
  inviteIcon: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: theme.colors.onAccent,
    alignItems: "center",
    justifyContent: "center",
  },
  inviteTexts: { flex: 1, gap: 2 },
  inviteTitle: { fontSize: 16, fontWeight: "700", color: theme.colors.onAccent },
  inviteSub: { fontSize: theme.fontSize.sm, fontWeight: theme.fontWeight.semibold, color: theme.colors.inkBlue },
  list: { gap: 8 },
  hint: { color: theme.colors.textMuted, textAlign: "center", marginTop: theme.spacing.lg },
});
