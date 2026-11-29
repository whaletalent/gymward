// Alerta padrão para falhas de mutação (amizades etc.). Cobre Error e PostgrestError (ambos têm message).
import { Alert } from "react-native";

const FALLBACK = "Não foi possível concluir. Tente de novo.";
const OFFLINE = "Sem conexão. Tente de novo.";
// Mensagens pt-BR levantadas por nós (service/RPCs) têm acento ou palavras do domínio; o resto (inglês cru) não vaza.
const PT_BR = /[áàâãéêíóôõúç]|\b(voc[eê]|n[aã]o|pedido|amig\w*|usu[aá]rio)\b/i;

export function mutationErrorMessage(e: unknown): string {
  const msg = (e as { message?: unknown } | null)?.message;
  const text = typeof msg === "string" ? msg : "";
  if (e instanceof TypeError || /network|fetch|timeout/i.test(text))
    return OFFLINE;
  return text && PT_BR.test(text) ? text : FALLBACK;
}

export function alertMutationError(e: unknown) {
  Alert.alert("Ops", mutationErrorMessage(e));
}
