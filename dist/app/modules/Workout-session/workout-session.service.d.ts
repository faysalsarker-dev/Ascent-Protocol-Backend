import { CreateWorkoutSessionDto, UpdateWorkoutSessionDto, CompleteWorkoutSessionDto } from '../../types/workout.types';
import { WorkoutStatus } from '@prisma/client';
export declare class WorkoutSessionService {
    /**
     * Start a new workout session
     */
    static startSession(userId: string, data: CreateWorkoutSessionDto): Promise<{
        workoutDay: ({
            exercises: {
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
            }[];
        } & {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            order: number;
            notes: string | null;
            weeklyPlanId: string;
            dayOfWeek: number;
            isRestDay: boolean;
        }) | null;
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        notes: string | null;
        workoutDayId: string | null;
        dayName: string;
        mood: import("@prisma/client").$Enums.Mood | null;
        energyLevel: number | null;
        status: import("@prisma/client").$Enums.WorkoutStatus;
        sessionDate: Date;
        startedAt: Date;
        completedAt: Date | null;
        durationMin: number | null;
        totalSets: number;
        totalVolume: number | null;
        xpEarned: number;
    }>;
    /**
     * Get a specific workout session
     */
    static getSession(sessionId: string, userId: string): Promise<{
        workoutDay: ({
            exercises: {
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
            }[];
        } & {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            order: number;
            notes: string | null;
            weeklyPlanId: string;
            dayOfWeek: number;
            isRestDay: boolean;
        }) | null;
        exerciseSets: {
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
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        notes: string | null;
        workoutDayId: string | null;
        dayName: string;
        mood: import("@prisma/client").$Enums.Mood | null;
        energyLevel: number | null;
        status: import("@prisma/client").$Enums.WorkoutStatus;
        sessionDate: Date;
        startedAt: Date;
        completedAt: Date | null;
        durationMin: number | null;
        totalSets: number;
        totalVolume: number | null;
        xpEarned: number;
    }>;
    /**
     * Get all workout sessions for a user
     */
    static getUserSessions(userId: string, options?: {
        status?: WorkoutStatus;
        limit?: number;
        offset?: number;
        startDate?: Date;
        endDate?: Date;
    }): Promise<{
        sessions: ({
            _count: {
                exerciseSets: number;
            };
            workoutDay: {
                name: string;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                order: number;
                notes: string | null;
                weeklyPlanId: string;
                dayOfWeek: number;
                isRestDay: boolean;
            } | null;
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            notes: string | null;
            workoutDayId: string | null;
            dayName: string;
            mood: import("@prisma/client").$Enums.Mood | null;
            energyLevel: number | null;
            status: import("@prisma/client").$Enums.WorkoutStatus;
            sessionDate: Date;
            startedAt: Date;
            completedAt: Date | null;
            durationMin: number | null;
            totalSets: number;
            totalVolume: number | null;
            xpEarned: number;
        })[];
        total: number;
        limit: number;
        offset: number;
    }>;
    /**
     * Update a workout session
     */
    static updateSession(sessionId: string, userId: string, data: UpdateWorkoutSessionDto): Promise<{
        exerciseSets: {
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
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        notes: string | null;
        workoutDayId: string | null;
        dayName: string;
        mood: import("@prisma/client").$Enums.Mood | null;
        energyLevel: number | null;
        status: import("@prisma/client").$Enums.WorkoutStatus;
        sessionDate: Date;
        startedAt: Date;
        completedAt: Date | null;
        durationMin: number | null;
        totalSets: number;
        totalVolume: number | null;
        xpEarned: number;
    }>;
    /**
     * Complete a workout session
     */
    static completeSession(sessionId: string, userId: string, data: CompleteWorkoutSessionDto): Promise<{
        exerciseSets: {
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
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        notes: string | null;
        workoutDayId: string | null;
        dayName: string;
        mood: import("@prisma/client").$Enums.Mood | null;
        energyLevel: number | null;
        status: import("@prisma/client").$Enums.WorkoutStatus;
        sessionDate: Date;
        startedAt: Date;
        completedAt: Date | null;
        durationMin: number | null;
        totalSets: number;
        totalVolume: number | null;
        xpEarned: number;
    }>;
    /**
     * Skip a workout session
     */
    static skipSession(sessionId: string, userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        notes: string | null;
        workoutDayId: string | null;
        dayName: string;
        mood: import("@prisma/client").$Enums.Mood | null;
        energyLevel: number | null;
        status: import("@prisma/client").$Enums.WorkoutStatus;
        sessionDate: Date;
        startedAt: Date;
        completedAt: Date | null;
        durationMin: number | null;
        totalSets: number;
        totalVolume: number | null;
        xpEarned: number;
    }>;
    /**
     * Delete a workout session
     */
    static deleteSession(sessionId: string, userId: string): Promise<{
        message: string;
    }>;
    /**
     * Get current in-progress session for user
     */
    static getCurrentSession(userId: string): Promise<({
        workoutDay: ({
            exercises: {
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
            }[];
        } & {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            order: number;
            notes: string | null;
            weeklyPlanId: string;
            dayOfWeek: number;
            isRestDay: boolean;
        }) | null;
        exerciseSets: {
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
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        notes: string | null;
        workoutDayId: string | null;
        dayName: string;
        mood: import("@prisma/client").$Enums.Mood | null;
        energyLevel: number | null;
        status: import("@prisma/client").$Enums.WorkoutStatus;
        sessionDate: Date;
        startedAt: Date;
        completedAt: Date | null;
        durationMin: number | null;
        totalSets: number;
        totalVolume: number | null;
        xpEarned: number;
    }) | "NOT START">;
    static getLastSession(userId: string, dayOfWeek: number): Promise<({
        workoutDay: {
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            order: number;
            notes: string | null;
            weeklyPlanId: string;
            dayOfWeek: number;
            isRestDay: boolean;
        } | null;
        exerciseSets: {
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
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        notes: string | null;
        workoutDayId: string | null;
        dayName: string;
        mood: import("@prisma/client").$Enums.Mood | null;
        energyLevel: number | null;
        status: import("@prisma/client").$Enums.WorkoutStatus;
        sessionDate: Date;
        startedAt: Date;
        completedAt: Date | null;
        durationMin: number | null;
        totalSets: number;
        totalVolume: number | null;
        xpEarned: number;
    }) | null>;
    /**
     * Update user stats after workout completion
     */
    private static updateUserStats;
}
//# sourceMappingURL=workout-session.service.d.ts.map