import { CreateWorkoutDayDto, UpdateWorkoutDayDto } from '../../types/workout.types';
export declare class WorkoutDayService {
    /**
     * Add a new day to a workout plan
     */
    static addWorkoutDay(planId: string, userId: string, data: CreateWorkoutDayDto): Promise<{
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
    }>;
    /**
     * Get all days for a plan
     */
    static getPlanDays(planId: string, userId: string): Promise<({
        _count: {
            exercises: number;
            sessions: number;
        };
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
    })[]>;
    /**
     * Get a specific workout day
     */
    static getWorkoutDay(dayId: string, userId: string): Promise<{
        weeklyPlan: {
            name: string;
            id: string;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            description: string | null;
            startDate: Date;
            endDate: Date | null;
        };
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
    }>;
    /**
     * Update a workout day
     */
    static updateWorkoutDay(dayId: string, userId: string, data: UpdateWorkoutDayDto): Promise<{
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
    }>;
    /**
     * Delete a workout day
     */
    static deleteWorkoutDay(dayId: string, userId: string): Promise<{
        message: string;
    }>;
    /**
     * Get today's workout for user
     */
    static getTodayWorkout(userId: string): Promise<{
        weeklyPlan: {
            name: string;
            id: string;
            isActive: boolean;
        };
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
    }>;
}
//# sourceMappingURL=workout-day.service.d.ts.map