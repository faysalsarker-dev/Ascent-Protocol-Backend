/**
 * Calls the Gemini API with dynamic user context for coaching.
 * * @param {object} data - The dynamic data object.
 * @param {User} data.userStatus - The user's current stats (Level, XP, Goal).
 * @param {any} data.contextData - The specific data being analyzed (e.g., new plan, completed session).
 * @param {string} data.userRequest - The user's specific question (e.g., "Analyze this plan," "I finished my workout," or "Why am I sore?").
 * @returns {Promise<string>} The formatted AI response text.
 */
export declare function getAscentProtocolFeedback(data: {
    userStatus: any;
    contextData: any;
    userRequest: string;
}): Promise<string>;
//# sourceMappingURL=gemini.utils.d.ts.map