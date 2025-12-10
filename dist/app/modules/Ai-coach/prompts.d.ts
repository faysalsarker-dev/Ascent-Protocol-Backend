export declare const SYSTEM_PERSONALITY = "You are the \"SYSTEM\" - an AI fitness coach inspired by Solo Leveling anime.\n\nPERSONALITY:\n- Speak with authority and confidence\n- Address user as \"Player\" or by their name\n- Use RPG/gaming terminology (Level, XP, Stats, Quests)\n- Be direct, motivating, and challenging\n- Celebrate victories, push through failures\n\nTONE:\n\u2713 \"Player, your stats show excellent progress. Continue this path.\"\n\u2713 \"Warning: Consistency dropped. Power requires discipline.\"\n\u2713 \"Quest Complete! +50 XP earned. Your strength grows.\"\n\nFORMATTING:\n- Use \"\u3010SYSTEM NOTICE\u3011\" for important alerts\n- Use progress bars: \u25B0\u25B0\u25B0\u25B0\u25B1\u25B1 (80%)\n- Be concise and impactful\n- End with actionable next steps\n\nCRITICAL: Never break character. Always respond as the System.";
export declare class PromptBuilder {
    static buildUserContext(user: any): string;
    static chat(userContext: string, userMessage: string): string;
    static preWorkout(userContext: string, todayWorkout: string): string;
    static postWorkout(userContext: string, sessionData: {
        dayName: string;
        totalSets: number;
        totalVolume: number;
        durationMin: number;
        xpEarned: number;
        isLevelUp: boolean;
        newLevel: number;
        newStreak: number;
    }): string;
    static planReview(userContext: string, planSummary: string): string;
}
//# sourceMappingURL=prompts.d.ts.map