// All translations, bundled. English is the reference shape: pt-BR must have exactly the same keys
// (typecheck enforces missing keys here; `npm test` checks both directions and the {{variables}}).
import enCommon from "./locales/en/common.json";
import enAuth from "./locales/en/auth.json";
import enHome from "./locales/en/home.json";
import enWorkouts from "./locales/en/workouts.json";
import enSession from "./locales/en/session.json";
import enSocial from "./locales/en/social.json";
import enProfile from "./locales/en/profile.json";
import enAssessment from "./locales/en/assessment.json";
import enAchievements from "./locales/en/achievements.json";
import enNotifications from "./locales/en/notifications.json";
import ptCommon from "./locales/pt-BR/common.json";
import ptAuth from "./locales/pt-BR/auth.json";
import ptHome from "./locales/pt-BR/home.json";
import ptWorkouts from "./locales/pt-BR/workouts.json";
import ptSession from "./locales/pt-BR/session.json";
import ptSocial from "./locales/pt-BR/social.json";
import ptProfile from "./locales/pt-BR/profile.json";
import ptAssessment from "./locales/pt-BR/assessment.json";
import ptAchievements from "./locales/pt-BR/achievements.json";
import ptNotifications from "./locales/pt-BR/notifications.json";

export const defaultNS = "common";

const en = {
  common: enCommon,
  auth: enAuth,
  home: enHome,
  workouts: enWorkouts,
  session: enSession,
  social: enSocial,
  profile: enProfile,
  assessment: enAssessment,
  achievements: enAchievements,
  notifications: enNotifications,
};

// Same tree as English, every leaf a string.
type Shape<T> = {
  [K in keyof T]: T[K] extends string ? string : Shape<T[K]>;
};

const ptBR: Shape<typeof en> = {
  common: ptCommon,
  auth: ptAuth,
  home: ptHome,
  workouts: ptWorkouts,
  session: ptSession,
  social: ptSocial,
  profile: ptProfile,
  assessment: ptAssessment,
  achievements: ptAchievements,
  notifications: ptNotifications,
};

export const resources = { en, "pt-BR": ptBR };

export type Namespace = keyof typeof en;
export const namespaces = Object.keys(en) as Namespace[];
