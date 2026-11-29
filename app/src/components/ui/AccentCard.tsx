import React from "react";
import {
  Image,
  ImageResizeMode,
  ImageSourcePropType,
  ImageStyle,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";
import { theme } from "../../theme";

interface AccentCardProps {
  color: string;
  ink?: string;
  radius?: number;
  image?: ImageSourcePropType;
  imageStyle?: StyleProp<ImageStyle>;
  imageResizeMode?: ImageResizeMode;
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
}

// `ink` is the foreground colour for content; exposed for composers via the card's own children styling,
// kept as a prop so callers pair it with `color` (see workoutVisual).
export function AccentCard({
  color,
  radius = theme.radius.card,
  image,
  imageStyle,
  imageResizeMode = "cover",
  style,
  children,
}: AccentCardProps) {
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: color, borderRadius: radius },
        style,
      ]}
    >
      {image ? (
        <Image
          source={image}
          style={[styles.image, imageStyle]}
          resizeMode={imageResizeMode}
        />
      ) : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { overflow: "hidden" },
  image: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: "60%",
    height: "100%",
  },
});
