// app/src/components/session/ExerciseTabs.tsx
// Seletor horizontal de exercícios da sessão (pílulas sobre a imagem, Session.dc.html).
// Troca de aba é frequente → sem animação; a pílula ativa é rolada para dentro da vista.
import React, { useEffect, useRef } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { Text } from "../ui/Text";
import { PressableScale } from "../ui/PressableScale";
import { theme } from "../../theme";

interface ExerciseTabsProps {
  items: { key: string; label: string }[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

const SIDE = 20;

export function ExerciseTabs({
  items,
  activeIndex,
  onSelect,
}: ExerciseTabsProps) {
  const scrollRef = useRef<ScrollView>(null);
  const xs = useRef<number[]>([]);

  useEffect(() => {
    const x = xs.current[activeIndex];
    if (x != null)
      scrollRef.current?.scrollTo({ x: Math.max(0, x - SIDE), animated: true });
  }, [activeIndex]);

  return (
    <ScrollView
      ref={scrollRef}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
      style={styles.scroll}
    >
      {items.map((it, i) => {
        const active = i === activeIndex;
        return (
          <PressableScale
            key={it.key}
            haptic={active ? "none" : "select"}
            onPress={() => onSelect(i)}
            onLayout={(e) => {
              xs.current[i] = e.nativeEvent.layout.x;
            }}
            hitSlop={{ top: 5, bottom: 5 }}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            style={[styles.pill, active ? styles.pillActive : null]}
          >
            <Text
              style={[styles.text, active ? styles.textActive : null]}
              numberOfLines={1}
            >
              {it.label}
            </Text>
          </PressableScale>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 0 },
  content: { paddingHorizontal: SIDE, gap: 6 },
  pill: {
    height: 34,
    paddingHorizontal: 14,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.ground,
    justifyContent: "center",
  },
  pillActive: { backgroundColor: theme.colors.green },
  text: { fontSize: 13, color: theme.colors.chipText },
  textActive: { fontWeight: "700", color: theme.colors.onAccent },
});
