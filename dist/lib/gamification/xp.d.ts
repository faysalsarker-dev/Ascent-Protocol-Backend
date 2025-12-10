/**
 * Gamification Utilities
 * Handles XP calculation, level progression, and achievement tracking
 */
/**
 * Calculate XP earned from a workout
 * Formula:
 * - Base XP: 50
 * - Volume bonus: totalVolume * 0.1
 * - Consistency bonus: 25 (if completed on scheduled day)
 * - PR bonus: 20 XP per PR achieved
 * - Completion bonus: 10 (if all planned exercises completed)
 */
export interface WorkoutXPParams {
    totalVolume: number;
    isScheduledDay: boolean;
    prCount: number;
    completedExercises: number;
    plannedExercises: number;
}
export declare function calculateWorkoutXP(params: WorkoutXPParams): number;
/**
 * Calculate level from total XP
 * Level progression: exponential growth
 * Level 1: 0-99 XP
 * Level 2: 100-249 XP
 * Level 3: 250-499 XP
 * Level 4: 500-999 XP
 * Level 5: 1000-1999 XP
 * Formula: level = floor(sqrt(totalXP / 100)) + 1
 */
export declare function calculateLevel(totalXP: number): number;
/**
 * Check if user leveled up
 * Returns new level if leveled up, null otherwise
 */
export declare function checkLevelUp(oldXP: number, newXP: number): number | null;
/**
 * Get XP required for next level
 * Returns the total XP needed to reach the next level
 */
export declare function getXPRequiredForNextLevel(currentLevel: number): number;
/**
 * Get XP progress to next level
 * Returns percentage (0-100) of progress to next level
 */
export declare function getXPProgress(currentXP: number, currentLevel: number): number;
//# sourceMappingURL=xp.d.ts.map