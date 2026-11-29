// app/src/components/AnimatedExerciseImage.tsx
import React, { useEffect, useState } from "react";
import { View, Image, StyleSheet } from "react-native";
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { theme } from "../theme";
import { EASE_OUT } from "../theme/motion";
import { Icon } from "./ui/Icon";

interface AnimatedExerciseImageProps {
  imageUrl?: string | null;
  size: number;
}

const FRAME_INTERVAL_MS = 900;
const FADE_MS = 350;
const HOLD_MS = FRAME_INTERVAL_MS - FADE_MS;
const FADE = { duration: FADE_MS, easing: EASE_OUT };

// Deriva o frame de fim (1.jpg) a partir do frame de início (0.jpg) no bucket exercise-images.
// Só exercícios da free-exercise-db têm esse padrão; curados/custom retornam null (ficam estáticos).
function deriveFrame1(url?: string | null): string | null {
  if (!url) return null;
  if (!/\/exercise-images\/.+\/0\.jpg$/.test(url)) return null;
  return url.replace(/\/0\.jpg$/, "/1.jpg");
}

export function AnimatedExerciseImage({
  imageUrl,
  size,
}: AnimatedExerciseImageProps) {
  const reduced = useReducedMotion();
  // Movimento reduzido: fica no frame 0 estático (o frame 1 nem é carregado)
  const frame1Url = reduced ? null : deriveFrame1(imageUrl);

  const [frame0Failed, setFrame0Failed] = useState(false);
  const [frame0Loaded, setFrame0Loaded] = useState(false);
  const [frame1Loaded, setFrame1Loaded] = useState(false);
  const [frame1Failed, setFrame1Failed] = useState(false);
  const opacity = useSharedValue(0); // opacidade do frame 1 (empilhado sobre o 0)

  // Reset quando a imagem muda
  useEffect(() => {
    setFrame0Failed(false);
    setFrame0Loaded(false);
    setFrame1Loaded(false);
    setFrame1Failed(false);
    cancelAnimation(opacity);
    opacity.value = 0;
  }, [imageUrl, opacity]);

  const canAnimate =
    !!frame1Url &&
    frame0Loaded &&
    frame1Loaded &&
    !frame0Failed &&
    !frame1Failed;

  // Loop de troca de frame na UI thread (só quando os dois frames carregaram): a cada
  // FRAME_INTERVAL_MS o frame 1 entra/sai num cross-fade de FADE_MS.
  useEffect(() => {
    if (!canAnimate) return;
    opacity.value = withDelay(
      FRAME_INTERVAL_MS,
      withRepeat(
        withSequence(
          withTiming(1, FADE),
          withDelay(HOLD_MS, withTiming(0, FADE)),
          withDelay(HOLD_MS, withTiming(0, { duration: 0 })),
        ),
        -1,
      ),
    );
    return () => {
      cancelAnimation(opacity);
      opacity.value = 0;
    };
  }, [canAnimate, opacity]);

  const frame1Style = useAnimatedStyle(() => ({ opacity: opacity.value }));

  const dim = {
    width: size,
    height: size,
    borderRadius: theme.borderRadius.lg,
  };

  // Placeholder: sem imagem ou frame 0 falhou
  if (!imageUrl || frame0Failed) {
    return (
      <View style={[dim, styles.placeholder]}>
        <Icon
          name="dumbbell"
          size={size * 0.3}
          color={theme.colors.textMuted}
        />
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
          style={[StyleSheet.absoluteFill, frame1Style]}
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
  placeholder: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.elevated,
  },
});
