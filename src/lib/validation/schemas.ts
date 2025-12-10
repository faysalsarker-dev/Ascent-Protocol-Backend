import { z } from "zod";

/**
 * Zod Validation Schemas
 * All request validation schemas for API endpoints
 */

// ============================================
// AUTH SCHEMAS
// ============================================

export const registerSchema = z.object({
  body: z.object({
    email: z.string().email("Invalid email format"),
    name: z.string().min(2, "Name must be at least 2 characters"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(
        /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/,
        "Password must contain at least one special character"
      ),
  }),
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email("Invalid email format"),
    password: z.string().min(1, "Password is required"),
  }),
});

export const changePasswordSchema = z.object({
  body: z.object({
    oldPassword: z.string().min(1, "Old password is required"),
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(
        /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/,
        "Password must contain at least one special character"
      ),
  }),
});

// ============================================
// WORKOUT PLAN SCHEMAS
// ============================================

export const createWorkoutPlanSchema = z.object({
  body: z.object({
    name: z.string().min(1, "Plan name is required"),
    description: z.string().optional(),
    totalDays: z.number().int().min(1).max(14).default(7),
    restDays: z.array(z.number().int().min(0).max(6)).default([]),
    startDate: z.string().datetime().or(z.date()),
  }),
});

export const updateWorkoutPlanSchema = z.object({
  body: z.object({
    name: z.string().min(1).optional(),
    description: z.string().optional(),
    totalDays: z.number().int().min(1).max(14).optional(),
    restDays: z.array(z.number().int().min(0).max(6)).optional(),
    endDate: z.string().datetime().or(z.date()).optional(),
  }),
  params: z.object({
    id: z.string().uuid("Invalid plan ID"),
  }),
});

// ============================================
// WORKOUT DAY SCHEMAS
// ============================================

export const createWorkoutDaySchema = z.object({
  body: z.object({
    workoutPlanId: z.string().uuid("Invalid plan ID"),
    dayNumber: z.number().int().min(1).max(7),
    name: z.string().min(1, "Day name is required"),
    description: z.string().optional(),
    targetDuration: z.number().int().min(1).optional(),
    order: z.number().int().default(0),
  }),
});

export const updateWorkoutDaySchema = z.object({
  body: z.object({
    name: z.string().min(1).optional(),
    description: z.string().optional(),
    targetDuration: z.number().int().min(1).optional(),
    order: z.number().int().optional(),
  }),
  params: z.object({
    id: z.string().uuid("Invalid day ID"),
  }),
});

// ============================================
// PLANNED EXERCISE SCHEMAS
// ============================================

export const createPlannedExerciseSchema = z.object({
  body: z.object({
    exerciseName: z.string().min(1, "Exercise name is required"),
    targetSets: z.number().int().min(1),
    targetReps: z.string().min(1), // Can be "8-12" or "10"
    targetWeight: z.number().min(0).optional(),
    restTime: z.number().int().min(0).optional(),
    notes: z.string().optional(),
    order: z.number().int().default(0),
    videoUrl: z.string().url().optional(),
  }),
  params: z.object({
    id: z.string().uuid("Invalid day ID"),
  }),
});

export const updatePlannedExerciseSchema = z.object({
  body: z.object({
    exerciseName: z.string().min(1).optional(),
    targetSets: z.number().int().min(1).optional(),
    targetReps: z.string().min(1).optional(),
    targetWeight: z.number().min(0).optional(),
    restTime: z.number().int().min(0).optional(),
    notes: z.string().optional(),
    order: z.number().int().optional(),
    videoUrl: z.string().url().optional(),
  }),
  params: z.object({
    id: z.string().uuid("Invalid day ID"),
    exerciseId: z.string().uuid("Invalid exercise ID"),
  }),
});

// ============================================
// WORKOUT LOG SCHEMAS
// ============================================

export const startWorkoutSchema = z.object({
  body: z.object({
    workoutDayId: z.string().uuid().optional(),
    workoutPlanId: z.string().uuid().optional(),
    dayName: z.string().min(1, "Day name is required"),
  }),
});

export const logExerciseSchema = z.object({
  body: z.object({
    exerciseName: z.string().min(1, "Exercise name is required"),
    sets: z.number().int().min(1),
    reps: z.union([
      z.number().int().min(1),
      z.array(z.number().int().min(1)),
    ]), // Can be number or array
    weight: z.number().min(0).optional(),
    restTime: z.number().int().min(0).optional(),
    formRating: z.number().int().min(1).max(5).optional(),
    difficultyRating: z.number().int().min(1).max(5).optional(),
    notes: z.string().optional(),
  }),
  params: z.object({
    id: z.string().uuid("Invalid workout log ID"),
  }),
});

