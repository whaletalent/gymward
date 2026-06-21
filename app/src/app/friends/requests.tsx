// app/src/app/friends/requests.tsx
import React from "react";
import { View, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from "react-native";
import { Text } from "../../components/ui/Text";
import { Stack, router } from "expo-router";
import { theme } from "../../theme";
import { useFriendRequests, useAcceptRequest, useRemoveFriendship } from "../../hooks/useSocial";
import { PublicProfile } from "../../types";
import { Avatar } from "../../components/Avatar";

function PersonRow({
  user,
  onOpen,
  children,
}: {
  user: PublicProfile;
  onOpen: () => void;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.row}>
      <View style={styles.avatarWrap}>
        <Avatar uri={user.avatarUrl} name={user.name} size={40} />
      </View>
      <TouchableOpacity style={styles.info} onPress={onOpen}>
        <Text style={styles.name} numberOfLines={1}>{user.name}</Text>
        <Text style={styles.username}>{user.username ? `@${user.username}` : "sem username"}</Text>
      </TouchableOpacity>
      <View style={styles.actions}>{children}</View>
    </View>
  );
}

export default function RequestsScreen() {
  const { data, isLoading } = useFriendRequests();
  const accept = useAcceptRequest();
  const remove = useRemoveFriendship();

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "Pedidos" }} />
      {isLoading ? (
        <ActivityIndicator color={theme.colors.primary} style={{ marginTop: theme.spacing.lg }} />
      ) : (
        <ScrollView>
          <Text style={styles.section}>RECEBIDOS ({data?.incoming.length ?? 0})</Text>
          {data && data.incoming.length > 0 ? (
            data.incoming.map(({ friendshipId, user }) => (
              <PersonRow key={friendshipId} user={user} onOpen={() => router.push({ pathname: "/user/[id]", params: { id: user.id } })}>
                <TouchableOpacity
                  style={styles.accept}
                  onPress={() => accept.mutate(friendshipId)}
                  disabled={accept.isPending}
                >
                  <Text style={styles.acceptText}>Aceitar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.decline}
                  onPress={() => remove.mutate(friendshipId)}
                  disabled={remove.isPending}
                >
                  <Text style={styles.declineText}>Recusar</Text>
                </TouchableOpacity>
              </PersonRow>
            ))
          ) : (
            <Text style={styles.empty}>Nenhum pedido recebido.</Text>
          )}

          <Text style={[styles.section, { marginTop: theme.spacing.xl }]}>
            ENVIADOS ({data?.outgoing.length ?? 0})
          </Text>
          {data && data.outgoing.length > 0 ? (
            data.outgoing.map(({ friendshipId, user }) => (
              <PersonRow key={friendshipId} user={user} onOpen={() => router.push({ pathname: "/user/[id]", params: { id: user.id } })}>
                <TouchableOpacity
                  style={styles.decline}
                  onPress={() => remove.mutate(friendshipId)}
                  disabled={remove.isPending}
                >
                  <Text style={styles.declineText}>Cancelar</Text>
                </TouchableOpacity>
              </PersonRow>
            ))
          ) : (
            <Text style={styles.empty}>Nenhum pedido enviado.</Text>
          )}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background, padding: theme.spacing.lg },
  section: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm, fontWeight: theme.fontWeight.bold, letterSpacing: 1, marginBottom: theme.spacing.sm },
  empty: { color: theme.colors.textMuted, fontSize: theme.fontSize.md },
  row: {
    flexDirection: "row", alignItems: "center", backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md, padding: theme.spacing.md, marginBottom: theme.spacing.sm,
  },
  avatarWrap: { marginRight: theme.spacing.md },
  info: { flex: 1 },
  name: { color: theme.colors.text, fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold },
  username: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm },
  actions: { flexDirection: "row", gap: theme.spacing.sm },
  accept: { backgroundColor: theme.colors.secondary, borderRadius: theme.borderRadius.sm, paddingVertical: 8, paddingHorizontal: 12 },
  acceptText: { color: theme.colors.background, fontWeight: theme.fontWeight.bold, fontSize: theme.fontSize.sm },
  decline: { backgroundColor: theme.colors.surfaceLight, borderRadius: theme.borderRadius.sm, paddingVertical: 8, paddingHorizontal: 12 },
  declineText: { color: theme.colors.text, fontWeight: theme.fontWeight.bold, fontSize: theme.fontSize.sm },
});
