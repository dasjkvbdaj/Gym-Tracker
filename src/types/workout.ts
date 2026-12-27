export type MuscleGroup =
  | 'Back'
  | 'Chest'
  | 'Biceps'
  | 'Triceps'
  | 'Shoulders'
  | 'Traps'
  | 'Forearms'
  | 'Abs'
  | 'Obliques'
  | 'Neck'
  | 'Legs'
  | 'Cardio';

export type WeightUnit = 'kg' | 'lbs' | 'none' | 'time';

export type PreferredWeightUnit = 'kg' | 'lbs';

export type DayName =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'
  | 'Sunday';

export type AppSection =
  | 'dashboard'
  | 'schedule'
  | 'exercises'
  | 'start-workout'
  | 'calendar'
  | 'progress'
  | 'settings';

export interface SetEntry {
  id: string;
  setNumber: number;
  weight: number | null; // null when weightType === 'none' or 'time'
  reps: number; // stores time duration when weightType === 'time'
  timeUnit?: 'min' | 'sec';
  completed?: boolean;
  caloriesBurned?: number;
  restDurationSeconds?: number; // وقت الراحة المستغرق بعد هذه المجموعة (اختياري)
  startedAt?: number;
  completedAt?: number;
  restSecondsBefore?: number;
}

export interface ExerciseEntry {
  id: string;
  exerciseId: string;
  exerciseNameSnapshot: string;
  muscleGroup: MuscleGroup;
  targetMuscle?: string; // Specific Target Muscle
  weightType: WeightUnit;
  sets: SetEntry[];
  caloriesBurned?: number;
  notes: string;
}

export interface CardioDetails {
  activityType: string;
  durationMinutes: number;
  distance: number | null;
  distanceUnit: 'km' | 'mi';
  notes: string;
}

export interface WorkoutSession {
  id: string;
  workoutType: 'strength' | 'cardio';
  title: string;
  muscleGroups: MuscleGroup[];
  actualDate: string; // YYYY-MM-DD in local timezone
  year: number;
  month: number; // 1 - 12
  dayOfMonth: number; // 1 - 31
  dayOfWeek: DayName;
  startTimestamp: number;
  finishTimestamp: number | null;
  durationMinutes: number | null;
  timezone: string;
  status: 'in_progress' | 'completed' | 'planned';
  notes: string;
  exercises: ExerciseEntry[];
  cardioDetails?: CardioDetails;
  userWeightAtWorkout?: number;
  activeLiftingSeconds?: number;
  totalRestSeconds?: number;
  caloriesBurned?: number;
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  targetMuscle?: string; // Specific Target Muscle
  defaultWeightUnit: WeightUnit;
  isBodyweight: boolean;
  notes: string;
  isCustom?: boolean;
  createdAt: number;
}

export interface WeeklyScheduleDay {
  day: DayName;
  title: string;
  workoutType: 'strength' | 'cardio' | 'rest';
  muscleGroups: MuscleGroup[];
  assignedExerciseIds: string[];
  notes?: string;
}

export interface UserSettings {
  id: string; // 'user_settings'
  theme: 'dark' | 'light';
  language: 'en' | 'ar';
  preferredWeightUnit: PreferredWeightUnit;
  updatedAt: number;
}

export interface BackupData {
  appIdentifier: 'IRONPULSE_GYM_TRACKER';
  backupVersion: number;
  exportedAt: string;
  exportTimestamp: number;
  settings: UserSettings;
  weeklySchedule: WeeklyScheduleDay[];
  exercises: Exercise[];
  workouts: WorkoutSession[];
}
