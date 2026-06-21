// app/src/app/friends/_layout.tsx
import { Stack } from "expo-router";
import { theme } from "../../theme";

export default function FriendsLayout() {
  return (
    <Stack screenOptions={{
      headerStyle: { backgroundColor: theme.colors.background },
      headerTintColor: theme.colors.text,
      headerTitleStyle: { fontFamily: theme.fonts.title },
    }} />
  );
}
