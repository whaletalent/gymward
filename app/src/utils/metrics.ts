// app/src/utils/metrics.ts
// Funções puras de avaliação física. Tudo aqui é ESTIMATIVA (rotular na UI).
import type { ActivityLevel, BiologicalSex } from "../types";

const ACTIVITY_FACTOR: Record<ActivityLevel, number> = {
  sedentario: 1.2,
  leve: 1.375,
  moderado: 1.55,
  ativo: 1.725,
  muito_ativo: 1.9,
};

// Idade em anos completos a partir de uma data ISO (YYYY-MM-DD).
// Parsed as a calendar date, not `new Date(iso)`: that is UTC midnight, which in UTC-negative
// timezones (Brazil) falls on the previous local day and makes a birthday count a day early.
export function age(birthDateIso: string, now: Date = new Date()): number {
  const [y, m, d] = birthDateIso.slice(0, 10).split("-").map(Number);
  let years = now.getFullYear() - y;
  const month = now.getMonth() + 1;
  if (month < m || (month === m && now.getDate() < d)) years--;
  return years;
}

// IMC = peso / altura² (altura em metros).
export function bmi(weightKg: number, heightCm: number): number {
  const h = heightCm / 100;
  return weightKg / (h * h);
}

// BMI class as a key; the label lives in the assessment namespace (bmiClass.<key>).
export type BmiClass = "under" | "normal" | "over" | "obese";

export function bmiClass(bmiValue: number): BmiClass {
  if (bmiValue < 18.5) return "under";
  if (bmiValue < 25) return "normal";
  if (bmiValue < 30) return "over";
  return "obese";
}

// Taxa metabólica basal — Mifflin-St Jeor.
export function bmr(
  weightKg: number,
  heightCm: number,
  ageYears: number,
  sex: BiologicalSex,
): number {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * ageYears;
  return sex === "masculino" ? base + 5 : base - 161;
}

// Gasto calórico diário estimado.
export function tdee(bmrValue: number, activity: ActivityLevel): number {
  return bmrValue * ACTIVITY_FACTOR[activity];
}

// ─── Gasto calórico do treino (v3) ────────────────────────────────────────────
// Tudo é ESTIMATIVA. Modelo:
// 1. MET por exercício (Compendium of Physical Activities 2024): cardio pelo nome
//    (corrida, bike, corda…), força pelo padrão de movimento (multiarticular de
//    pernas/costas, empurrar/puxar de tronco, isolado, core).
// 2. kcal/min = MET × gasto de repouso da pessoa (TMB Mifflin-St Jeor / 1440),
//    como o Compendium recomenda. Sem altura/idade/sexo cai no padrão
//    1 MET = 3,5 ml O₂/kg/min.
// 3. Carga: a fase ativa de uma série escala com a carga relativa ao peso
//    corporal (carga/peso), de 0,85× a 1,35×.
// 4. Cadência: ~4 s/rep em multiarticulares, ~3 s/rep nos demais.
// 5. Descanso entre séries a 1,5 MET. EPOC ("afterburn") somado aos totais:
//    ~7% na força, 3–12% no cardio conforme a intensidade.

type MetExercise = {
  name?: string;
  muscleGroup?: string;
  category: string;
  equipment: string;
  // Valores do banco (exercises.met / seconds_per_rep); quando nulos, estima pelas regras abaixo.
  met?: number | null;
  secondsPerRep?: number | null;
};

// Dados da avaliação usados no cálculo. Só o peso é obrigatório.
export interface EnergyProfile {
  weightKg: number;
  heightCm?: number | null;
  birthDate?: string | null;
  biologicalSex?: BiologicalSex | null;
}

export function energyProfile(
  a:
    | {
        weightKg: number | null;
        heightCm?: number | null;
        birthDate?: string | null;
        biologicalSex?: BiologicalSex | null;
      }
    | null
    | undefined,
): EnergyProfile | null {
  if (!a || a.weightKg == null) return null;
  return {
    weightKg: a.weightKg,
    heightCm: a.heightCm,
    birthDate: a.birthDate,
    biologicalSex: a.biologicalSex,
  };
}

