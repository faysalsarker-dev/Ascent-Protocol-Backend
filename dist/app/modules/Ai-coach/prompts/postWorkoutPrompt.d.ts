interface User {
    name: string;
    level: number;
    currentGoal?: string | null;
    weight?: number | null;
    height?: number | null;
    gender?: string | null;
}
interface ExerciseSet {
    exerciseName: string;
    muscleGroup: string;
    plannedSets?: number;
    completedSets?: number;
    plannedReps?: number;
    completedReps?: number;
    weight?: number;
}
interface Session {
    dayName: string;
    totalVolume: number;
    totalSets: number;
    energyLevel?: string;
}
interface TodaysSession {
    exerciseSets: ExerciseSet[];
}
export declare function postWorkoutPrompt(user: User, todaysSession: TodaysSession | null, plannedExercises: ExerciseSet[], last30Sessions: Session[]): string;
export {};
//# sourceMappingURL=postWorkoutPrompt.d.ts.map