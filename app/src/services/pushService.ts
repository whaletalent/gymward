// app/src/services/pushService.ts
// Remote push (friend requests): registers this device's Expo push token for the signed-in user,
// removes it on logout, and opens the right screen when a notification is tapped.
// Remote push needs a dev/production build: in Expo Go (or without an EAS projectId) every call
// here is a quiet no-op, so the app keeps working there.
import * as Notifications from "expo-notifications";
import * as Device from "expo-device";
import Constants, { ExecutionEnvironment } from "expo-constants";
import { Platform } from "react-native";
import { router, type Href } from "expo-router";
import { supabase } from "./supabase";
import i18n, { currentLanguage } from "../i18n";

let currentToken: string | null = null;

function projectId(): string | undefined {
  return (
    Constants.expoConfig?.extra?.eas?.projectId ??
    Constants.easConfig?.projectId
  );
}

function pushSupported(): boolean {
  return (
    Platform.OS === "android" &&
    Device.isDevice &&
    Constants.executionEnvironment !== ExecutionEnvironment.StoreClient && // Expo Go
    !!projectId()
  );
}

// Android channel used by the server (`channelId: "social"` in send_push_to_user).
async function ensureChannel() {
  await Notifications.setNotificationChannelAsync("social", {
    name: i18n.t("notifications:channels.social"),
    importance: Notifications.AndroidImportance.HIGH,
  });
}

// Call after sign-in. Asks for permission once; if refused, does nothing.
export async function registerForPush(): Promise<void> {
  if (!pushSupported()) return;
  try {
    await ensureChannel();
    let { granted } = await Notifications.getPermissionsAsync();
    if (!granted)
      granted = (await Notifications.requestPermissionsAsync()).granted;
    if (!granted) return;

    const { data: token } = await Notifications.getExpoPushTokenAsync({
      projectId: projectId(),
    });
    await saveToken(token);
    currentToken = token;
  } catch (e) {
    // Best effort: no push is not a reason to break sign-in.
    console.warn("[push] register failed", e);
  }
}

// The server writes friend-request pushes in the language stored with the token.
async function saveToken(token: string) {
  const { error } = await supabase.rpc("register_push_token", {
    p_token: token,
    p_platform: Platform.OS,
    p_locale: currentLanguage(),
  });
  if (error) throw error;
}

// Call when the app language changes: re-saves this device's token with the new language
// and renames the Android channel.
export async function refreshPushLocale(): Promise<void> {
  if (!currentToken) return;
  try {
    await ensureChannel();
    await saveToken(currentToken);
  } catch (e) {
    console.warn("[push] locale update failed", e);
  }
}

// Call before sign-out, while the session can still delete its own row.
export async function unregisterPush(): Promise<void> {
  if (!currentToken) return;
  try {
    // supabase-js reports failures in `error` and does not throw.
    const { error } = await supabase
      .from("push_tokens")
      .delete()
      .eq("token", currentToken);
    if (error) throw error;
    currentToken = null;
  } catch (e) {
    // The row stays: the next sign-in on this device re-registers the token for the new user.
    console.warn("[push] unregister failed", e);
  }
}

function openFromNotification(
  response: Notifications.NotificationResponse | null,
) {
  const url = response?.notification.request.content.data?.url;
  if (typeof url === "string" && url.startsWith("/")) router.push(url as Href);
}

// Taps while the app is running, plus the tap that launched it. Returns the cleanup.
export function listenForPushTaps(): () => void {
  const sub =
    Notifications.addNotificationResponseReceivedListener(openFromNotification);
  Notifications.getLastNotificationResponseAsync()
    .then(openFromNotification)
    .catch(() => {});
  return () => sub.remove();
}
