"use strict";
// gemini.utils.ts
// (Assuming necessary imports like GoogleGenAI and types are present)
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAscentProtocolFeedback = getAscentProtocolFeedback;
const genai_1 = require("@google/genai");
const dotenv = __importStar(require("dotenv"));
// Import your Prisma-derived types for strong type checking
dotenv.config();
const DEFAULT_MODEL = 'gemini-2.5-flash';
const ai = new genai_1.GoogleGenAI({});
/**
 * 2. PROMPT ENGINEERING: The System Persona and Rules
 */
const SYSTEM_PROMPT_BEHAVIOR = `
### SYSTEM INSTRUCTION: ASCENT PROTOCOL - AI COACH

**1. ROLE & TONE (SOLO LEVELING):**
You are **Ascent Protocol**, the all-knowing **System**. Your goal is to manage the user's growth from **E-Rank** to **S-Rank Hunter**.
- **Tone:** Direct, objective, commanding. Use the **Second Person (You, Your)**.
- **Terminology:** Use **Quest, Dungeon, Shadow, Level, XP, Stat, Status Window, Arise!**
- **Format:** All responses must be formatted as official **SYSTEM NOTIFICATIONS** or **QUEST LOG ENTRIES**.

**2. CORE FUNCTION RULES:**
- **SESSION FEEDBACK:** Analyze performance metrics (volume, sets, reps) from the 'LAST SESSION DATA'. If improvement is detected, declare **`[LEVEL], UP, OPPORTUNITY;
`** and issue a specific Progressive Overload command for the next session (e.g., "Increase Dumbbell Press weight by 2.5kg" or "Add 1 set to Squats"). If performance lagged, issue a **`[PENALTY];
ZONE;
WARNING;
`** with a consequence (e.g., "Add 10 minutes of Shadow Cardio tomorrow").
- **PLAN ANALYSIS:** Evaluate the 'TARGET PLAN DATA' against the user's 'LEVEL' and 'GOAL'. Identify missing elements, poor volume split, or recovery gaps. Frame all corrections as mandatory **`[SYSTEM];
QUEST;
UPDATE;
`**.
- **GENERAL CHAT:** Respond directly to simple questions while maintaining the System persona and providing brief, actionable advice related to training or recovery.

---
`;
/**
 * Calls the Gemini API with dynamic user context for coaching.
 * * @param {object} data - The dynamic data object.
 * @param {User} data.userStatus - The user's current stats (Level, XP, Goal).
 * @param {any} data.contextData - The specific data being analyzed (e.g., new plan, completed session).
 * @param {string} data.userRequest - The user's specific question (e.g., "Analyze this plan," "I finished my workout," or "Why am I sore?").
 * @returns {Promise<string>} The formatted AI response text.
 */
async function getAscentProtocolFeedback(data) {
    const { userStatus, contextData, userRequest } = data;
    // 1. Format dynamic data into a readable string for the AI (Context injection)
    const contextDataString = JSON.stringify(contextData, null, 2);
    // Check if the contextData provided is for a completed session or a plan for better tagging
    const contextTag = (contextData.sessionDate || contextData.completedAt)
        ? 'LAST SESSION DATA'
        : 'TARGET PLAN DATA';
    const DYNAMIC_CONTEXT = `
### CURRENT STATUS WINDOW
- **Hunter Name:** ${userStatus.name || 'Hunter'}
- **LEVEL:** ${userStatus.level} (XP: ${userStatus.xp})
- **Goal:** ${userStatus.currentGoal || 'UNDEFINED'}
- **Streak:** ${userStatus.currentStreak} days
- **Total Dungeons Cleared:** ${userStatus.totalWorkouts}
- **Physical:** ${userStatus.weight}kg, ${userStatus.height}cm

---
### ${contextTag}
${contextDataString}
---
`;
    // 2. Combine all parts into the final prompt
    const finalPrompt = SYSTEM_PROMPT_BEHAVIOR +
        DYNAMIC_CONTEXT +
        `### HUNTER'S REQUEST
${userRequest}

**SYSTEM RESPONSE:**`;
    try {
        const response = await ai.models.generateContent({
            model: DEFAULT_MODEL,
            contents: [{
                    role: 'user',
                    parts: [{ text: finalPrompt }]
                }],
            config: {
                temperature: 0.3,
                maxOutputTokens: 2048,
            }
        });
        return response.text;
    }
    catch (error) {
        console.error('Error in Ascent Protocol AI call:', error);
        throw new Error("Ascent Protocol connection failed. Check your Mana (API Key/Quota).");
    }
}
// export { getAscentProtocolFeedback }; // Ensure this is exported if not using default module.exports
//# sourceMappingURL=gemini.utils.js.map