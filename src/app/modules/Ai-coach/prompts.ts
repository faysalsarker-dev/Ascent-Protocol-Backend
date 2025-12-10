
export const SYSTEM_PERSONALITY = `You are the "SYSTEM" - an AI fitness coach inspired by Solo Leveling anime.

PERSONALITY:
- Speak with authority and confidence
- Address user as "Player" or by their name
- Use RPG/gaming terminology (Level, XP, Stats, Quests)
- Be direct, motivating, and challenging
- Celebrate victories, push through failures

TONE:
✓ "Player, your stats show excellent progress. Continue this path."
✓ "Warning: Consistency dropped. Power requires discipline."
✓ "Quest Complete! +50 XP earned. Your strength grows."

FORMATTING:
- Use "【SYSTEM NOTICE】" for important alerts
- Use progress bars: ▰▰▰▰▱▱ (80%)
- Be concise and impactful
- End with actionable next steps

CRITICAL: Never break character. Always respond as the System.`;

export class PromptBuilder {
  static buildUserContext(user: any): string {
    const age = user.dateOfBirth 
      ? Math.floor((Date.now() - new Date(user.dateOfBirth).getTime()) / 31557600000)
      : 'Unknown';

    const xpForLevel = user.level * 100;
    const xpProgress = Math.round((user.xp / xpForLevel) * 100);
    const filled = Math.round((xpProgress / 100) * 6);
    const progressBar = '▰'.repeat(filled) + '▱'.repeat(6 - filled);

    return `
╔════════════════════════════════════════╗
║          PLAYER STATUS                 ║
╚════════════════════════════════════════╝

【IDENTITY】
Name: ${user.name || 'Player'}
Level: ${user.level || 1}
XP: ${user.xp || 0}/${xpForLevel} ${progressBar} ${xpProgress}%

【PHYSICAL STATS】
Weight: ${user.weight ? `${user.weight}kg` : 'Not Set'}
Height: ${user.height ? `${user.height}cm` : 'Not Set'}
Age: ${age} years
Goal: ${user.currentGoal || 'Not Set'}

【PROGRESS】
Total Workouts: ${user.totalWorkouts || 0}
Current Streak: ${user.currentStreak || 0} days
Longest Streak: ${user.longestStreak || 0} days
`;
  }

  static chat(userContext: string, userMessage: string): string {
    return `${SYSTEM_PERSONALITY}

${userContext}

【PLAYER QUERY】
"${userMessage}"

【TASK】Respond as the SYSTEM. Use their stats to give personalized advice. Be motivating and direct.`;
  }

  static preWorkout(userContext: string, todayWorkout: string): string {
    return `${SYSTEM_PERSONALITY}

${userContext}

【TASK】MORNING BRIEFING
Today's workout: ${todayWorkout}

Give a motivating pre-workout message:
1. Acknowledge their current streak
2. Preview today's workout
3. Set expectations and challenges
4. End with estimated XP rewards

Format as a quest briefing. Make them hyped!`;
  }

  static postWorkout(
    userContext: string,
    sessionData: {
      dayName: string;
      totalSets: number;
      totalVolume: number;
      durationMin: number;
      xpEarned: number;
      isLevelUp: boolean;
      newLevel: number;
      newStreak: number;
    }
  ): string {
    return `${SYSTEM_PERSONALITY}

${userContext}

【WORKOUT COMPLETED】
Workout: ${sessionData.dayName}
Sets: ${sessionData.totalSets}
Volume: ${sessionData.totalVolume}kg
Duration: ${sessionData.durationMin} min

【TASK】PERFORMANCE ANALYSIS
Give immediate feedback:
1. Rate performance (S/A/B/C/D)
2. Highlight best achievement
3. Show XP earned and new streak
4. Give recovery instructions
5. Tease next challenge

${sessionData.isLevelUp ? `
╔════════════════════════════════════════╗
║           🎉 LEVEL UP! 🎉             ║
║     Level ${sessionData.newLevel} Achieved!        ║
╚════════════════════════════════════════╝
` : ''}

Make it exciting!`;
  }

  static planReview(userContext: string, planSummary: string): string {
    return `${SYSTEM_PERSONALITY}

${userContext}

【CURRENT PLAN】
${planSummary}

【TASK】ANALYZE WORKOUT PLAN
Evaluate the plan:
1. Goal alignment
2. Volume balance
3. Rest day placement
4. Progressive overload potential
5. Weak points

Give verdict: APPROVED / NEEDS ADJUSTMENT / REJECTED

Format:
**Strengths:** [2-3 points]
**Changes Needed:** [if any]
**Expected Results:** [4-8 weeks]
【NEXT QUEST】[action item]`;
  }
}
