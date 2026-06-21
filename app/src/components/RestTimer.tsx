import React, { useEffect, useState } from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { Text } from "./ui/Text";
import { theme } from "../theme";

interface RestTimerProps {
  seconds: number;
  onFinish: () => void;
  onSkip: () => void;
}

export function RestTimer({ seconds, onFinish, onSkip }: RestTimerProps) {
  const [remaining, setRemaining] = useState(seconds);

  useEffect(() => {
    if (remaining <= 0) {
      onFinish();
      return;
    }
    const timer = setTimeout(() => setRemaining(remaining - 1), 1000);
    return () => clearTimeout(timer);
  }, [remaining]);

  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;

  return (
    <View style={styles.overlay}>
      <View style={styles.container}>
        <Text style={styles.label}>DESCANSO</Text>
        <Text style={styles.time}>
          {mins}:{secs.toString().padStart(2, "0")}
        </Text>
        <TouchableOpacity style={styles.skipBtn} onPress={onSkip}>
          <Text style={styles.skipText}>Pular</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: "rgba(0,0,0,0.85)", justifyContent: "center", alignItems: "center",
    zIndex: 100,
  },
  container: { alignItems: "center" },
  label: { color: theme.colors.primary, fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.extrabold, letterSpacing: 3 },
  time: { color: theme.colors.text, fontSize: 72, fontWeight: theme.fontWeight.extrabold, marginVertical: theme.spacing.lg },
  skipBtn: { backgroundColor: theme.colors.surface, paddingHorizontal: theme.spacing.xl, paddingVertical: theme.spacing.md, borderRadius: theme.borderRadius.lg },
  skipText: { color: theme.colors.textSecondary, fontSize: theme.fontSize.lg, fontWeight: theme.fontWeight.bold },
});
