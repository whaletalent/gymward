// Estado da relação com outro usuário, derivado das queries de amigos e pedidos.
// Compartilhado pela Busca e pelo Perfil público.
import { FriendRequests, PublicProfile } from "../types";

export type Relationship =
  "none" | "incoming" | "outgoing" | "friends" | "self";

export function relationshipOf(
  userId: string,
  friends: Pick<PublicProfile, "id">[] | undefined,
  requests: FriendRequests | undefined,
  myId?: string | null,
): Relationship {
  if (myId && userId === myId) return "self";
  if (friends?.some((f) => f.id === userId)) return "friends";
  if (requests?.incoming.some((r) => r.user.id === userId)) return "incoming";
  if (requests?.outgoing.some((r) => r.user.id === userId)) return "outgoing";
  return "none";
}

// Id da amizade pendente recebida de userId (para aceitar no lugar).
export function incomingRequestId(
  userId: string,
  requests: FriendRequests | undefined,
): string | undefined {
  return requests?.incoming.find((r) => r.user.id === userId)?.friendshipId;
}
