"use strict";
/**
 * Muscle Detection Utilities
 * Analyzes exercise names to detect targeted muscle groups
 * Uses keyword matching and AI for advanced detection
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.detectMuscleGroups = detectMuscleGroups;
exports.analyzeMuscleTargeting = analyzeMuscleTargeting;
exports.calculateMuscleDistribution = calculateMuscleDistribution;
// Import MuscleGroup from Prisma client
// If types are not available, use: type MuscleGroup = "CHEST" | "BACK" | "SHOULDERS" | "BICEPS" | "TRICEPS" | "LEGS" | "GLUTES" | "CORE" | "CARDIO" | "FULL_BODY";
const client_1 = require("@prisma/client");
/**
 * Exercise to muscle group mapping
 * Maps common exercise names to primary and secondary muscle groups
 */
const EXERCISE_MUSCLE_MAP = {
    // Chest exercises
    "bench press": { primary: ["chest_lower", "chest_middle"], secondary: ["triceps", "front_delts"] },
    "incline bench press": { primary: ["chest_upper"], secondary: ["triceps", "front_delts"] },
    "decline bench press": { primary: ["chest_lower"], secondary: ["triceps", "front_delts"] },
    "dumbbell press": { primary: ["chest_middle"], secondary: ["triceps", "front_delts"] },
    "incline dumbbell press": { primary: ["chest_upper"], secondary: ["triceps", "front_delts"] },
    "chest fly": { primary: ["chest_middle", "chest_inner"], secondary: ["front_delts"] },
    "push up": { primary: ["chest_middle"], secondary: ["triceps", "front_delts", "core"] },
    "dips": { primary: ["triceps", "chest_lower"], secondary: ["front_delts"] },
    // Back exercises
    "pull up": { primary: ["lats", "upper_back"], secondary: ["biceps", "rear_delts"] },
    "chin up": { primary: ["biceps", "lats"], secondary: ["upper_back"] },
    "lat pulldown": { primary: ["lats"], secondary: ["biceps", "upper_back"] },
    "barbell row": { primary: ["upper_back", "middle_back"], secondary: ["biceps", "rear_delts"] },
    "dumbbell row": { primary: ["upper_back", "lats"], secondary: ["biceps", "rear_delts"] },
    "t-bar row": { primary: ["middle_back", "upper_back"], secondary: ["biceps", "rear_delts"] },
    "deadlift": { primary: ["lower_back", "glutes", "hamstrings"], secondary: ["lats", "traps", "core"] },
    "romanian deadlift": { primary: ["hamstrings", "glutes"], secondary: ["lower_back"] },
    // Shoulder exercises
    "overhead press": { primary: ["front_delts"], secondary: ["triceps", "upper_chest", "core"] },
    "lateral raise": { primary: ["side_delts"], secondary: [] },
    "rear delt fly": { primary: ["rear_delts"], secondary: ["upper_back"] },
    "front raise": { primary: ["front_delts"], secondary: [] },
    "arnold press": { primary: ["front_delts", "side_delts"], secondary: ["triceps"] },
    // Bicep exercises
    "barbell curl": { primary: ["biceps"], secondary: [] },
    "dumbbell curl": { primary: ["biceps"], secondary: [] },
    "hammer curl": { primary: ["biceps", "brachialis"], secondary: [] },
    "preacher curl": { primary: ["biceps"], secondary: [] },
    "cable curl": { primary: ["biceps"], secondary: [] },
    // Tricep exercises
    "tricep extension": { primary: ["triceps"], secondary: [] },
    "overhead extension": { primary: ["triceps"], secondary: [] },
    "tricep pushdown": { primary: ["triceps"], secondary: [] },
    "close grip bench press": { primary: ["triceps"], secondary: ["chest_middle"] },
    // Leg exercises
    "squat": { primary: ["quads", "glutes"], secondary: ["hamstrings", "core"] },
    "front squat": { primary: ["quads"], secondary: ["glutes", "core"] },
    "leg press": { primary: ["quads", "glutes"], secondary: ["hamstrings"] },
    "leg extension": { primary: ["quads"], secondary: [] },
    "leg curl": { primary: ["hamstrings"], secondary: [] },
    "lunges": { primary: ["quads", "glutes"], secondary: ["hamstrings", "core"] },
    "bulgarian split squat": { primary: ["quads", "glutes"], secondary: ["hamstrings"] },
    "calf raise": { primary: ["calves"], secondary: [] },
    // Core exercises
    "crunch": { primary: ["abs_upper"], secondary: [] },
    "sit up": { primary: ["abs_upper"], secondary: ["hip_flexors"] },
    "plank": { primary: ["core"], secondary: [] },
    "russian twist": { primary: ["obliques"], secondary: ["abs_upper"] },
    "leg raise": { primary: ["abs_lower"], secondary: ["hip_flexors"] },
    "mountain climber": { primary: ["core"], secondary: ["shoulders", "quads"] },
};
/**
 * Detect muscle groups from exercise name
 * Uses keyword matching to identify primary and secondary muscles
 */
