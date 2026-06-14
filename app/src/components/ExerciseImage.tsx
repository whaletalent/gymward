// app/src/components/ExerciseImage.tsx
import React, { useEffect, useState } from "react";
import { View, Image, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "../theme";
import { muscleGroupColor } from "../utils/muscleGroups";

interface ExerciseImageProps {
  imageUrl?: string | null;
  muscleGroup: string;
  size?: number;
}

export function ExerciseImage({ imageUrl, muscleGroup, size = 64 }: ExerciseImageProps) {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setFailed(false);
  }, [imageUrl]);

  const dim = { width: size, height: size, borderRadius: theme.borderRadius.md };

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
    <View style={[dim, styles.placeholder, { backgroundColor: muscleGroupColor(muscleGroup) }]}>
      <Ionicons name="barbell" size={size * 0.5} color="#fff" />
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: { alignItems: "center", justifyContent: "center" },
});
