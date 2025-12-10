import { CreateWeeklyPlanDto, UpdateWeeklyPlanDto } from '../../types/workout.types';
export declare class WorkoutPlanService {
    /**
     * Create a new weekly workout plan
     * Automatically sets it as active and deactivates other plans
     */
    static createWeeklyPlan(userId: string, data: CreateWeeklyPlanDto): Promise<{
        workoutDays: ({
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
        })[];
    } & {
        name: string;
        id: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        description: string | null;
        startDate: Date;
        endDate: Date | null;
    }>;
    /**
     * Get all workout plans for a user
     */
    static getUserPlans(userId: string): Promise<({
        _count: {
            workoutDays: number;
        };
        workoutDays: ({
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
        })[];
    } & {
        name: string;
        id: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        description: string | null;
        startDate: Date;
        endDate: Date | null;
    })[]>;
    /**
     * Get the active workout plan for a user
     */
    static getActivePlan(userId: string): Promise<{
        workoutDays: ({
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
        })[];
    } & {
        name: string;
        id: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        description: string | null;
        startDate: Date;
        endDate: Date | null;
    }>;
    /**
     * Get a specific plan by ID
     */
    static getPlanById(planId: string, userId: string): Promise<{
        workoutDays: ({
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
        })[];
    } & {
        name: string;
        id: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        description: string | null;
        startDate: Date;
        endDate: Date | null;
    }>;
    /**
     * Update a workout plan
     */
    static updatePlan(planId: string, userId: string, data: UpdateWeeklyPlanDto): Promise<{
        workoutDays: ({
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
        })[];
    } & {
        name: string;
        id: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        description: string | null;
        startDate: Date;
        endDate: Date | null;
    }>;
    /**
     * Activate a specific plan (deactivate others)
     */
    static activatePlan(planId: string, userId: string): Promise<{
        workoutDays: ({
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
        })[];
    } & {
        name: string;
        id: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        description: string | null;
        startDate: Date;
        endDate: Date | null;
    }>;
    /**
     * Delete a workout plan
     */
    static deletePlan(planId: string, userId: string): Promise<{
        message: string;
    }>;
}
//# sourceMappingURL=workout-plan.service.d.ts.map