export interface Profile {
  id: string;
  name: string;
  avatarUrl: string | null;
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: string;
  secondaryMuscles: string[];
  equipment: string;
  category: string;
  difficulty: string;
  instructions: string;
  tips: string[];
  imageUrl: string | null;
  isCustom: boolean;
  /** MET do banco (Compendium 2024); null = o app estima pelo nome. */
  met?: number | null;
  /** Cadência em s/rep do banco; null = o app estima. */
  secondsPerRep?: number | null;
}

export interface WorkoutExercise {
  id: string;
  exerciseId: string;
  exercise: Exercise;
  order: number;
  targetSets: number;
  targetReps: number;
  restSeconds: number;
  targetWeight: number | null;
  durationMinutes: number | null;
  notes: string;
  supersetGroup: number | null;
}

export interface Workout {
  id: string;
  name: string;
  dayOfWeek: number[];
  exercises: WorkoutExercise[];
  createdAt: string;
  position: number;
}

export interface SessionSet {
  id: string;
  exerciseId: string;
  setNumber: number;
  type: "Normal" | "Aquecimento" | "Drop" | "Falha";
  targetReps: number | null;
  targetWeight: number | null;
  actualReps: number | null;
  actualWeight: number | null;
  actualDurationMin: number | null;
  completed: boolean;
  rpe: number | null;
}

export interface WorkoutSession {
  id: string;
  workoutId: string;
  startedAt: string;
  finishedAt: string | null;
  durationSec: number | null;
  sets: SessionSet[];
}

export type MuscleGroup =
  | "Peito"
  | "Costas"
  | "Ombros"
  | "Bíceps"
  | "Tríceps"
  | "Antebraço"
  | "Abdômen"
  | "Quadríceps"
  | "Posterior"
  | "Glúteos"
  | "Panturrilha";

// Calculado no servidor (fonte única da fórmula de level no Postgres).
export interface LevelInfo {
  level: number;
  levelXpStart: number; // XP total em que o level atual começa
  levelXpNext: number; // XP total em que o próximo level começa
}

export interface UserStats {
  userId: string;
  totalXp: number;
  levelInfo: LevelInfo;
  currentStreakWeeks: number;
  longestStreakWeeks: number;
  totalWorkouts: number;
  totalVolumeKg: number;
  uniqueExercises: number;
  muscleGroups: string[];
  totalPrEvents: number;
  lastWorkoutAt: string | null;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  category:
    | "volume"
    | "frequency"
    | "streak"
    | "variety"
    | "coverage"
    | "pr"
    | "custom";
  tier: "bronze" | "silver" | "gold" | "platinum";
  threshold: number;
  xpReward: number;
  icon: string;
  sortOrder: number;
}

export interface UnlockedAchievement {
  id: string;
  name: string;
  icon: string;
  tier: Achievement["tier"];
  xpReward: number;
}

export interface FinishSessionResult {
  xpBreakdown: {
    sets: number;
    workout: number;
    streak: number;
    achievements: number;
  };
  xpTotalGained: number;
  achievementsUnlocked: UnlockedAchievement[];
  levelBefore: number;
  levelAfter: number;
  levelUp: boolean;
  currentStreakWeeks: number;
  sessionVolumeKg: number;
  durationSec: number;
}

export interface PublicProfile {
  id: string;
  username: string | null;
  name: string;
  totalXp: number;
  levelInfo: LevelInfo;
  currentStreakWeeks: number;
  longestStreakWeeks: number;
  totalWorkouts: number;
  totalVolumeKg: number;
  uniqueExercises: number;
  totalPrEvents: number;
  lastWorkoutAt: string | null;
  avatarUrl: string | null;
}

export type FriendshipStatus = "none" | "outgoing" | "incoming" | "friends";

export interface Friendship {
  id: string;
  requesterId: string;
  addresseeId: string;
  status: "pending" | "accepted";
  createdAt: string;
}

export interface FriendRequests {
  incoming: Array<{ friendshipId: string; user: PublicProfile }>;
  outgoing: Array<{ friendshipId: string; user: PublicProfile }>;
}

export interface SearchResult {
  id: string;
  username: string | null;
  name: string;
  totalXp: number;
  level: number;
  status: FriendshipStatus;
  avatarUrl: string | null;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  username: string | null;
  name: string;
  level: number;
  totalXp: number;
  isMe: boolean;
  avatarUrl: string | null;
}

export interface LeaderboardResult {
  entries: LeaderboardEntry[];
  me: { rank: number; totalXp: number; level: number } | null;
  totalCount: number;
}

export type BiologicalSex = "masculino" | "feminino";
export type ActivityLevel =
  "sedentario" | "leve" | "moderado" | "ativo" | "muito_ativo";
export type Goal = "perder" | "manter" | "ganhar";
export type TrainingExperience =
  "nao_treino" | "ate_6m" | "6_12m" | "1_2a" | "2a_mais";

export interface Assessment {
  weightKg: number | null;
  heightCm: number | null;
  birthDate: string | null; // ISO YYYY-MM-DD
  biologicalSex: BiologicalSex | null;
  activityLevel: ActivityLevel | null;
  goal: Goal | null;
  trainingExperience: TrainingExperience | null;
  posturalConditions: string[];
  completedAt: string | null;
}

export type SaveAssessmentInput = Omit<Assessment, "completedAt">;