export const updateExerciseLogSchema = z.object({
  body: z.object({
    sets: z.number().int().min(1).optional(),
    reps: z.union([
      z.number().int().min(1),
      z.array(z.number().int().min(1)),
    ]).optional(),
    weight: z.number().min(0).optional(),
    restTime: z.number().int().min(0).optional(),
    formRating: z.number().int().min(1).max(5).optional(),
    difficultyRating: z.number().int().min(1).max(5).optional(),
    notes: z.string().optional(),
  }),
  params: z.object({
    id: z.string().uuid("Invalid workout log ID"),
    exerciseId: z.string().uuid("Invalid exercise log ID"),
  }),
});

export const completeWorkoutSchema = z.object({
  body: z.object({
    notes: z.string().optional(),
    mood: z.enum(["EXCELLENT", "GOOD", "AVERAGE", "TIRED", "POOR"]).optional(),
    energyLevel: z.number().int().min(1).max(10).optional(),
  }),
  params: z.object({
    id: z.string().uuid("Invalid workout log ID"),
  }),
});

// ============================================
// USER PROFILE SCHEMAS
// ============================================

export const updateProfileSchema = z.object({
  body: z.object({
    name: z.string().min(2).optional(),
    bio: z.string().optional(),
    avatar: z.string().url().optional(),
    dateOfBirth: z.string().datetime().or(z.date()).optional(),
    gender: z.string().optional(),
    weight: z.number().min(0).optional(),
    height: z.number().min(0).optional(),
    currentGoal: z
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

export const createClientPlanSchema = z.object({
  body: z.object({
    name: z.string().min(1, "Plan name is required"),
    description: z.string().optional(),
    totalDays: z.number().int().min(1).max(14).default(7),
    restDays: z.array(z.number().int().min(0).max(6)).default([]),
    startDate: z.string().datetime().or(z.date()),
  }),
  params: z.object({
    clientId: z.string().uuid("Invalid client ID"),
  }),
});

export const addTrainerNoteSchema = z.object({
  body: z.object({
    note: z.string().min(1, "Note is required"),
  }),
  params: z.object({
    clientId: z.string().uuid("Invalid client ID"),
  }),
});

// ============================================
// ADMIN SCHEMAS
// ============================================

export const createExerciseSchema = z.object({
  body: z.object({
    name: z.string().min(1, "Exercise name is required"),
    category: z.enum([
      "STRENGTH",
      "CARDIO",
      "FLEXIBILITY",
      "BALANCE",
      "PLYOMETRIC",
    ]),
    muscleGroup: z.enum([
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
    targetMuscles: z.record(z.string(), z.any()),
    equipment: z.enum([
      "BARBELL",
      "DUMBBELL",
      "MACHINE",
      "CABLE",
      "BODYWEIGHT",
      "RESISTANCE_BAND",
      "KETTLEBELL",
      "NONE",
    ]),
    difficulty: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"]),
    instructions: z.array(z.string()),
    videoUrl: z.string().url().optional(),
    imageUrl: z.string().url().optional(),
    tips: z.array(z.string()).optional(),
    commonMistakes: z.array(z.string()).optional(),
  }),
});

export const updateUserSchema = z.object({
  body: z.object({
    role: z.enum(["USER", "ADMIN"]).optional(),
    isActive: z.boolean().optional(),
  }),
  params: z.object({
    id: z.string().uuid("Invalid user ID"),
  }),
});

// ============================================
// QUERY PARAM SCHEMAS
// ============================================

const numberQueryWithDefault = (defaultValue: number) =>
  z.coerce.number().int().min(1).default(defaultValue);

export const paginationSchema = z.object({
  query: z.object({
    page: numberQueryWithDefault(1),
    limit: numberQueryWithDefault(10),
  }),
});

export const workoutLogsQuerySchema = z.object({
  query: z.object({
    page: numberQueryWithDefault(1),
    limit: numberQueryWithDefault(10),
    startDate: z.string().datetime().optional(),
    endDate: z.string().datetime().optional(),
    status: z.enum(["COMPLETED", "IN_PROGRESS", "SKIPPED"]).optional(),
    muscleGroup: z.string().optional(),
  }),
});

