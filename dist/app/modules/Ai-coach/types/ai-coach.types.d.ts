import { FitnessGoal, MuscleGroup, WorkoutStatus, Mood } from '@prisma/client';
export declare enum MessageType {
    CHAT = "chat",
    PLAN_REVIEW = "plan_review",
    PRE_WORKOUT = "pre_workout",
    POST_WORKOUT = "post_workout",
    DIET_PLAN = "diet_plan",
    STREAK_BREAK = "streak_break"
}
export interface UserContext {
    user: {
        id: string;
        name: string;
        email: string;
        level: number;
        xp: number;
        totalWorkouts: number;
        currentStreak: number;
        longestStreak: number;
        weight: number | null;
        height: number | null;
        dateOfBirth: Date | null;
        currentGoal: FitnessGoal | null;
    };
    weeklyPlan: {
        id: string;
        name: string;
        description: string | null;
        workoutDays: Array<{
            dayOfWeek: number;
            name: string;
            isRestDay: boolean;
            exercises: Array<{
                exerciseName: string;
                muscleGroup: MuscleGroup;
                targetSets: number;
                targetReps: string;
                targetWeight: number | null;
            }>;
        }>;
    } | null;
    recentSessions: Array<{
        sessionDate: Date;
        dayName: string;
        status: WorkoutStatus;
        totalSets: number;
        totalVolume: number | null;
        durationMin: number | null;
        mood: Mood | null;
    }>;
    todaySession: {
        dayName: string;
        status: WorkoutStatus;
        totalSets: number;
        totalVolume: number | null;
    } | null;
}
export interface SessionAnalysis {
    totalSets: number;
    totalVolume: number;
    avgFormRating: number;
    durationMin: number;
    personalRecords: number;
    xpEarned: number;
    isLevelUp: boolean;
    newLevel: number;
    newStreak: number;
}
export interface ChatRequest {
    message: string;
    messageType?: MessageType;
    sessionId?: string;
}
export interface ChatResponse {
    message: string;
    type: MessageType;
    metadata?: {
        xpEarned?: number;
        levelUp?: boolean;
        newLevel?: number;
        streakUpdate?: number;
    };
}
//# sourceMappingURL=ai-coach.types.d.ts.map