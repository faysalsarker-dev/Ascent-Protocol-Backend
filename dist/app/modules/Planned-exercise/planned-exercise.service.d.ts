import { CreatePlannedExerciseDto, UpdatePlannedExerciseDto, ReorderExerciseDto } from '../../types/workout.types';
export declare class PlannedExerciseService {
    /**
     * Add exercise to a workout day
     */
    static addExercise(dayId: string, userId: string, data: CreatePlannedExerciseDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        order: number;
        exerciseName: string;
        targetSets: number;
        targetReps: string;
        targetWeight: number | null;
        notes: string | null;
        videoUrl: string | null;
        workoutDayId: string;
        muscleGroup: import("@prisma/client").$Enums.MuscleGroup;
        restSeconds: number | null;
    }>;
    /**
     * Get all exercises for a workout day
     */
    static getDayExercises(dayId: string, userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        order: number;
        exerciseName: string;
        targetSets: number;
        targetReps: string;
        targetWeight: number | null;
        notes: string | null;
        videoUrl: string | null;
        workoutDayId: string;
        muscleGroup: import("@prisma/client").$Enums.MuscleGroup;
        restSeconds: number | null;
    }[]>;
    /**
     * Update an exercise
     */
    static updateExercise(exerciseId: string, userId: string, data: UpdatePlannedExerciseDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        order: number;
        exerciseName: string;
        targetSets: number;
        targetReps: string;
        targetWeight: number | null;
        notes: string | null;
        videoUrl: string | null;
        workoutDayId: string;
        muscleGroup: import("@prisma/client").$Enums.MuscleGroup;
        restSeconds: number | null;
    }>;
    /**
     * Delete an exercise
     */
    static deleteExercise(exerciseId: string, userId: string): Promise<{
        message: string;
    }>;
    /**
     * Reorder exercises within a day
     */
    static reorderExercises(dayId: string, userId: string, reorderData: ReorderExerciseDto[]): Promise<{
        message: string;
    }>;
    /**
     * Duplicate an exercise
     */
    static duplicateExercise(exerciseId: string, userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        order: number;
        exerciseName: string;
        targetSets: number;
        targetReps: string;
        targetWeight: number | null;
        notes: string | null;
        videoUrl: string | null;
        workoutDayId: string;
        muscleGroup: import("@prisma/client").$Enums.MuscleGroup;
        restSeconds: number | null;
    }>;
}
//# sourceMappingURL=planned-exercise.service.d.ts.map