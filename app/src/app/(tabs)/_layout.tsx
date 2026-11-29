import { Tabs } from "expo-router";
import { FloatingTabBar } from "../../components/ui/FloatingTabBar";
import { theme } from "../../theme";
import { useTranslation } from "react-i18next";

export default function TabLayout() {
  const { t } = useTranslation();
  return (
    <Tabs
      tabBar={(p) => <FloatingTabBar {...p} />}
      screenOptions={{
        headerShown: false,
        animation: "none",
        sceneStyle: { backgroundColor: theme.colors.ground },
      }}
    >
      <Tabs.Screen name="home" options={{ title: t("tabs.home") }} />
      <Tabs.Screen name="workouts" options={{ title: t("tabs.workouts") }} />
      <Tabs.Screen name="social" options={{ title: t("tabs.social") }} />
      <Tabs.Screen name="profile" options={{ title: t("tabs.profile") }} />
    </Tabs>
  );
}
