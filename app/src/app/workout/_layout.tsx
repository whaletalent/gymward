import { Stack } from "expo-router";
import { theme } from "../../theme";

export default function WorkoutLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        headerStyle: { backgroundColor: theme.colors.ground },
        headerTintColor: theme.colors.text,
        headerTitleStyle: { fontFamily: theme.fonts.display700 },
      }}
    />
  );
}
