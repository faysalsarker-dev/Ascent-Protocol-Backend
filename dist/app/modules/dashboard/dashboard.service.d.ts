import { WorkoutStatus, MuscleGroup } from '@prisma/client';
interface StatCardData {
    totalVolume: number;
    totalSets: number;
    totalWorkouts: number;
    currentStreak: number;
    longestStreak: number;
    thisWeekWorkouts: number;
    thisMonthWorkouts: number;
    avgWorkoutDuration: number;
    totalXpEarned: number;
}
interface WeeklyVolumeData {
    weekLabel: string;
    weekStart: string;
    weekEnd: string;
    totalVolume: number;
    totalSets: number;
    workoutCount: number;
    avgVolumePerWorkout: number;
}
interface VolumeChartData {
    data: WeeklyVolumeData[];
    summary: {
        totalVolume: number;
        totalWorkouts: number;
        avgWeeklyVolume: number;
        highestWeek: WeeklyVolumeData | null;
        lowestWeek: WeeklyVolumeData | null;
        trend: 'increasing' | 'decreasing' | 'stable';
    };
}
interface MuscleGroupStats {
    muscleGroup: MuscleGroup;
    totalVolume: number;
    totalSets: number;
    workoutCount: number;
    percentage: number;
    avgVolumePerWorkout: number;
    lastWorkedOut: string | null;
    strengthScore: number;
}
interface MuscleDistributionData {
    data: MuscleGroupStats[];
    summary: {
        strongestMuscle: MuscleGroupStats | null;
        weakestMuscle: MuscleGroupStats | null;
        mostFrequentMuscle: MuscleGroupStats | null;
        totalVolume: number;
        balanceScore: number;
    };
}
interface RecentWorkout {
    id: string;
    sessionDate: string;
    dayName: string;
    status: WorkoutStatus;
    durationMin: number | null;
    totalSets: number;
    totalVolume: number | null;
    xpEarned: number;
    mood: string | null;
}
interface PersonalRecord {
    exerciseName: string;
    muscleGroup: MuscleGroup;
    maxWeight: number;
    maxReps: number;
    achievedAt: string;
    totalSets: number;
}
export declare const getDashboardStats: (userId: string) => Promise<StatCardData>;
/**
 * Get weekly volume chart data for last 3 months
 * Returns: Weekly breakdown with trend analysis
 */
export declare const getWeeklyVolumeChart: (userId: string) => Promise<VolumeChartData>;
/**
 * Get muscle group distribution data
 * Returns: Pie chart data with strength rankings
 */
export declare const getMuscleDistribution: (userId: string, period?: "all" | "1month" | "3months" | "6months") => Promise<MuscleDistributionData>;
/**
 * Get recent workouts (last 10)
 * Returns: Recent workout history
 */
export declare const getRecentWorkouts: (userId: string, limit?: number) => Promise<RecentWorkout[]>;
/**
 * Get personal records by muscle group
 * Returns: Top achievements for each muscle
 */
export declare const getPersonalRecords: (userId: string) => Promise<PersonalRecord[]>;
export {};
//# sourceMappingURL=dashboard.service.d.ts.map