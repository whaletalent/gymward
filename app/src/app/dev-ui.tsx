import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import Animated from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { Text } from "../components/ui/Text";
import { Button } from "../components/ui/Button";
import { Chip } from "../components/ui/Chip";
import { Checkbox } from "../components/ui/Checkbox";
import { SegmentedControl } from "../components/ui/SegmentedControl";
import { ProgressBar } from "../components/ui/ProgressBar";
import { TextField } from "../components/ui/TextField";
import { AccentCard } from "../components/ui/AccentCard";
import { Icon, ICON_NAMES } from "../components/ui/Icon";
import { popIn, riseIn } from "../components/ui/entering";
import { workoutVisual } from "../utils/workoutVisual";
import { theme } from "../theme";

const noop = () => {};

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.section}>
      <Text variant="display" style={styles.sectionTitle}>
        {title}
      </Text>
      {children}
    </View>
  );
}

export default function DevUi() {
  const [checked, setChecked] = useState(false);
  const [seg, setSeg] = useState(0);
  const [chip, setChip] = useState(true);
  const [barKey, setBarKey] = useState(0);
  const [listKey, setListKey] = useState(0);
  const [popKey, setPopKey] = useState(0);

  if (!__DEV__) return null;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text variant="display" style={styles.title}>
          dev-ui
        </Text>

        <Section title="Button">
          <Button title="Primário" onPress={noop} />
          <Button title="Primário lg" size="lg" icon="play" onPress={noop} />
          <Button title="Ghost" variant="ghost" onPress={noop} />
          <Button title="Dark" variant="dark" onPress={noop} />
          <Button
            title="Dark accent"
            variant="dark"
            accent={theme.colors.yellow}
            onPress={noop}
          />
          <Button title="Carregando" loading onPress={noop} />
          <Button title="Desabilitado" disabled onPress={noop} />
          <Button
            title="Ghost desabilitado"
            variant="ghost"
            disabled
            onPress={noop}
          />
        </Section>

        <Section title="Chip">
          <View style={styles.row}>
            <Chip
              label="Neutro"
              selected={chip}
              onPress={() => setChip((v) => !v)}
            />
            <Chip label="Neutro off" onPress={noop} />
            <Chip
              label="Azul"
              tone="blue"
              selected={chip}
              onPress={() => setChip((v) => !v)}
            />
            <Chip label="Azul off" tone="blue" onPress={noop} />
          </View>
        </Section>

        <Section title="Checkbox">
          <View style={styles.row}>
            <Checkbox checked={checked} onChange={setChecked} />
            <Checkbox checked disabled />
            <Checkbox checked={false} disabled />
          </View>
        </Section>

        <Section title="SegmentedControl">
          <SegmentedControl
            options={["Global", "Amigos", "Mês"]}
            value={seg}
            onChange={setSeg}
          />
        </Section>

        <Section title="ProgressBar 0.56">
          <ProgressBar key={barKey} progress={0.56} />
          <Button
            title="remount"
            variant="ghost"
            onPress={() => setBarKey((k) => k + 1)}
          />
        </Section>

        <Section title="TextField">
          <TextField label="Normal" placeholder="Digite aqui" />
          <TextField
            label="Erro"
            placeholder="Digite aqui"
            error="Campo obrigatório"
          />
          <TextField label="Senha" placeholder="Senha" secureTextEntry />
          <TextField label="Prefixo" placeholder="usuario" prefix="@" />
          <TextField
            label="Status ok"
            placeholder="usuario"
            prefix="@"
            status={{ tone: "ok", text: "Disponível" }}
          />
          <TextField
            label="Status erro"
            placeholder="usuario"
            prefix="@"
            status={{ tone: "error", text: "Indisponível" }}
          />
          <TextField
            label="Status muted"
            placeholder="usuario"
            prefix="@"
            status={{ tone: "muted", text: "Verificando..." }}
          />
        </Section>

        <Section title="AccentCard">
          {[0, 1, 2].map((i) => {
            const v = workoutVisual(i);
            return (
              <AccentCard
                key={i}
                color={v.color}
                ink={v.ink}
                image={v.image}
                style={styles.accent}
              >
                <Text
                  variant="display"
                  style={{ color: v.ink, fontSize: 20, padding: 16 }}
                >
                  workoutVisual({i})
                </Text>
              </AccentCard>
            );
          })}
        </Section>

        <Section title="riseIn">
          <View key={listKey} style={{ gap: 8 }}>
            {[0, 1, 2, 3, 4].map((i) => (
              <Animated.View key={i} entering={riseIn(i)} style={styles.rise}>
                <Text>Linha {i + 1}</Text>
              </Animated.View>
            ))}
          </View>
          <Button
            title="replay"
            variant="ghost"
            onPress={() => setListKey((k) => k + 1)}
          />
        </Section>

        <Section title="popIn">
          <View key={popKey} style={{ flexDirection: "row", gap: 8 }}>
            {[0, 1, 2].map((i) => (
              <Animated.View
                key={i}
                entering={popIn(i)}
                style={[styles.rise, { flex: 1 }]}
              >
                <Text>Pop {i + 1}</Text>
              </Animated.View>
            ))}
          </View>
          <Button
            title="replay"
            variant="ghost"
            onPress={() => setPopKey((k) => k + 1)}
          />
        </Section>

        <Section title="Icon">
          <View style={styles.grid}>
            {ICON_NAMES.map((name) => (
              <View key={name} style={styles.cell}>
                <Icon name={name} size={24} color={theme.colors.text} />
                <Text style={styles.cellLabel} numberOfLines={1}>
                  {name}
                </Text>
              </View>
            ))}
          </View>
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.ground },
  content: { padding: 20, paddingBottom: 60, gap: 28 },
  title: { color: theme.colors.text, fontSize: 28 },
  section: { gap: 12 },
  sectionTitle: {
    color: theme.colors.textSecondary,
    fontSize: 13,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    alignItems: "center",
  },
  accent: { minHeight: 110 },
  rise: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.cardSm,
    padding: 16,
  },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  cell: {
    width: 80,
    paddingVertical: 12,
    alignItems: "center",
    gap: 6,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.cardSm,
  },
  cellLabel: { color: theme.colors.textMuted, fontSize: 11 },
});
