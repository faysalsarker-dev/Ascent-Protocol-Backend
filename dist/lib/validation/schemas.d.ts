import { z } from "zod";
/**
 * Zod Validation Schemas
 * All request validation schemas for API endpoints
 */
export declare const registerSchema: z.ZodObject<{
    body: z.ZodObject<{
        email: z.ZodString;
        name: z.ZodString;
        password: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const loginSchema: z.ZodObject<{
    body: z.ZodObject<{
        email: z.ZodString;
        password: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const changePasswordSchema: z.ZodObject<{
    body: z.ZodObject<{
        oldPassword: z.ZodString;
        newPassword: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const createWorkoutPlanSchema: z.ZodObject<{
    body: z.ZodObject<{
        name: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        totalDays: z.ZodDefault<z.ZodNumber>;
        restDays: z.ZodDefault<z.ZodArray<z.ZodNumber>>;
        startDate: z.ZodUnion<[z.ZodString, z.ZodDate]>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const updateWorkoutPlanSchema: z.ZodObject<{
    body: z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        totalDays: z.ZodOptional<z.ZodNumber>;
        restDays: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
        endDate: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodDate]>>;
    }, z.core.$strip>;
    params: z.ZodObject<{
        id: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const createWorkoutDaySchema: z.ZodObject<{
    body: z.ZodObject<{
        workoutPlanId: z.ZodString;
        dayNumber: z.ZodNumber;
        name: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        targetDuration: z.ZodOptional<z.ZodNumber>;
        order: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const updateWorkoutDaySchema: z.ZodObject<{
    body: z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        targetDuration: z.ZodOptional<z.ZodNumber>;
        order: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>;
    params: z.ZodObject<{
        id: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const createPlannedExerciseSchema: z.ZodObject<{
    body: z.ZodObject<{
        exerciseName: z.ZodString;
        targetSets: z.ZodNumber;
        targetReps: z.ZodString;
        targetWeight: z.ZodOptional<z.ZodNumber>;
        restTime: z.ZodOptional<z.ZodNumber>;
        notes: z.ZodOptional<z.ZodString>;
        order: z.ZodDefault<z.ZodNumber>;
        videoUrl: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    params: z.ZodObject<{
        id: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const updatePlannedExerciseSchema: z.ZodObject<{
    body: z.ZodObject<{
        exerciseName: z.ZodOptional<z.ZodString>;
        targetSets: z.ZodOptional<z.ZodNumber>;
        targetReps: z.ZodOptional<z.ZodString>;
        targetWeight: z.ZodOptional<z.ZodNumber>;
        restTime: z.ZodOptional<z.ZodNumber>;
        notes: z.ZodOptional<z.ZodString>;
        order: z.ZodOptional<z.ZodNumber>;
        videoUrl: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    params: z.ZodObject<{
        id: z.ZodString;
        exerciseId: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const startWorkoutSchema: z.ZodObject<{
    body: z.ZodObject<{
        workoutDayId: z.ZodOptional<z.ZodString>;
        workoutPlanId: z.ZodOptional<z.ZodString>;
        dayName: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const logExerciseSchema: z.ZodObject<{
    body: z.ZodObject<{
        exerciseName: z.ZodString;
        sets: z.ZodNumber;
        reps: z.ZodUnion<readonly [z.ZodNumber, z.ZodArray<z.ZodNumber>]>;
        weight: z.ZodOptional<z.ZodNumber>;
        restTime: z.ZodOptional<z.ZodNumber>;
        formRating: z.ZodOptional<z.ZodNumber>;
        difficultyRating: z.ZodOptional<z.ZodNumber>;
        notes: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    params: z.ZodObject<{
        id: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const updateExerciseLogSchema: z.ZodObject<{
    body: z.ZodObject<{
        sets: z.ZodOptional<z.ZodNumber>;
        reps: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodArray<z.ZodNumber>]>>;
        weight: z.ZodOptional<z.ZodNumber>;
        restTime: z.ZodOptional<z.ZodNumber>;
        formRating: z.ZodOptional<z.ZodNumber>;
        difficultyRating: z.ZodOptional<z.ZodNumber>;
        notes: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    params: z.ZodObject<{
        id: z.ZodString;
        exerciseId: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const completeWorkoutSchema: z.ZodObject<{
    body: z.ZodObject<{
        notes: z.ZodOptional<z.ZodString>;
        mood: z.ZodOptional<z.ZodEnum<{
            EXCELLENT: "EXCELLENT";
            GOOD: "GOOD";
            AVERAGE: "AVERAGE";
            TIRED: "TIRED";
            POOR: "POOR";
        }>>;
        energyLevel: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>;
    params: z.ZodObject<{
        id: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const updateProfileSchema: z.ZodObject<{
    body: z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        bio: z.ZodOptional<z.ZodString>;
        avatar: z.ZodOptional<z.ZodString>;
        dateOfBirth: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodDate]>>;
        gender: z.ZodOptional<z.ZodString>;
        weight: z.ZodOptional<z.ZodNumber>;
        height: z.ZodOptional<z.ZodNumber>;
        currentGoal: z.ZodOptional<z.ZodEnum<{
            BUILD_MUSCLE: "BUILD_MUSCLE";
            LOSE_WEIGHT: "LOSE_WEIGHT";
            GAIN_STRENGTH: "GAIN_STRENGTH";
            IMPROVE_ENDURANCE: "IMPROVE_ENDURANCE";
            GENERAL_FITNESS: "GENERAL_FITNESS";
        }>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const createClientPlanSchema: z.ZodObject<{
    body: z.ZodObject<{
        name: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        totalDays: z.ZodDefault<z.ZodNumber>;
        restDays: z.ZodDefault<z.ZodArray<z.ZodNumber>>;
        startDate: z.ZodUnion<[z.ZodString, z.ZodDate]>;
    }, z.core.$strip>;
    params: z.ZodObject<{
        clientId: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const addTrainerNoteSchema: z.ZodObject<{
    body: z.ZodObject<{
        note: z.ZodString;
    }, z.core.$strip>;
    params: z.ZodObject<{
        clientId: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const createExerciseSchema: z.ZodObject<{
    body: z.ZodObject<{
        name: z.ZodString;
        category: z.ZodEnum<{
            STRENGTH: "STRENGTH";
            CARDIO: "CARDIO";
            FLEXIBILITY: "FLEXIBILITY";
            BALANCE: "BALANCE";
            PLYOMETRIC: "PLYOMETRIC";
        }>;
        muscleGroup: z.ZodEnum<{
            CARDIO: "CARDIO";
            CHEST: "CHEST";
            BACK: "BACK";
            SHOULDERS: "SHOULDERS";
            BICEPS: "BICEPS";
            TRICEPS: "TRICEPS";
            LEGS: "LEGS";
            GLUTES: "GLUTES";
            CORE: "CORE";
            FULL_BODY: "FULL_BODY";
        }>;
        targetMuscles: z.ZodRecord<z.ZodString, z.ZodAny>;
        equipment: z.ZodEnum<{
            BARBELL: "BARBELL";
            DUMBBELL: "DUMBBELL";
            MACHINE: "MACHINE";
            CABLE: "CABLE";
            BODYWEIGHT: "BODYWEIGHT";
            RESISTANCE_BAND: "RESISTANCE_BAND";
            KETTLEBELL: "KETTLEBELL";
            NONE: "NONE";
        }>;
        difficulty: z.ZodEnum<{
            BEGINNER: "BEGINNER";
            INTERMEDIATE: "INTERMEDIATE";
            ADVANCED: "ADVANCED";
        }>;
        instructions: z.ZodArray<z.ZodString>;
        videoUrl: z.ZodOptional<z.ZodString>;
        imageUrl: z.ZodOptional<z.ZodString>;
        tips: z.ZodOptional<z.ZodArray<z.ZodString>>;
        commonMistakes: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const updateUserSchema: z.ZodObject<{
    body: z.ZodObject<{
        role: z.ZodOptional<z.ZodEnum<{
            USER: "USER";
            ADMIN: "ADMIN";
        }>>;
        isActive: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>;
    params: z.ZodObject<{
        id: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const paginationSchema: z.ZodObject<{
    query: z.ZodObject<{
        page: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
        limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const workoutLogsQuerySchema: z.ZodObject<{
    query: z.ZodObject<{
        page: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
        limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
        startDate: z.ZodOptional<z.ZodString>;
        endDate: z.ZodOptional<z.ZodString>;
        status: z.ZodOptional<z.ZodEnum<{
            COMPLETED: "COMPLETED";
            IN_PROGRESS: "IN_PROGRESS";
            SKIPPED: "SKIPPED";
        }>>;
        muscleGroup: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
//# sourceMappingURL=schemas.d.ts.map