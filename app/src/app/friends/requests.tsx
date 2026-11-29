// app/src/app/friends/requests.tsx
import React from "react";
import { View, StyleSheet, ScrollView, ActivityIndicator } from "react-native";
import Animated from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text } from "../../components/ui/Text";
import { Stack, router } from "expo-router";
import { theme } from "../../theme";
import { Button } from "../../components/ui/Button";
import { PressableScale } from "../../components/ui/PressableScale";
import { BackButton } from "../../components/ui/BackButton";
import { riseIn } from "../../components/ui/entering";
import { Avatar } from "../../components/Avatar";
import {
  PersonRow,
  pillButtonStyle,
  pillLabelStyle,
} from "../../components/social/PersonRow";
import {
  useFriendRequests,
  useAcceptRequest,
  useRemoveFriendship,
} from "../../hooks/useSocial";
import { PublicProfile } from "../../types";
import { alertMutationError } from "../../utils/mutationError";
import { useTranslation } from "react-i18next";
import i18n from "../../i18n";

const openUser = (id: string) =>
  router.push({ pathname: "/user/[id]", params: { id } });
const handleOf = (user: PublicProfile) =>
  user.username ? `@${user.username}` : i18n.t("social:noUsername");

function ReceivedCard({
  user,
  highlight,
  accepting,
  declining,
  busy,
  onAccept,
  onDecline,
}: {
  user: PublicProfile;
  highlight: boolean;
  accepting: boolean;
  declining: boolean;
  busy: boolean;
  onAccept: () => void;
  onDecline: () => void;
}) {
  const { t } = useTranslation(["social", "common"]);
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: highlight
            ? theme.colors.yellow
            : theme.colors.surface,
        },
      ]}
    >
      <PressableScale
        variant="card"
        style={styles.cardInfo}
        onPress={() => openUser(user.id)}
        accessibilityRole="button"
        accessibilityLabel={`${user.name}, ${handleOf(user)}`}
      >
        <Avatar uri={user.avatarUrl} name={user.name} size={48} />
        <View style={styles.texts}>
          <Text
            style={[
              styles.cardName,
              { color: highlight ? theme.colors.onAccent : theme.colors.text },
            ]}
            numberOfLines={1}
          >
            {user.name}
          </Text>
          <Text
            style={[
              styles.cardHandle,
              highlight
                ? {
                    color: theme.colors.inkYellow,
                    fontWeight: theme.fontWeight.semibold,
                  }
                : { color: theme.colors.textSecondary },
            ]}
            numberOfLines={1}
          >
            {handleOf(user)}
          </Text>
        </View>
      </PressableScale>
      <View style={styles.cardActions}>
        <Button
          title={t("actions.accept")}
          variant={highlight ? "dark" : "primary"}
          onPress={onAccept}
          loading={accepting}
          disabled={busy}
          style={styles.cardBtn}
          labelStyle={styles.cardBtnLabel}
        />
        <Button
          title={t("actions.decline")}
          variant="ghost"
          onPress={onDecline}
          loading={declining}
          disabled={busy}
          style={[
            styles.cardBtn,
            highlight
              ? { borderWidth: 2, borderColor: theme.colors.onAccent }
              : null,
          ]}
          labelStyle={[
            styles.cardBtnLabel,
            highlight ? { color: theme.colors.onAccent } : null,
          ]}
        />
      </View>
    </View>
  );
}

export default function RequestsScreen() {
  const { t } = useTranslation(["social", "common"]);
  const insets = useSafeAreaInsets();
  const { data, isLoading } = useFriendRequests();
  const accept = useAcceptRequest();
  const remove = useRemoveFriendship();
  const busy = accept.isPending || remove.isPending;
  const onAccept = (id: string) =>
    accept.mutate(id, { onError: alertMutationError });
  const onRemove = (id: string) =>
    remove.mutate(id, { onError: alertMutationError });

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <Stack.Screen options={{ headerShown: false }} />

      <Animated.View entering={riseIn(0)} style={styles.topRow}>
        <BackButton fallback="/(tabs)/social" />
        <Text variant="display" accessibilityRole="header" style={styles.title}>
          {t("requests.title")}
        </Text>
      </Animated.View>

      {isLoading ? (
        <ActivityIndicator
          color={theme.colors.green}
          style={{ marginTop: theme.spacing.lg }}
        />
      ) : (
        <ScrollView
          contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View entering={riseIn(1)}>
            <Text variant="display" style={styles.section}>
              {t("requests.received")}{" "}
              <Text variant="display" style={styles.count}>
                ({data?.incoming.length ?? 0})
              </Text>
            </Text>
            {data && data.incoming.length > 0 ? (
              <View style={styles.group}>
                {data.incoming.map(({ friendshipId, user }, i) => (
                  <ReceivedCard
                    key={friendshipId}
                    user={user}
                    highlight={i === 0}
                    accepting={
                      accept.isPending && accept.variables === friendshipId
                    }
                    declining={
                      remove.isPending && remove.variables === friendshipId
                    }
                    busy={busy}
                    onAccept={() => onAccept(friendshipId)}
                    onDecline={() => onRemove(friendshipId)}
                  />
                ))}
              </View>
            ) : (
              <Text style={styles.empty}>{t("requests.noneReceived")}</Text>
            )}
          </Animated.View>

          <Animated.View entering={riseIn(2)} style={styles.sent}>
            <Text variant="display" style={styles.section}>
              {t("requests.sent")} ({data?.outgoing.length ?? 0})
            </Text>
            {data && data.outgoing.length > 0 ? (
              <View style={styles.group}>
                {data.outgoing.map(({ friendshipId, user }) => (
                  <PersonRow
                    key={friendshipId}
                    avatarUrl={user.avatarUrl}
                    name={user.name}
                    subtitle={handleOf(user)}
                    onPress={() => openUser(user.id)}
                    action={
                      <Button
                        title={t("common:actions.cancel")}
                        variant="ghost"
                        onPress={() => onRemove(friendshipId)}
                        loading={
                          remove.isPending && remove.variables === friendshipId
                        }
                        disabled={busy}
                        style={[
                          pillButtonStyle,
                          { borderColor: theme.colors.coral },
                        ]}
                        labelStyle={[
                          pillLabelStyle,
                          { color: theme.colors.coral },
                        ]}
                      />
                    }
                  />
                ))}
              </View>
            ) : (
              <Text style={styles.empty}>{t("requests.noneSent")}</Text>
            )}
          </Animated.View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.ground,
    paddingHorizontal: 20,
    gap: 16,
  },
  topRow: { flexDirection: "row", alignItems: "center", gap: 14 },
  title: {
    fontSize: 24,
    color: theme.colors.text,
    fontWeight: theme.fontWeight.bold,
  },
  section: {
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 1.8,
    color: theme.colors.textSecondary,
    marginBottom: 12,
  },
  count: {
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 1.8,
    color: theme.colors.coral,
  },
  group: { gap: 10 },
  sent: { marginTop: 24 },
  empty: { color: theme.colors.textMuted, fontSize: theme.fontSize.md },
  card: { borderRadius: theme.radius.card - 4, padding: 14, gap: 12 },
  cardInfo: { flexDirection: "row", alignItems: "center", gap: 12 },
  texts: { flex: 1 },
  cardName: { fontSize: 16, fontWeight: theme.fontWeight.bold },
  cardHandle: { fontSize: theme.fontSize.sm },
  cardActions: { flexDirection: "row", gap: 8 },
  cardBtn: { flex: 1, height: 46, paddingHorizontal: 12 },
  cardBtnLabel: { fontSize: 14 },
});
