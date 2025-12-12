interface User {
    name: string;
    level: number;
    currentGoal?: string | null;
    weight?: number | null;
    height?: number | null;
    gender?: string | null;
}
interface Exercise {
    exerciseName: string;
    muscleGroup: string;
    targetSets: number;
    targetReps: number | string;
    targetWeight?: number | null;
}
interface WorkoutDay {
    dayOfWeek: number;
    name: string;
    exercises: Exercise[];
}
interface WorkoutPlan {
    workoutDays: WorkoutDay[];
}
interface Session {
    dayName: string;
    totalVolume: number;
    totalSets: number;
    energyLevel?: string | null;
}
interface TodaysWorkout {
    exercises: Exercise[];
}
export declare function preWorkoutPrompt(user: User, activePlan: WorkoutPlan | null, last30Sessions: Session[], todaysWorkout: TodaysWorkout | null): string;
export {};
//# sourceMappingURL=preWorkoutPrompt.d.ts.map