function detectMuscleGroups(exerciseName) {
    const normalized = exerciseName.toLowerCase().trim();
    // Check exact match first
    if (EXERCISE_MUSCLE_MAP[normalized]) {
        return EXERCISE_MUSCLE_MAP[normalized];
    }
    // Check partial matches
    for (const [key, value] of Object.entries(EXERCISE_MUSCLE_MAP)) {
        if (normalized.includes(key) || key.includes(normalized)) {
            return value;
        }
    }
    // Default fallback based on keywords
    const primary = [];
    const secondary = [];
    if (normalized.includes("chest") ||
        normalized.includes("bench") ||
        normalized.includes("press") ||
        normalized.includes("fly")) {
        primary.push("chest_middle");
        secondary.push("triceps", "front_delts");
    }
    else if (normalized.includes("back") ||
        normalized.includes("row") ||
        normalized.includes("pull") ||
        normalized.includes("lat")) {
        primary.push("lats", "upper_back");
        secondary.push("biceps", "rear_delts");
    }
    else if (normalized.includes("shoulder") ||
        normalized.includes("delt") ||
        normalized.includes("raise")) {
        primary.push("side_delts");
        secondary.push("front_delts");
    }
    else if (normalized.includes("bicep") || normalized.includes("curl")) {
        primary.push("biceps");
    }
    else if (normalized.includes("tricep") ||
        normalized.includes("extension") ||
        normalized.includes("pushdown")) {
        primary.push("triceps");
    }
    else if (normalized.includes("leg") ||
        normalized.includes("squat") ||
        normalized.includes("lunge")) {
        primary.push("quads", "glutes");
        secondary.push("hamstrings");
    }
    else if (normalized.includes("core") ||
        normalized.includes("ab") ||
        normalized.includes("plank")) {
        primary.push("core");
    }
    return { primary: primary.length > 0 ? primary : ["full_body"], secondary };
}
/**
 * Analyze muscle targeting for an exercise
 * Returns detailed breakdown of primary and secondary muscles
 */
function analyzeMuscleTargeting(exerciseName) {
    const muscles = detectMuscleGroups(exerciseName);
    // Determine main muscle group enum
    let muscleGroup = "FULL_BODY";
    const primaryStr = muscles.primary.join(" ").toLowerCase();
    if (primaryStr.includes("chest")) {
        muscleGroup = client_1.MuscleGroup.CHEST;
    }
    else if (primaryStr.includes("back") || primaryStr.includes("lat")) {
        muscleGroup = client_1.MuscleGroup.BACK;
    }
    else if (primaryStr.includes("delt") || primaryStr.includes("shoulder")) {
        muscleGroup = client_1.MuscleGroup.SHOULDERS;
    }
    else if (primaryStr.includes("bicep")) {
        muscleGroup = client_1.MuscleGroup.BICEPS;
    }
    else if (primaryStr.includes("tricep")) {
        muscleGroup = client_1.MuscleGroup.TRICEPS;
    }
    else if (primaryStr.includes("leg") ||
        primaryStr.includes("quad") ||
        primaryStr.includes("hamstring") ||
        primaryStr.includes("calf")) {
        muscleGroup = client_1.MuscleGroup.LEGS;
    }
    else if (primaryStr.includes("glute")) {
        muscleGroup = client_1.MuscleGroup.GLUTES;
    }
    else if (primaryStr.includes("core") || primaryStr.includes("ab")) {
        muscleGroup = client_1.MuscleGroup.CORE;
    }
    return {
        primary: muscles.primary,
        secondary: muscles.secondary,
        muscleGroup,
    };
}
/**
 * Calculate muscle distribution across exercises
 * Returns percentage distribution of volume per muscle group
 */
function calculateMuscleDistribution(exercises) {
    const distribution = {};
    let totalVolume = 0;
    exercises.forEach((exercise) => {
        const targeting = analyzeMuscleTargeting(exercise.exerciseName);
        const volume = exercise.volume;
        // Distribute volume: 70% to primary, 30% to secondary
        targeting.primary.forEach((muscle) => {
            distribution[muscle] = (distribution[muscle] || 0) + volume * 0.7;
            totalVolume += volume * 0.7;
        });
        targeting.secondary.forEach((muscle) => {
            distribution[muscle] = (distribution[muscle] || 0) + volume * 0.3;
            totalVolume += volume * 0.3;
        });
    });
    // Normalize to percentages
    const normalized = {};
    Object.keys(distribution).forEach((muscle) => {
        normalized[muscle] = totalVolume > 0 ? ((distribution[muscle] || 0) / totalVolume) * 100 : 0;
    });
    return normalized;
}
//# sourceMappingURL=muscleDetection.js.map