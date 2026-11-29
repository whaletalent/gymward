import React, { useEffect, useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { theme } from "../../theme";

interface FormScreenProps {
  children: React.ReactNode;
  /**
   * Where the top safe-area inset goes.
   * - "content" (default): padding at the top of the scroll content, so the header scrolls away.
   * - "fixed": padding on the screen itself, so nothing ever scrolls under the status bar.
   */
  topInset?: "content" | "fixed";
  /** Extra space below the top inset (inside the scroll content). */
  topGap?: number;
  /** Space below the last content, on top of the bottom inset (when there's no footer). */
  bottomGap?: number;
  /** Pinned below the scroll view (e.g. a save bar). It receives the bottom inset as padding. */
  footer?: React.ReactNode;
  contentContainerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
}

// iOS reports the keyboard before it moves (will*); Android only after (did*).
const SHOW_EVENT =
  Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
const HIDE_EVENT =
  Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

function useKeyboardVisible() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const show = Keyboard.addListener(SHOW_EVENT, () => setVisible(true));
    const hide = Keyboard.addListener(HIDE_EVENT, () => setVisible(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);
  return visible;
}

// Shared shell of the form screens (Login, Register, Username, Assessment): safe area top and bottom,
// keyboard avoiding and a ScrollView that keeps taps on buttons while the keyboard is up.
// The keyboard already covers the home indicator, so the bottom inset is dropped while it is open
// (otherwise the content/footer floats an extra ~34px above the keyboard on iOS).
export function FormScreen({
  children,
  topInset = "content",
  topGap = 0,
  bottomGap = theme.spacing.xl,
  footer,
  contentContainerStyle,
  style,
}: FormScreenProps) {
  const insets = useSafeAreaInsets();
  const keyboardVisible = useKeyboardVisible();
  const safeBottom = keyboardVisible ? 0 : insets.bottom;
  const fixedTop = topInset === "fixed";

  return (
    <KeyboardAvoidingView
      style={[
        styles.container,
        fixedTop ? { paddingTop: insets.top } : null,
        style,
      ]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          contentContainerStyle,
          {
            paddingTop: (fixedTop ? 0 : insets.top) + topGap,
            paddingBottom: bottomGap + (footer ? 0 : safeBottom),
          },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
      {footer ? (
        <View style={{ paddingBottom: Math.max(safeBottom, 12) }}>
          {footer}
        </View>
      ) : null}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.ground },
  scroll: { flex: 1 },
  content: { flexGrow: 1 },
});
