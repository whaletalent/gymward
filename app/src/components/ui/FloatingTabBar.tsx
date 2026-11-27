import React from "react";
import { Keyboard, Platform, StyleSheet, View } from "react-native";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Icon, IconName } from "./Icon";
import { PressableScale } from "./PressableScale";
import { theme } from "../../theme";

// Bottom padding tab screens add to their scroll content (plus insets.bottom).
export const TAB_BAR_SPACE = 56 + 12 + 22;

// Bottom padding for tab screen content. Tab roots use SafeAreaView edges={["top"]}, so insets.bottom is added here.
export function useTabBarSpace() {
  const insets = useSafeAreaInsets();
  return TAB_BAR_SPACE + insets.bottom;
}

const TABS: { name: string; icon: IconName; label: string }[] = [
  { name: "home", icon: "home", label: "Início" },
  { name: "workouts", icon: "dumbbell", label: "Meu Treino" },
  { name: "social", icon: "trophy", label: "Social" },
  { name: "profile", icon: "user", label: "Perfil" },
];

// Tab switches never animate: the active fill changes instantly; press feedback comes from PressableScale.
export function FloatingTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const c = theme.colors;
  const [kbShown, setKbShown] = React.useState(false);
  React.useEffect(() => {
    // custom tabBar bypasses tabBarHideOnKeyboard; hide the floating bar while the keyboard is up
    const show = Keyboard.addListener(Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow", () => setKbShown(true));
    const hide = Keyboard.addListener(Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide", () => setKbShown(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);
  const activeName = state.routes[state.index]?.name;

  if (kbShown) return null;

  return (
    <View pointerEvents="box-none" style={[styles.wrap, { bottom: 22 + insets.bottom }]}>
      <View style={styles.bar} accessibilityRole="tablist">
        {TABS.map((tab) => {
          const route = state.routes.find((r) => r.name === tab.name);
          if (!route) return null;
          const focused = activeName === tab.name;
          const onPress = () => {
            const event = navigation.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
            if (!focused && !event.defaultPrevented) navigation.navigate(route.name);
          };
          return (
            <PressableScale
              key={route.key}
              haptic={focused ? "none" : "select"}
              onPress={onPress}
              accessibilityRole="tab"
              accessibilityLabel={tab.label}
              accessibilityState={{ selected: focused }}
              style={[styles.btn, { backgroundColor: focused ? c.green : c.text }]}
            >
              <Icon name={tab.icon} size={22} color={c.onAccent} />
            </PressableScale>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: "absolute", left: 0, right: 0, alignItems: "center" },
  bar: {
    flexDirection: "row",
    gap: 8,
    padding: 6,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.elevated,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 30,
    elevation: 16,
  },
  btn: { width: 56, height: 56, borderRadius: 28, alignItems: "center", justifyContent: "center" },
});
