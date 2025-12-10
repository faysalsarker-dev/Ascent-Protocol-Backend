"use strict";
/**
 * Gamification Utilities
 * Handles XP calculation, level progression, and achievement tracking
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateWorkoutXP = calculateWorkoutXP;
exports.calculateLevel = calculateLevel;
exports.checkLevelUp = checkLevelUp;
exports.getXPRequiredForNextLevel = getXPRequiredForNextLevel;
exports.getXPProgress = getXPProgress;
function calculateWorkoutXP(params) {
    let xp = 50; // Base XP
    // Volume bonus (0.1 XP per unit of volume)
    xp += Math.floor(params.totalVolume * 0.1);
    // Consistency bonus
    if (params.isScheduledDay) {
        xp += 25;
    }
    // PR bonus (20 XP per PR)
    xp += params.prCount * 20;
    // Completion bonus (if all exercises completed)
    if (params.plannedExercises > 0 &&
        params.completedExercises >= params.plannedExercises) {
        xp += 10;
    }
    return Math.floor(xp);
}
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
function calculateLevel(totalXP) {
    if (totalXP < 0)
        return 1;
    return Math.floor(Math.sqrt(totalXP / 100)) + 1;
}
/**
 * Check if user leveled up
 * Returns new level if leveled up, null otherwise
 */
function checkLevelUp(oldXP, newXP) {
    const oldLevel = calculateLevel(oldXP);
    const newLevel = calculateLevel(newXP);
    if (newLevel > oldLevel) {
        return newLevel;
    }
    return null;
}
/**
 * Get XP required for next level
 * Returns the total XP needed to reach the next level
 */
function getXPRequiredForNextLevel(currentLevel) {
    const nextLevel = currentLevel + 1;
    // Reverse the level formula: XP = (level - 1)^2 * 100
    return Math.pow(nextLevel - 1, 2) * 100;
}
/**
 * Get XP progress to next level
 * Returns percentage (0-100) of progress to next level
 */
function getXPProgress(currentXP, currentLevel) {
    const xpForCurrentLevel = Math.pow(currentLevel - 1, 2) * 100;
    const xpForNextLevel = getXPRequiredForNextLevel(currentLevel);
    const xpInCurrentLevel = currentXP - xpForCurrentLevel;
    const xpNeededForNextLevel = xpForNextLevel - xpForCurrentLevel;
    if (xpNeededForNextLevel === 0)
        return 100;
    return Math.min(100, Math.floor((xpInCurrentLevel / xpNeededForNextLevel) * 100));
}
//# sourceMappingURL=xp.js.map