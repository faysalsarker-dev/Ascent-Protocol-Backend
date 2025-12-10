/**
 * Muscle Detection Utilities
 * Analyzes exercise names to detect targeted muscle groups
 * Uses keyword matching and AI for advanced detection
 */
import { MuscleGroup } from "@prisma/client";
/**
 * Detect muscle groups from exercise name
 * Uses keyword matching to identify primary and secondary muscles
 */
export declare function detectMuscleGroups(exerciseName: string): {
    primary: string[];
    secondary: string[];
};
/**
 * Analyze muscle targeting for an exercise
 * Returns detailed breakdown of primary and secondary muscles
 */
export declare function analyzeMuscleTargeting(exerciseName: string): {
    primary: string[];
    secondary: string[];
    muscleGroup: MuscleGroup;
};
/**
 * Calculate muscle distribution across exercises
 * Returns percentage distribution of volume per muscle group
 */
export declare function calculateMuscleDistribution(exercises: Array<{
    exerciseName: string;
    volume: number;
}>): Record<string, number>;
//# sourceMappingURL=muscleDetection.d.ts.map