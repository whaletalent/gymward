import * as Haptics from "expo-haptics";

function safe(fn: () => Promise<void>) {
  try {
    fn().catch(() => {});
  } catch {
    // haptics indisponível: ignorar
  }
}

export const tapLight = () =>
  safe(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light));
export const select = () => safe(() => Haptics.selectionAsync());
export const success = () =>
  safe(() =>
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
  );
