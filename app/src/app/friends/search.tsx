// app/src/app/friends/search.tsx
import React, { useState } from "react";
import {
  View,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  Share,
} from "react-native";
import Animated from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text } from "../../components/ui/Text";
import { Stack, router } from "expo-router";
import { theme } from "../../theme";
import { TextField } from "../../components/ui/TextField";
import { Button } from "../../components/ui/Button";
import { Icon } from "../../components/ui/Icon";
import { PressableScale } from "../../components/ui/PressableScale";
import { BackButton } from "../../components/ui/BackButton";
import { riseIn } from "../../components/ui/entering";
import {
  PersonRow,
  StatusPill,
  pillButtonStyle,
  pillLabelStyle,
} from "../../components/social/PersonRow";
import {
  useUserSearch,
  useSendFriendRequest,
  useMyUsername,
  useFriends,
  useFriendRequests,
} from "../../hooks/useSocial";
import { SearchResult } from "../../types";
import { relationshipOf, Relationship } from "../../utils/relationship";
import { alertMutationError } from "../../utils/mutationError";
import { useTranslation } from "react-i18next";

export default function SearchScreen() {
  const { t } = useTranslation("social");
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");
  const { data: results, isLoading } = useUserSearch(query);
  const { data: myUsername } = useMyUsername();
  const { data: friends } = useFriends();
  const { data: requests } = useFriendRequests();
  const sendReq = useSendFriendRequest();

  // Estado vindo das queries de amigos/pedidos (mesma fonte do Perfil); enquanto carregam, o da busca.
  const statusOf = (item: SearchResult): Relationship =>
    friends && requests
      ? relationshipOf(item.id, friends, requests)
      : item.status;

  const handleAction = async (item: SearchResult) => {
    const status = statusOf(item);
    if (status === "none" || status === "incoming") {
      try {
        // "Aceitar" também passa por sendFriendRequest, que aceita o pedido recebido existente.
        await sendReq.mutateAsync(item.id);
      } catch (e) {
        alertMutationError(e);
      }
    }
  };

  const handleInvite = async () => {
    if (!myUsername) return;
    await Share.share({
      message: t("search.shareMessage", {
        link: `gymward://add-friend?u=${myUsername}`,
      }),
    });
  };

  const renderAction = (item: SearchResult) => {
    const status = statusOf(item);
    if (status === "self") return null;
    if (status === "friends")
      return <StatusPill label={t("status.friends")} tone="friends" />;
    if (status === "outgoing")
      return <StatusPill label={t("status.pending")} tone="pending" />;
    const incoming = status === "incoming";
    return (
      <Button
        title={incoming ? t("actions.accept") : t("actions.add")}
        onPress={() => handleAction(item)}
        loading={sendReq.isPending && sendReq.variables === item.id}
        disabled={sendReq.isPending}
        style={[
          pillButtonStyle,
          incoming ? { backgroundColor: theme.colors.yellow } : null,
        ]}
        labelStyle={pillLabelStyle}
      />
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <Stack.Screen options={{ headerShown: false }} />

      <Animated.View entering={riseIn(0)} style={styles.topRow}>
        <BackButton fallback="/(tabs)/social" />
        <Text variant="display" accessibilityRole="header" style={styles.title}>
          {t("search.title")}
        </Text>
      </Animated.View>

      <Animated.View entering={riseIn(1)}>
        <TextField
          leftIcon="search"
          placeholder={t("search.placeholder")}
          accessibilityLabel={t("search.placeholder")}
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
          accessibilityLabel={t("search.invite")}
        >
          <View style={styles.inviteIcon}>
            <Icon
              name="share"
              size={20}
              color={theme.colors.blue}
              strokeWidth={2}
            />
          </View>
          <View style={styles.inviteTexts}>
            <Text variant="display" style={styles.inviteTitle}>
              {t("search.invite")}
            </Text>
            <Text style={styles.inviteSub}>{t("search.inviteSub")}</Text>
          </View>
        </PressableScale>
      </Animated.View>

      {query.trim().length === 0 ? (
        <Text style={styles.hint}>{t("search.typeToSearch")}</Text>
      ) : isLoading ? (
        <ActivityIndicator
          color={theme.colors.green}
          style={{ marginTop: theme.spacing.lg }}
        />
      ) : (
        <FlatList
          data={results ?? []}
          keyExtractor={(item) => item.id}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.list,
            { paddingBottom: insets.bottom + 24 },
          ]}
          ListEmptyComponent={
            <Text style={styles.hint}>{t("search.noResults")}</Text>
          }
          renderItem={({ item }) => (
            <PersonRow
              avatarUrl={item.avatarUrl}
              name={item.name}
              subtitle={
                item.username
                  ? t("search.handleLevel", {
                      username: item.username,
                      level: item.level,
                    })
                  : t("noUsername")
              }
              onPress={() =>
                router.push({ pathname: "/user/[id]", params: { id: item.id } })
              }
              action={renderAction(item)}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.ground,
    paddingHorizontal: 20,
    gap: 14,
  },
  topRow: { flexDirection: "row", alignItems: "center", gap: 14 },
  title: {
    fontSize: 24,
    color: theme.colors.text,
    fontWeight: theme.fontWeight.bold,
  },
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
  inviteTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: theme.colors.onAccent,
  },
  inviteSub: {
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.inkBlue,
  },
  list: { gap: 8 },
  hint: {
    color: theme.colors.textMuted,
    textAlign: "center",
    marginTop: theme.spacing.lg,
  },
});
