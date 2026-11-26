import { Tabs } from "expo-router";
import { FloatingTabBar } from "../../components/ui/FloatingTabBar";
import { theme } from "../../theme";

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(p) => <FloatingTabBar {...p} />}
      screenOptions={{
        headerShown: false,
        animation: "none",
        tabBarHideOnKeyboard: true,
        sceneStyle: { backgroundColor: theme.colors.background },
      }}
    >
      <Tabs.Screen name="home" options={{ title: "Início" }} />
      <Tabs.Screen name="workouts" options={{ title: "Meu Treino" }} />
      <Tabs.Screen name="social" options={{ title: "Social" }} />
      <Tabs.Screen name="profile" options={{ title: "Perfil" }} />
    </Tabs>
  );
}
