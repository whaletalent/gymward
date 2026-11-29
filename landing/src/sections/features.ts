import { lazy, type ComponentType, type LazyExoticComponent } from "react";
import type { DemoModule } from "../components/LazyDemo";

export type Feature = {
  id: string;
  title: string;
  body: string;
  load: () => Promise<DemoModule>;
  Demo: LazyExoticComponent<ComponentType>;
};

const workouts = () =>
  import("../demos/screens/WorkoutsDemo").then((m) => ({
    default: m.WorkoutsDemo,
  }));
const session = () =>
  import("../demos/screens/SessionDemo").then((m) => ({
    default: m.SessionDemo,
  }));
const rest = () =>
  import("../demos/screens/RestDemo").then((m) => ({ default: m.RestDemo }));
const records = () =>
  import("../demos/screens/RestDemo").then((m) => ({ default: m.RecordsDemo }));
const summary = () =>
  import("../demos/screens/SummaryDemo").then((m) => ({
    default: m.SummaryDemo,
  }));
const achievements = () =>
  import("../demos/screens/AchievementsDemo").then((m) => ({
    default: m.AchievementsDemo,
  }));
const library = () =>
  import("../demos/screens/LibraryDemo").then((m) => ({
    default: m.LibraryDemo,
  }));

function feature(
  id: string,
  title: string,
  body: string,
  load: () => Promise<DemoModule>,
): Feature {
  return { id, title, body, load, Demo: lazy(load) };
}

// Spec order. Copy describes what the app does today (see the spec's feature list).
export const FEATURES: Feature[] = [
  feature(
    "treinos",
    "Treinos A, B e C",
    "Monte sua divisão uma vez, com séries, repetições, carga e descanso. Na hora de treinar, é só tocar no treino do dia.",
    workouts,
  ),
  feature(
    "sessao",
    "Série por série",
    "Anote peso e repetições. Marcou a série, a linha fica verde e o descanso começa sozinho.",
    session,
  ),
  feature(
    "descanso",
    "Descanso cronometrado",
    "O tempo corre sozinho e a tela já mostra o próximo exercício, com foto.",
    rest,
  ),
  feature(
    "recordes",
    "Recordes na hora",
    "Levantou mais que da última vez? O recorde aparece na tela ali mesmo, no meio do descanso.",
    records,
  ),
  feature(
    "resumo",
    "Resumo, XP e calorias",
    "No fim do treino: tempo, séries, volume, o XP que você ganhou e uma estimativa de calorias pelo seu peso, pelos exercícios e pelo tempo real.",
    summary,
  ),
  feature(
    "conquistas",
    "Conquistas",
    "Medalhas de bronze a platina por volume, frequência, recordes e semanas seguidas de treino.",
    achievements,
  ),
  feature(
    "biblioteca",
    "Biblioteca de exercícios",
    "Mais de 870 exercícios com foto e passo a passo. Busque pelo nome e adicione ao treino.",
    library,
  ),
];
