import { CreateExerciseSetDto, UpdateExerciseSetDto, BulkCreateExerciseSetsDto } from '../../types/workout.types';
export declare class ExerciseSetService {
    /**
     * Add a single exercise set to a session
     */
    static addSet(sessionId: string, userId: string, data: CreateExerciseSetDto): Promise<{
        id: string;
        weight: number | null;
        createdAt: Date;
        exerciseName: string;
        notes: string | null;
        reps: number;
        formRating: number | null;
        muscleGroup: import("@prisma/client").$Enums.MuscleGroup;
        difficulty: number | null;
        restSeconds: number | null;
        setNumber: number;
        sessionId: string;
        isPersonalRecord: boolean;
        previousReps: number | null;
        previousWeight: number | null;
        improvement: number | null;
    }>;
    /**
     * Add multiple sets for an exercise (bulk)
     */
    static addBulkSets(sessionId: string, userId: string, data: BulkCreateExerciseSetsDto): Promise<{
        id: string;
        weight: number | null;
        createdAt: Date;
        exerciseName: string;
        notes: string | null;
        reps: number;
        formRating: number | null;
        muscleGroup: import("@prisma/client").$Enums.MuscleGroup;
        difficulty: number | null;
        restSeconds: number | null;
        setNumber: number;
        sessionId: string;
        isPersonalRecord: boolean;
        previousReps: number | null;
        previousWeight: number | null;
        improvement: number | null;
    }[]>;
    /**
     * Get all sets for a session
     */
    static getSessionSets(sessionId: string, userId: string): Promise<{
        id: string;
        weight: number | null;
        createdAt: Date;
        exerciseName: string;
        notes: string | null;
        reps: number;
        formRating: number | null;
        muscleGroup: import("@prisma/client").$Enums.MuscleGroup;
        difficulty: number | null;
        restSeconds: number | null;
        setNumber: number;
        sessionId: string;
        isPersonalRecord: boolean;
        previousReps: number | null;
        previousWeight: number | null;
        improvement: number | null;
    }[]>;
    /**
     * Get sets grouped by exercise for a session
     */
    static getSessionSetsGrouped(sessionId: string, userId: string): Promise<Record<string, {
        id: string;
        weight: number | null;
        createdAt: Date;
        exerciseName: string;
        notes: string | null;
        reps: number;
        formRating: number | null;
        muscleGroup: import("@prisma/client").$Enums.MuscleGroup;
        difficulty: number | null;
        restSeconds: number | null;
        setNumber: number;
        sessionId: string;
        isPersonalRecord: boolean;
        previousReps: number | null;
        previousWeight: number | null;
        improvement: number | null;
    }[]>>;
    /**
     * Get a specific set
     */
    static getSet(setId: string, userId: string): Promise<{
        id: string;
        weight: number | null;
        createdAt: Date;
        exerciseName: string;
        notes: string | null;
        reps: number;
        formRating: number | null;
        muscleGroup: import("@prisma/client").$Enums.MuscleGroup;
        difficulty: number | null;
        restSeconds: number | null;
        setNumber: number;
        sessionId: string;
        isPersonalRecord: boolean;
        previousReps: number | null;
        previousWeight: number | null;
        improvement: number | null;
    }>;
    /**
     * Update an exercise set
     */
    static updateSet(setId: string, userId: string, data: UpdateExerciseSetDto): Promise<{
        id: string;
        weight: number | null;
        createdAt: Date;
        exerciseName: string;
        notes: string | null;
        reps: number;
        formRating: number | null;
        muscleGroup: import("@prisma/client").$Enums.MuscleGroup;
        difficulty: number | null;
        restSeconds: number | null;
        setNumber: number;
        sessionId: string;
        isPersonalRecord: boolean;
        previousReps: number | null;
        previousWeight: number | null;
        improvement: number | null;
    }>;
    /**
     * Delete an exercise set
     */
    static deleteSet(setId: string, userId: string): Promise<{
        message: string;
    }>;
    /**
     * Get exercise history for a specific exercise
     */
    static getExerciseHistory(userId: string, exerciseName: string, limit?: number): Promise<({
        session: {
            id: string;
            dayName: string;
            sessionDate: Date;
        };
    } & {
        id: string;
        weight: number | null;
        createdAt: Date;
        exerciseName: string;
        notes: string | null;
        reps: number;
        formRating: number | null;
        muscleGroup: import("@prisma/client").$Enums.MuscleGroup;
        difficulty: number | null;
        restSeconds: number | null;
        setNumber: number;
        sessionId: string;
        isPersonalRecord: boolean;
        previousReps: number | null;
        previousWeight: number | null;
        improvement: number | null;
    })[]>;
    /**
     * Get personal records for user
     */
    static getPersonalRecords(userId: string): Promise<({
        session: {
            dayName: string;
            sessionDate: Date;
        };
    } & {
        id: string;
        weight: number | null;
        createdAt: Date;
        exerciseName: string;
        notes: string | null;
        reps: number;
        formRating: number | null;
        muscleGroup: import("@prisma/client").$Enums.MuscleGroup;
        difficulty: number | null;
        restSeconds: number | null;
        setNumber: number;
        sessionId: string;
        isPersonalRecord: boolean;
        previousReps: number | null;
        previousWeight: number | null;
        improvement: number | null;
    })[]>;
    /**
     * Update session totals after set changes
     */
    private static updateSessionTotals;
}
//# sourceMappingURL=exercise-set.service.d.ts.map