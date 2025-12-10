import { MuscleGroup, WorkoutStatus, Mood } from '@prisma/client';
export interface CreateWeeklyPlanDto {
    name: string;
    description?: string;
    startDate?: Date;
}
export interface UpdateWeeklyPlanDto {
    name?: string;
    description?: string;
    endDate?: Date;
}
export interface CreateWorkoutDayDto {
    dayOfWeek: number;
    name: string;
    isRestDay?: boolean;
    notes?: string;
    order?: number;
}
export interface UpdateWorkoutDayDto {
    name?: string;
    isRestDay?: boolean;
    notes?: string;
    order?: number;
}
export interface CreatePlannedExerciseDto {
    exerciseName: string;
    muscleGroup: MuscleGroup;
    targetSets: number;
    targetReps: string;
    targetWeight?: number;
    restSeconds?: number;
    notes?: string;
    videoUrl?: string;
    order?: number;
}
export interface UpdatePlannedExerciseDto {
    exerciseName?: string;
    muscleGroup?: MuscleGroup;
    targetSets?: number;
    targetReps?: string;
    targetWeight?: number;
    restSeconds?: number;
    notes?: string;
    videoUrl?: string;
    order?: number;
}
export interface ReorderExerciseDto {
    exerciseId: string;
    newOrder: number;
}
export interface CreateWorkoutSessionDto {
    workoutDayId?: string;
    sessionDate?: Date;
    dayName: string;
    notes?: string;
}
export interface UpdateWorkoutSessionDto {
    status?: WorkoutStatus;
    completedAt?: Date;
    durationMin?: number;
    mood?: Mood;
    energyLevel?: number;
    notes?: string;
}
export interface CompleteWorkoutSessionDto {
    mood?: Mood;
    energyLevel?: number;
    notes?: string;
}
export interface CreateExerciseSetDto {
    exerciseName: string;
    muscleGroup: MuscleGroup;
    setNumber: number;
    reps: number;
    weight?: number;
    restSeconds?: number;
    formRating?: number;
    difficulty?: number;
    notes?: string;
}
export interface UpdateExerciseSetDto {
    reps?: number;
    weight?: number;
    restSeconds?: number;
    formRating?: number;
    difficulty?: number;
    isPersonalRecord?: boolean;
    notes?: string;
}
export interface BulkCreateExerciseSetsDto {
    exerciseName: string;
    muscleGroup: MuscleGroup;
    sets: {
        setNumber: number;
        reps: number;
        weight?: number;
        restSeconds?: number;
        formRating?: number;
        difficulty?: number;
        notes?: string;
    }[];
}
//# sourceMappingURL=workout.types.d.ts.map