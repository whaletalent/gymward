import { Stack } from "expo-router";
import { theme } from "../../theme";

// Stub temporário - Task 6 substitui por Tabs com Home/Library/Social/Profile.
export default function TabsLayout() {
  return (
    <Stack screenOptions={{
      headerShown: false,
      contentStyle: { backgroundColor: theme.colors.background },
    }} />
  );
}
