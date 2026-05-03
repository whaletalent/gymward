import { Stack } from "expo-router";
import { theme } from "../../theme";

export default function WorkoutLayout() {
  return (
    <Stack screenOptions={{
      headerStyle: { backgroundColor: theme.colors.background },
      headerTintColor: theme.colors.text,
      headerTitleStyle: { fontWeight: "700" },
    }} />
  );
}
