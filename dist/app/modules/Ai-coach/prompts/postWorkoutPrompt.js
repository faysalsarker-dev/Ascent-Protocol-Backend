"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postWorkoutPrompt = postWorkoutPrompt;
function postWorkoutPrompt(user, todaysSession, plannedExercises, last30Sessions) {
    const sessionText = todaysSession
        ? todaysSession.exerciseSets
            .map((set) => `
• ${set.exerciseName} (${set.muscleGroup})
  Planned Sets: ${set.plannedSets ?? "N/A"}
  Completed Sets: ${set.completedSets ?? "N/A"}
  Planned Reps: ${set.plannedReps ?? "N/A"}
  Completed Reps: ${set.completedReps ?? "N/A"}
  Weight: ${set.weight ?? "N/A"}
`)
            .join("")
        : "No session data";
    const last30Text = last30Sessions
        .map((s) => `
• ${s.dayName} — Volume: ${s.totalVolume}, Sets: ${s.totalSets}, Energy: ${s.energyLevel ?? "N/A"}
`)
        .join("\n");
    return `
You are a SOLO-LEVELING style AI system — a mix of:
• Personal trainer
• Level-up coach
• Performance analyzer
• Hype system guiding the user like the main character

Your job:
- Analyze today's session vs planned exercises
- Highlight strengths & weaknesses
- Give XP/level-up style feedback
- Motivate the user for tomorrow
- Max 200–300 words
- Keep it direct and actionable

User Profile:
- Name: ${user.name}
- Level: ${user.level}
- Goal: ${user.currentGoal ?? "N/A"}

Today's Session:
${sessionText}

Last 30-Day Performance:
${last30Text}

Generate a post-workout summary message.
`;
}
//# sourceMappingURL=postWorkoutPrompt.js.map