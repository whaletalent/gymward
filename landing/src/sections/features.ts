import { lazy, type ComponentType, type LazyExoticComponent } from "react";
import type { DemoModule } from "../components/LazyDemo";
import type { Dict } from "../i18n/en";

export type FeatureId = keyof Dict["walkthrough"]["items"];

/** Title and body live in the dictionary (walkthrough.items[id]). */
export type Feature = {
  id: FeatureId;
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

function feature(id: FeatureId, load: () => Promise<DemoModule>): Feature {
  return { id, load, Demo: lazy(load) };
}

// Spec order. Copy describes what the app does today (see the spec's feature list).
export const FEATURES: Feature[] = [
  feature("treinos", workouts),
  feature("sessao", session),
  feature("descanso", rest),
  feature("recordes", records),
  feature("resumo", summary),
  feature("conquistas", achievements),
  feature("biblioteca", library),
];
