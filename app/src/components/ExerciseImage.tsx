// app/src/components/ExerciseImage.tsx
import React, { useEffect, useState } from "react";
import { View, Image, StyleSheet } from "react-native";
import { theme } from "../theme";
import { Icon } from "./ui/Icon";

interface ExerciseImageProps {
  imageUrl?: string | null;
  size?: number;
}

export function ExerciseImage({ imageUrl, size = 64 }: ExerciseImageProps) {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setFailed(false);
  }, [imageUrl]);

  const dim = {
    width: size,
    height: size,
    borderRadius: theme.borderRadius.md,
  };

  if (imageUrl && !failed) {
    return (
      <Image
        source={{ uri: imageUrl }}
        style={dim}
        resizeMode="cover"
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <View style={[dim, styles.placeholder]}>
      <Icon name="dumbbell" size={size * 0.5} color={theme.colors.textMuted} />
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.elevated,
  },
});