// kcal gastas por minuto em 1 MET, para esta pessoa.
export function kcalPerMetMinute(p: EnergyProfile): number {
  if (p.heightCm != null && p.birthDate && p.biologicalSex) {
    return (
      bmr(p.weightKg, p.heightCm, age(p.birthDate), p.biologicalSex) / 1440
    );
  }
  return (3.5 * p.weightKg) / 200;
}

const norm = (s: string | undefined) =>
  (s ?? "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

// Cardio pelo nome; ordem importa (primeira regra que casa vence).
const CARDIO_METS: [RegExp, number][] = [
  [/pular corda/, 11],
  [/sprint|treno|prowler/, 9.5],
  [/corrida|trilha|esteira \(corrida\)/, 9],
  [/caminhada/, 4.3],
  [/escada/, 9],
  [
    /burpee|mountain climber|escalada de montanha|skipping|salto|pliometric|depth jump|polichinelo/,
    8,
  ],
  [/remo/, 7],
  [/bicicleta reclinada/, 5.5],
  [/bicicleta|ciclismo|bike/, 7],
  [/patinacao|carioca|shuffle|chute no gluteo/, 7],
  [/eliptico/, 5],
  [/marreta|saco pesado/, 6],
  [/bola|medicine|arremesso|passe|rotacao/, 5],
];
const DEFAULT_CARDIO_MET = 7;

const COMPOUND_LOWER =
  /agachamento|levantamento terra|terra|afundo|avanco|passada|leg press|stiff|good morning|hip thrust|elevacao pelvica|arranco|clean|snatch|thruster|swing|step.?up|subida no (banco|caixote)/;
const ISOLATION =
  /rosca|extensao|elevacao (lateral|frontal)|crucifixo|flexora|extensora|cadeira|panturrilha|encolhimento|abducao|aducao|pullover|kickback|coice|face pull/;
const BIG_GROUPS = new Set(["Quadríceps", "Posterior", "Glúteos", "Costas"]);
const SMALL_GROUPS = new Set(["Bíceps", "Tríceps", "Antebraço", "Panturrilha"]);

export function isCompound(ex: MetExercise): boolean {
  if (ex.category !== "Força") return false;
  const n = norm(ex.name);
  if (COMPOUND_LOWER.test(n)) return true;
  if (ISOLATION.test(n)) return false;
  return (
    !SMALL_GROUPS.has(ex.muscleGroup ?? "") && ex.muscleGroup !== "Abdômen"
  );
}

export function exerciseMet(ex: MetExercise): number {
  if (ex.met != null) return ex.met;
  if (ex.category === "Cardio") {
    const n = norm(ex.name);
    return CARDIO_METS.find(([re]) => re.test(n))?.[1] ?? DEFAULT_CARDIO_MET;
  }
  if (ex.category === "Alongamento") return 2.3;
  const n = norm(ex.name);
  if (COMPOUND_LOWER.test(n)) return 6; // multiarticular de pernas/quadril, vigoroso
  if (ISOLATION.test(n) || SMALL_GROUPS.has(ex.muscleGroup ?? "")) return 3.5; // isolado
  if (ex.muscleGroup === "Abdômen") return 3.8; // core / calistenia leve
  if (BIG_GROUPS.has(ex.muscleGroup ?? "")) return 5.5; // remadas, puxadas, terra romeno…
  return 5; // supinos, desenvolvimentos, flexões, mergulhos
}

export function secondsPerRep(ex: MetExercise): number {
  if (ex.secondsPerRep != null) return ex.secondsPerRep;
  return isCompound(ex) ? 4 : 3;
}

// Fator da carga sobre a fase ativa: carga relativa ao peso corporal.
// Peso corporal (sem carga externa informada) conta como ~0,6× do corpo.
export function loadFactor(
  ex: MetExercise,
  loadKg: number | null | undefined,
  bodyKg: number,
): number {
  if (ex.category !== "Força") return 1;
  const ratio =
    loadKg != null && loadKg > 0
      ? loadKg / bodyKg
      : ex.equipment === "Corpo"
        ? 0.6
        : null;
  if (ratio == null) return 1;
  return Math.min(1.35, Math.max(0.85, 0.85 + 0.25 * ratio));
}

// MET de recuperação em pé entre séries (descanso conta, mas pouco).
export const REST_MET = 1.5;
// Cardio sem duração definida no plano assume 10 min (mesmo default da sessão).
const DEFAULT_CARDIO_MINUTES = 10;

function epocRate(ex: MetExercise, met: number): number {
  if (ex.category === "Cardio") return met >= 8 ? 0.12 : met >= 6 ? 0.07 : 0.03;
  if (ex.category === "Alongamento") return 0;
  return 0.07;
}

export function exerciseKcalPerMin(met: number, p: EnergyProfile): number {
  return met * kcalPerMetMinute(p);
}

// kcal por repetição (sem EPOC), para a tela do exercício.
export function exerciseKcalPerRep(
  ex: MetExercise,
  p: EnergyProfile,
  loadKg?: number | null,
): number {
  const met = exerciseMet(ex) * loadFactor(ex, loadKg, p.weightKg);
  return exerciseKcalPerMin(met, p) * (secondsPerRep(ex) / 60);
}

export function exerciseKcalPerSet(
  kcalPerRep: number,
  reps: number = 12,
): number {
  return kcalPerRep * reps;
}

// Total estimado de um treino planejado:
// - Cardio: kcal/min × minutos do plano (durationMinutes ?? 10).
// - Força e demais: tempo ativo (séries × reps × cadência) no MET × fator de carga
//   (target_weight), + descanso planejado ((séries − 1) × restSeconds) a REST_MET.
// - + EPOC.
export function workoutKcal(
  exercises: {
    exercise: MetExercise;
    targetSets: number;
    targetReps: number;
    restSeconds: number;
    targetWeight?: number | null;
    durationMinutes: number | null;
  }[],
  p: EnergyProfile,
): number {
  return exercises.reduce((sum, we) => {
    const ex = we.exercise;
    const met = exerciseMet(ex);
    let kcal: number;
    if (ex.category === "Cardio") {
      kcal =
        exerciseKcalPerMin(met, p) *
        (we.durationMinutes ?? DEFAULT_CARDIO_MINUTES);
    } else {
      const activeMin =
        (we.targetSets * we.targetReps * secondsPerRep(ex)) / 60;
      const restMin = (Math.max(0, we.targetSets - 1) * we.restSeconds) / 60;
      kcal =
        exerciseKcalPerMin(
          met * loadFactor(ex, we.targetWeight, p.weightKg),
          p,
        ) *
          activeMin +
        exerciseKcalPerMin(REST_MET, p) * restMin;
    }
    return sum + kcal * (1 + epocRate(ex, met));
  }, 0);
}

export interface SessionKcalItem {
  met?: number | null;
  secondsPerRep?: number | null;
  name?: string;
  muscleGroup?: string;
  category: string;
  equipment: string;
  actualReps: number | null; // força
  actualWeight?: number | null; // força
  actualDurationMin: number | null; // cardio
}

// Kcal da sessão CONCLUÍDA, reconstruída dos dados reais. `items` = apenas os
// sets concluídos, já achatados pelo caller (join sets × exercises).
// Descanso = relógio real da sessão menos o tempo ativo, a REST_MET,
// clampado em 0 (sessão mais curta que o ativo estimado não gera kcal negativa).
// EPOC: taxa média ponderada pelo kcal ativo de cada item, aplicada ao total.
export function sessionKcal(
  items: SessionKcalItem[],
  durationSec: number,
  p: EnergyProfile,
): number {
  let activeMin = 0;
  let activeKcal = 0;
  let epocKcal = 0;
  for (const it of items) {
    const met = exerciseMet(it);
    const min =
      it.category === "Cardio"
        ? (it.actualDurationMin ?? 0)
        : ((it.actualReps ?? 0) * secondsPerRep(it)) / 60;
    const kcal =
      exerciseKcalPerMin(met * loadFactor(it, it.actualWeight, p.weightKg), p) *
      min;
    activeMin += min;
    activeKcal += kcal;
    epocKcal += kcal * epocRate(it, met);
  }
  const restMin = Math.max(0, durationSec / 60 - activeMin);
  const restKcal = exerciseKcalPerMin(REST_MET, p) * restMin;
  const epocShare = activeKcal > 0 ? epocKcal / activeKcal : 0;
  return (activeKcal + restKcal) * (1 + epocShare);
}
