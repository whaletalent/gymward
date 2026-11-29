// app/src/services/notifications.ts
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { supabase } from "./supabase";
import { fetchWeekProgress } from "./userStatsService";
import i18n from "../i18n";

const STREAK_REMINDER_KEY = "streakReminderEnabled";
const WEEKLY_GOAL = 3;
const REMINDER_DOW = 6; // Saturday (getDay: 0=Sunday … 6=Saturday)
const REMINDER_HOUR = 9;

let initialized = false;

export async function initNotifications(): Promise<void> {
  if (initialized) return;
  initialized = true;

  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });

  await ensureReminderChannel();
}

// Android channel for local reminders; re-run on sync so its name follows the app language.
async function ensureReminderChannel(): Promise<void> {
  if (Platform.OS !== "android") return;
  await Notifications.setNotificationChannelAsync("default", {
    name: i18n.t("notifications:channels.reminders"),
    importance: Notifications.AndroidImportance.DEFAULT,
  });
}

export async function isStreakReminderEnabled(): Promise<boolean> {
  return (await AsyncStorage.getItem(STREAK_REMINDER_KEY)) === "true";
}

async function ensurePermission(): Promise<boolean> {
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  const req = await Notifications.requestPermissionsAsync();
  return req.granted;
}

export async function cancelStreakReminder(): Promise<void> {
  // É o único tipo de notificação agendada no app.
  await Notifications.cancelAllScheduledNotificationsAsync();
}

// Sábado 09:00 da semana ISO atual; null se já passou (ou se hoje é domingo).
export function nextReminderDate(now: Date): Date | null {
  const dow = now.getDay(); // 0=domingo … 6=sábado
  if (dow === 0) return null; // domingo: o sábado desta semana ISO já passou
  const target = new Date(now);
  target.setDate(now.getDate() + (REMINDER_DOW - dow));
  target.setHours(REMINDER_HOUR, 0, 0, 0);
  return target.getTime() > now.getTime() ? target : null;
}

export async function setStreakReminderEnabled(
  enabled: boolean,
): Promise<void> {
  await AsyncStorage.setItem(STREAK_REMINDER_KEY, enabled ? "true" : "false");
  if (enabled) {
    await ensurePermission();
    await syncStreakReminder();
  } else {
    await cancelStreakReminder();
  }
}

export async function syncStreakReminder(): Promise<void> {
  if (!(await isStreakReminderEnabled())) {
    await cancelStreakReminder();
    return;
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    await cancelStreakReminder();
    return;
  }

  if (!(await ensurePermission())) return;

  await ensureReminderChannel();
  const count = await fetchWeekProgress();
  await cancelStreakReminder();
  if (count >= WEEKLY_GOAL) return;

  const date = nextReminderDate(new Date());
  if (!date) return;

  const remaining = WEEKLY_GOAL - count;
  await Notifications.scheduleNotificationAsync({
    content: {
      title: i18n.t("notifications:streakReminder.title"),
      body: i18n.t("notifications:streakReminder.body", { count: remaining }),
    },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date },
  });
}
