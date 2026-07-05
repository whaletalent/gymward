// app/src/utils/metrics.ts
// Funções puras de avaliação física. Tudo aqui é ESTIMATIVA (rotular na UI).
import { ActivityLevel, BiologicalSex } from "../types";

const ACTIVITY_FACTOR: Record<ActivityLevel, number> = {
  sedentario: 1.2,
  leve: 1.375,
  moderado: 1.55,
  ativo: 1.725,
  muito_ativo: 1.9,
};

// Idade em anos completos a partir de uma data ISO (YYYY-MM-DD).
export function age(birthDateIso: string, now: Date = new Date()): number {
  const b = new Date(birthDateIso);
  let years = now.getFullYear() - b.getFullYear();
  const m = now.getMonth() - b.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < b.getDate())) years--;
  return years;
}

// IMC = peso / altura² (altura em metros).
export function bmi(weightKg: number, heightCm: number): number {
  const h = heightCm / 100;
  return weightKg / (h * h);
}

export function bmiClass(bmiValue: number): string {
  if (bmiValue < 18.5) return "Abaixo do peso";
  if (bmiValue < 25) return "Normal";
  if (bmiValue < 30) return "Sobrepeso";
  return "Obesidade";
}

// Taxa metabólica basal — Mifflin-St Jeor.
export function bmr(weightKg: number, heightCm: number, ageYears: number, sex: BiologicalSex): number {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * ageYears;
  return sex === "masculino" ? base + 5 : base - 161;
}

// Gasto calórico diário estimado.
export function tdee(bmrValue: number, activity: ActivityLevel): number {
  return bmrValue * ACTIVITY_FACTOR[activity];
}

// MET por bucket de exercício (estimativa). category/equipment são valores PT do banco.
const HEAVY_EQUIPMENT = new Set(["Barra", "Haltere", "Kettlebell", "Máquina"]);
export function exerciseMet(category: string, equipment: string): number {
  if (category === "Cardio") return 7;
  if (category === "Alongamento") return 2.3;
  // Força e demais categorias:
  if (HEAVY_EQUIPMENT.has(equipment)) return 6;
  if (equipment === "Corpo") return 4;
  return 3.5;
}

const SECONDS_PER_REP = 3;
// MET de recuperação em pé entre séries (descanso conta, mas pouco).
export const REST_MET = 1.5;
// Cardio sem duração definida no plano assume 10 min (mesmo default da sessão).
const DEFAULT_CARDIO_MINUTES = 10;
// kcal por minuto de atividade (base do cálculo). Usado direto p/ Cardio (baseado em tempo).
export function exerciseKcalPerMin(met: number, weightKg: number): number {
  return (met * 3.5 * weightKg) / 200;
}
// kcal/rep = kcal/min convertido p/ a duração de 1 rep (~3s). Usado p/ exercícios de força.
export function exerciseKcalPerRep(met: number, weightKg: number): number {
  return exerciseKcalPerMin(met, weightKg) * (SECONDS_PER_REP / 60);
}

export function exerciseKcalPerSet(kcalPerRep: number, reps: number = 12): number {
  return kcalPerRep * reps;
}

// Total estimado de um treino planejado:
// - Cardio: kcal/min × minutos do plano (durationMinutes ?? 10).
// - Força e demais: tempo ativo (sets × reps × 3s) no MET do exercício
//   + descanso planejado ((sets − 1) × restSeconds) a REST_MET — o último
//   set não tem descanso depois.
// Param estrutural p/ não acoplar ao tipo de domínio (WorkoutExercise satisfaz).
export function workoutKcal(
  exercises: {
    exercise: { category: string; equipment: string };
    targetSets: number;
    targetReps: number;
    restSeconds: number;
    durationMinutes: number | null;
  }[],
  weightKg: number,
): number {
  return exercises.reduce((sum, we) => {
    const met = exerciseMet(we.exercise.category, we.exercise.equipment);
    if (we.exercise.category === "Cardio") {
      return sum + exerciseKcalPerMin(met, weightKg) * (we.durationMinutes ?? DEFAULT_CARDIO_MINUTES);
    }
    const activeMin = we.targetSets * we.targetReps * (SECONDS_PER_REP / 60);
    const restMin = (Math.max(0, we.targetSets - 1) * we.restSeconds) / 60;
    return (
      sum +
      exerciseKcalPerMin(met, weightKg) * activeMin +
      exerciseKcalPerMin(REST_MET, weightKg) * restMin
    );
  }, 0);
}

export interface SessionKcalItem {
  category: string;
  equipment: string;
  actualReps: number | null; // força
  actualDurationMin: number | null; // cardio
}

// Kcal da sessão CONCLUÍDA, reconstruída dos dados reais. `items` = apenas os
// sets concluídos, já achatados pelo caller (join sets × exercises).
// Descanso = relógio real da sessão menos o tempo ativo, a REST_MET,
// clampado em 0 (sessão mais curta que o ativo estimado não gera kcal negativa).
export function sessionKcal(items: SessionKcalItem[], durationSec: number, weightKg: number): number {
  let activeMin = 0;
  let kcal = 0;
  for (const it of items) {
    const met = exerciseMet(it.category, it.equipment);
    const min =
      it.category === "Cardio"
        ? it.actualDurationMin ?? 0
        : (it.actualReps ?? 0) * (SECONDS_PER_REP / 60);
    activeMin += min;
    kcal += exerciseKcalPerMin(met, weightKg) * min;
  }
  const restMin = Math.max(0, durationSec / 60 - activeMin);
  return kcal + exerciseKcalPerMin(REST_MET, weightKg) * restMin;
}
