import React from "react";
import { Image, ImageSourcePropType, StyleSheet, View } from "react-native";
import { theme } from "../../theme";

interface AuthHeroProps {
  image: ImageSourcePropType;
  height?: number;
}

// Top illustration block of the auth screens: image with 40px rounded bottom corners.
export function AuthHero({ image, height = 330 }: AuthHeroProps) {
  return (
    <View style={[styles.hero, { height }]}>
      <Image source={image} style={styles.image} resizeMode="cover" />
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: theme.colors.surface,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    overflow: "hidden",
  },
  image: { width: "100%", height: "100%" },
});
