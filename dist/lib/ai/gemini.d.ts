/**
 * Analyze workout plan
 * Checks for muscle balance, exercise selection, rest day placement
 */
export declare function analyzeWorkoutPlan(plan: any): Promise<{
    overall: "good" | "needs_improvement" | "excellent";
    strengths: string[];
    weaknesses: string[];
    suggestions: string[];
    muscleDistribution: Record<string, number>;
}>;
/**
 * Analyze workout performance
 * Compares with previous sessions and provides feedback
 */
export declare function analyzeWorkoutPerformance(workoutLog: any, history: any[]): Promise<{
    title: string;
    content: string;
    recommendations: string[];
    progressScore: number;
    weakPoints: string[];
    strengths: string[];
}>;
/**
 * Suggest exercises based on muscle group and equipment
 */
export declare function suggestExercises(muscleGroup: string, equipment: string[], difficulty?: string): Promise<Array<{
    name: string;
    description: string;
    tips: string[];
}>>;
/**
 * Calculate muscle balance from workout logs
 * Analyzes last 30 days and provides balance insights
 */
export declare function calculateMuscleBalance(workoutLogs: any[]): Promise<{
    muscleBalance: Record<string, number>;
    weakMuscles: string[];
    strongMuscles: string[];
    recommendations: string[];
}>;
/**
 * Generate motivational message
 */
export declare function generateMotivationalMessage(context: string): Promise<string>;
//# sourceMappingURL=gemini.d.ts.map