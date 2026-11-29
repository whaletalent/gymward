// app/src/app/friends/_layout.tsx
import { Stack } from "expo-router";
import { theme } from "../../theme";

export default function FriendsLayout() {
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
