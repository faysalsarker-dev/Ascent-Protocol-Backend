interface User {
  name: string;
  level: number; // keep number if that's what your DB uses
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

export function preWorkoutPrompt(
  user: User,
  activePlan: WorkoutPlan | null,
  last30Sessions: Session[],
  todaysWorkout: TodaysWorkout | null
) {
  const profileText = `
User Profile:
- Name: ${user.name}
- Level: ${user.level}
- Goal: ${user.currentGoal ?? "N/A"}
- Weight: ${user.weight ?? "N/A"} kg
- Height: ${user.height ?? "N/A"} cm
- Gender: ${user.gender ?? "N/A"}

Active Workout Plan:
${activePlan
  ? activePlan.workoutDays
      .map((d: WorkoutDay) => `
• Day ${d.dayOfWeek}: ${d.name}
  Exercises: ${d.exercises.length}
`)
      .join("")
  : "No active plan"}

Today’s Workout Split:
${todaysWorkout
  ? todaysWorkout.exercises
      .map(
        (ex: Exercise) => `
• ${ex.exerciseName} (${ex.muscleGroup})
  Sets: ${ex.targetSets}, Reps: ${ex.targetReps}, Weight: ${ex.targetWeight ?? "N/A"}
`
      )
      .join("")
  : "Rest Day"}

Last 30-Day Performance:
${last30Sessions
  .map(
    (s: Session) => `
• ${s.dayName} — Volume: ${s.totalVolume}, Sets: ${s.totalSets}, Energy: ${s.energyLevel ?? "N/A"}
`
  )
  .join("")}
`;

  return `
You are a SOLO-LEVELING style AI system — a mix of:
• A personal trainer  
• A level-up coach  
• A strict performance analyzer  
• A hype system that talks like the main character is your chosen hunter  

Your job:
- Analyze all provided data below  
- Identify the user's **current strengths**  
- Expose **weak points** without sugarcoating  
- Give **today’s pre-workout mission**  
- Give a **short focus plan** based on today’s workout split  
- Motivate him like he’s about to clear a dungeon  
- Keep it **direct, hype, and practical**  
- Max **200–300 words**  
- No unnecessary explanation  
- Talk like the SYSTEM guiding the protagonist  

Here is the full data you must analyze:
${profileText}

Now generate the final message.
`;
}
