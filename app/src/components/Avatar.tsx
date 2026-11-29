// app/src/components/Avatar.tsx
import React, { useEffect, useState } from "react";
import { View, Image, StyleSheet } from "react-native";
import { Text } from "./ui/Text";
import { theme } from "../theme";

interface AvatarProps {
  uri?: string | null;
  name: string;
  size?: number;
}

export function Avatar({ uri, name, size = 40 }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setFailed(false);
  }, [uri]);

  const initial = (name?.[0] ?? "?").toUpperCase();
  const dim = { width: size, height: size, borderRadius: size / 2 };

  if (uri && !failed) {
    return (
      <Image
        source={{ uri }}
        style={[dim, styles.image]}
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <View style={[dim, styles.fallback]}>
      <Text style={[styles.initial, { fontSize: size * 0.4 }]}>{initial}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  image: { backgroundColor: theme.colors.card },
  fallback: {
    backgroundColor: theme.colors.card,
    alignItems: "center",
    justifyContent: "center",
  },
  initial: { color: theme.colors.text, fontWeight: theme.fontWeight.bold },
});
