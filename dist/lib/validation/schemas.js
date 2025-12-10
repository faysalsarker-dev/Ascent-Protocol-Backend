"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.workoutLogsQuerySchema = exports.paginationSchema = exports.updateUserSchema = exports.createExerciseSchema = exports.addTrainerNoteSchema = exports.createClientPlanSchema = exports.updateProfileSchema = exports.completeWorkoutSchema = exports.updateExerciseLogSchema = exports.logExerciseSchema = exports.startWorkoutSchema = exports.updatePlannedExerciseSchema = exports.createPlannedExerciseSchema = exports.updateWorkoutDaySchema = exports.createWorkoutDaySchema = exports.updateWorkoutPlanSchema = exports.createWorkoutPlanSchema = exports.changePasswordSchema = exports.loginSchema = exports.registerSchema = void 0;
const zod_1 = require("zod");
/**
 * Zod Validation Schemas
 * All request validation schemas for API endpoints
 */
// ============================================
// AUTH SCHEMAS
// ============================================
exports.registerSchema = zod_1.z.object({
    body: zod_1.z.object({
        email: zod_1.z.string().email("Invalid email format"),
        name: zod_1.z.string().min(2, "Name must be at least 2 characters"),
        password: zod_1.z
            .string()
            .min(8, "Password must be at least 8 characters")
            .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
            .regex(/[a-z]/, "Password must contain at least one lowercase letter")
            .regex(/[0-9]/, "Password must contain at least one number")
            .regex(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/, "Password must contain at least one special character"),
    }),
});
exports.loginSchema = zod_1.z.object({
    body: zod_1.z.object({
        email: zod_1.z.string().email("Invalid email format"),
        password: zod_1.z.string().min(1, "Password is required"),
    }),
});
exports.changePasswordSchema = zod_1.z.object({
    body: zod_1.z.object({
        oldPassword: zod_1.z.string().min(1, "Old password is required"),
        newPassword: zod_1.z
            .string()
            .min(8, "Password must be at least 8 characters")
            .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
            .regex(/[a-z]/, "Password must contain at least one lowercase letter")
            .regex(/[0-9]/, "Password must contain at least one number")
            .regex(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/, "Password must contain at least one special character"),
    }),
});
// ============================================
// WORKOUT PLAN SCHEMAS
// ============================================
exports.createWorkoutPlanSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(1, "Plan name is required"),
        description: zod_1.z.string().optional(),
        totalDays: zod_1.z.number().int().min(1).max(14).default(7),
        restDays: zod_1.z.array(zod_1.z.number().int().min(0).max(6)).default([]),
        startDate: zod_1.z.string().datetime().or(zod_1.z.date()),
    }),
});
exports.updateWorkoutPlanSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(1).optional(),
        description: zod_1.z.string().optional(),
        totalDays: zod_1.z.number().int().min(1).max(14).optional(),
        restDays: zod_1.z.array(zod_1.z.number().int().min(0).max(6)).optional(),
        endDate: zod_1.z.string().datetime().or(zod_1.z.date()).optional(),
    }),
    params: zod_1.z.object({
        id: zod_1.z.string().uuid("Invalid plan ID"),
    }),
});
// ============================================
// WORKOUT DAY SCHEMAS
// ============================================
exports.createWorkoutDaySchema = zod_1.z.object({
    body: zod_1.z.object({
        workoutPlanId: zod_1.z.string().uuid("Invalid plan ID"),
        dayNumber: zod_1.z.number().int().min(1).max(7),
        name: zod_1.z.string().min(1, "Day name is required"),
        description: zod_1.z.string().optional(),
        targetDuration: zod_1.z.number().int().min(1).optional(),
        order: zod_1.z.number().int().default(0),
    }),
});
exports.updateWorkoutDaySchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(1).optional(),
        description: zod_1.z.string().optional(),
        targetDuration: zod_1.z.number().int().min(1).optional(),
        order: zod_1.z.number().int().optional(),
    }),
    params: zod_1.z.object({
        id: zod_1.z.string().uuid("Invalid day ID"),
    }),
});
// ============================================
// PLANNED EXERCISE SCHEMAS
// ============================================
exports.createPlannedExerciseSchema = zod_1.z.object({
    body: zod_1.z.object({
        exerciseName: zod_1.z.string().min(1, "Exercise name is required"),
        targetSets: zod_1.z.number().int().min(1),
        targetReps: zod_1.z.string().min(1), // Can be "8-12" or "10"
        targetWeight: zod_1.z.number().min(0).optional(),
        restTime: zod_1.z.number().int().min(0).optional(),
        notes: zod_1.z.string().optional(),
        order: zod_1.z.number().int().default(0),
        videoUrl: zod_1.z.string().url().optional(),
    }),
    params: zod_1.z.object({
        id: zod_1.z.string().uuid("Invalid day ID"),
    }),
});
exports.updatePlannedExerciseSchema = zod_1.z.object({
    body: zod_1.z.object({
        exerciseName: zod_1.z.string().min(1).optional(),
        targetSets: zod_1.z.number().int().min(1).optional(),
        targetReps: zod_1.z.string().min(1).optional(),
        targetWeight: zod_1.z.number().min(0).optional(),
        restTime: zod_1.z.number().int().min(0).optional(),
        notes: zod_1.z.string().optional(),
        order: zod_1.z.number().int().optional(),
        videoUrl: zod_1.z.string().url().optional(),
    }),
    params: zod_1.z.object({
        id: zod_1.z.string().uuid("Invalid day ID"),
        exerciseId: zod_1.z.string().uuid("Invalid exercise ID"),
    }),
});
// ============================================
// WORKOUT LOG SCHEMAS
// ============================================
exports.startWorkoutSchema = zod_1.z.object({
    body: zod_1.z.object({
        workoutDayId: zod_1.z.string().uuid().optional(),
        workoutPlanId: zod_1.z.string().uuid().optional(),
        dayName: zod_1.z.string().min(1, "Day name is required"),
    }),
});
exports.logExerciseSchema = zod_1.z.object({
    body: zod_1.z.object({
        exerciseName: zod_1.z.string().min(1, "Exercise name is required"),
        sets: zod_1.z.number().int().min(1),
        reps: zod_1.z.union([
            zod_1.z.number().int().min(1),
            zod_1.z.array(zod_1.z.number().int().min(1)),
        ]), // Can be number or array
        weight: zod_1.z.number().min(0).optional(),
        restTime: zod_1.z.number().int().min(0).optional(),
        formRating: zod_1.z.number().int().min(1).max(5).optional(),
        difficultyRating: zod_1.z.number().int().min(1).max(5).optional(),
        notes: zod_1.z.string().optional(),
    }),
    params: zod_1.z.object({
        id: zod_1.z.string().uuid("Invalid workout log ID"),
    }),
});
exports.updateExerciseLogSchema = zod_1.z.object({
    body: zod_1.z.object({
        sets: zod_1.z.number().int().min(1).optional(),
        reps: zod_1.z.union([
            zod_1.z.number().int().min(1),
            zod_1.z.array(zod_1.z.number().int().min(1)),
        ]).optional(),
        weight: zod_1.z.number().min(0).optional(),
        restTime: zod_1.z.number().int().min(0).optional(),
        formRating: zod_1.z.number().int().min(1).max(5).optional(),
        difficultyRating: zod_1.z.number().int().min(1).max(5).optional(),
        notes: zod_1.z.string().optional(),
    }),
    params: zod_1.z.object({
        id: zod_1.z.string().uuid("Invalid workout log ID"),
        exerciseId: zod_1.z.string().uuid("Invalid exercise log ID"),
    }),
});
exports.completeWorkoutSchema = zod_1.z.object({
    body: zod_1.z.object({
        notes: zod_1.z.string().optional(),
        mood: zod_1.z.enum(["EXCELLENT", "GOOD", "AVERAGE", "TIRED", "POOR"]).optional(),
        energyLevel: zod_1.z.number().int().min(1).max(10).optional(),
    }),
    params: zod_1.z.object({
        id: zod_1.z.string().uuid("Invalid workout log ID"),
    }),
});
// ============================================
// USER PROFILE SCHEMAS
// ============================================
exports.updateProfileSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(2).optional(),
        bio: zod_1.z.string().optional(),
        avatar: zod_1.z.string().url().optional(),
        dateOfBirth: zod_1.z.string().datetime().or(zod_1.z.date()).optional(),
        gender: zod_1.z.string().optional(),
        weight: zod_1.z.number().min(0).optional(),
        height: zod_1.z.number().min(0).optional(),
        currentGoal: zod_1.z
            .enum([
            "BUILD_MUSCLE",
            "LOSE_WEIGHT",
            "GAIN_STRENGTH",
            "IMPROVE_ENDURANCE",
            "GENERAL_FITNESS",
        ])
            .optional(),
    }),
});
// ============================================
// TRAINER SCHEMAS
// ============================================
exports.createClientPlanSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(1, "Plan name is required"),
        description: zod_1.z.string().optional(),
        totalDays: zod_1.z.number().int().min(1).max(14).default(7),
        restDays: zod_1.z.array(zod_1.z.number().int().min(0).max(6)).default([]),
        startDate: zod_1.z.string().datetime().or(zod_1.z.date()),
    }),
    params: zod_1.z.object({
        clientId: zod_1.z.string().uuid("Invalid client ID"),
    }),
});
exports.addTrainerNoteSchema = zod_1.z.object({
    body: zod_1.z.object({
        note: zod_1.z.string().min(1, "Note is required"),
    }),
    params: zod_1.z.object({
        clientId: zod_1.z.string().uuid("Invalid client ID"),
    }),
});
// ============================================
// ADMIN SCHEMAS
// ============================================
exports.createExerciseSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(1, "Exercise name is required"),
        category: zod_1.z.enum([
            "STRENGTH",
            "CARDIO",
            "FLEXIBILITY",
            "BALANCE",
            "PLYOMETRIC",
        ]),
        muscleGroup: zod_1.z.enum([
            "CHEST",
            "BACK",
            "SHOULDERS",
            "BICEPS",
            "TRICEPS",
            "LEGS",
            "GLUTES",
            "CORE",
            "CARDIO",
            "FULL_BODY",
        ]),
        targetMuscles: zod_1.z.record(zod_1.z.string(), zod_1.z.any()),
        equipment: zod_1.z.enum([
            "BARBELL",
            "DUMBBELL",
            "MACHINE",
            "CABLE",
            "BODYWEIGHT",
            "RESISTANCE_BAND",
            "KETTLEBELL",
            "NONE",
        ]),
        difficulty: zod_1.z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"]),
        instructions: zod_1.z.array(zod_1.z.string()),
        videoUrl: zod_1.z.string().url().optional(),
        imageUrl: zod_1.z.string().url().optional(),
        tips: zod_1.z.array(zod_1.z.string()).optional(),
        commonMistakes: zod_1.z.array(zod_1.z.string()).optional(),
    }),
});
exports.updateUserSchema = zod_1.z.object({
    body: zod_1.z.object({
        role: zod_1.z.enum(["USER", "ADMIN"]).optional(),
        isActive: zod_1.z.boolean().optional(),
    }),
    params: zod_1.z.object({
        id: zod_1.z.string().uuid("Invalid user ID"),
    }),
});
// ============================================
// QUERY PARAM SCHEMAS
// ============================================
const numberQueryWithDefault = (defaultValue) => zod_1.z.coerce.number().int().min(1).default(defaultValue);
exports.paginationSchema = zod_1.z.object({
    query: zod_1.z.object({
        page: numberQueryWithDefault(1),
        limit: numberQueryWithDefault(10),
    }),
});
exports.workoutLogsQuerySchema = zod_1.z.object({
    query: zod_1.z.object({
        page: numberQueryWithDefault(1),
        limit: numberQueryWithDefault(10),
        startDate: zod_1.z.string().datetime().optional(),
        endDate: zod_1.z.string().datetime().optional(),
        status: zod_1.z.enum(["COMPLETED", "IN_PROGRESS", "SKIPPED"]).optional(),
        muscleGroup: zod_1.z.string().optional(),
    }),
});
//# sourceMappingURL=schemas.js.map