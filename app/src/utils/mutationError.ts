// Alerta padrão para falhas de mutação (amizades etc.). Cobre Error e PostgrestError (ambos têm message).
import { Alert } from "react-native";

export function alertMutationError(e: unknown) {
  const msg = (e as { message?: unknown } | null)?.message;
  Alert.alert("Ops", typeof msg === "string" && msg ? msg : "Não foi possível concluir. Tente de novo.");
}
