// Standard alert for failed mutations (friendships etc.). Our own errors are AppError (already
// translated when thrown); anything else (raw Postgrest/network errors in English) is never shown
// as-is: it becomes the generic or the offline message in the active language.
import { Alert } from "react-native";
import i18n from "../i18n";
import { AppError } from "./appError";

export function mutationErrorMessage(e: unknown): string {
  const msg = (e as { message?: unknown } | null)?.message;
  const text = typeof msg === "string" ? msg : "";
  if (e instanceof TypeError || /network|fetch|timeout/i.test(text))
    return i18n.t("common:errors.offline");
  if (e instanceof AppError) return e.message;
  return i18n.t("common:errors.fallback");
}

export function alertMutationError(e: unknown) {
  Alert.alert(i18n.t("common:errors.title"), mutationErrorMessage(e));
}
