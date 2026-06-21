// app/src/components/AnimatedExerciseImage.tsx
import React, { useEffect, useRef, useState } from "react";
import { View, Image, Animated, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "../theme";
import { muscleGroupColor } from "../utils/muscleGroups";

interface AnimatedExerciseImageProps {
  imageUrl?: string | null;
  muscleGroup: string;
  size: number;
}

const FRAME_INTERVAL_MS = 900;
const FADE_MS = 350;

// Deriva o frame de fim (1.jpg) a partir do frame de início (0.jpg) no bucket exercise-images.
// Só exercícios da free-exercise-db têm esse padrão; curados/custom retornam null (ficam estáticos).
function deriveFrame1(url?: string | null): string | null {
  if (!url) return null;
  if (!/\/exercise-images\/.+\/0\.jpg$/.test(url)) return null;
  return url.replace(/\/0\.jpg$/, "/1.jpg");
}

export function AnimatedExerciseImage({ imageUrl, muscleGroup, size }: AnimatedExerciseImageProps) {
  const frame1Url = deriveFrame1(imageUrl);

  const [frame0Failed, setFrame0Failed] = useState(false);
  const [frame0Loaded, setFrame0Loaded] = useState(false);
  const [frame1Loaded, setFrame1Loaded] = useState(false);
  const [frame1Failed, setFrame1Failed] = useState(false);
  const [activeFrame, setActiveFrame] = useState<0 | 1>(0);
  const opacity = useRef(new Animated.Value(0)).current; // opacidade do frame 1 (empilhado sobre o 0)

  // Reset quando a imagem muda
  useEffect(() => {
    setFrame0Failed(false);
    setFrame0Loaded(false);
    setFrame1Loaded(false);
    setFrame1Failed(false);
    setActiveFrame(0);
    opacity.setValue(0);
  }, [imageUrl, opacity]);

  const canAnimate =
    !!frame1Url && frame0Loaded && frame1Loaded && !frame0Failed && !frame1Failed;

  // Loop de troca de frame (só quando os dois frames carregaram)
  useEffect(() => {
    if (!canAnimate) return;
    const intervalId = setInterval(() => {
      setActiveFrame((prev) => (prev === 0 ? 1 : 0));
    }, FRAME_INTERVAL_MS);
    return () => clearInterval(intervalId);
  }, [canAnimate]);

  // Cross-fade quando o frame ativo muda
  useEffect(() => {
    Animated.timing(opacity, {
      toValue: activeFrame === 1 ? 1 : 0,
      duration: FADE_MS,
      useNativeDriver: true,
    }).start();
  }, [activeFrame, opacity]);

  const dim = { width: size, height: size, borderRadius: theme.borderRadius.lg };

  // Placeholder: sem imagem ou frame 0 falhou
  if (!imageUrl || frame0Failed) {
    return (
      <View style={[dim, styles.placeholder, { backgroundColor: muscleGroupColor(muscleGroup) }]}>
        <Ionicons name="barbell" size={size * 0.3} color="#fff" />
      </View>
    );
  }

  return (
    <View style={[dim, styles.wrap]}>
      <Image
        source={{ uri: imageUrl }}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
        onLoad={() => setFrame0Loaded(true)}
        onError={() => setFrame0Failed(true)}
      />
      {frame1Url && !frame1Failed ? (
        <Animated.Image
          source={{ uri: frame1Url }}
          style={[StyleSheet.absoluteFill, { opacity }]}
          resizeMode="cover"
          onLoad={() => setFrame1Loaded(true)}
          onError={() => setFrame1Failed(true)}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { overflow: "hidden", backgroundColor: theme.colors.surface },
  placeholder: { alignItems: "center", justifyContent: "center" },
});
