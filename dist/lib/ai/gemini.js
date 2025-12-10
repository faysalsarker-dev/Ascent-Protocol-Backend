"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzeWorkoutPlan = analyzeWorkoutPlan;
exports.analyzeWorkoutPerformance = analyzeWorkoutPerformance;
exports.suggestExercises = suggestExercises;
exports.calculateMuscleBalance = calculateMuscleBalance;
exports.generateMotivationalMessage = generateMotivationalMessage;
const generative_ai_1 = require("@google/generative-ai");
/**
 * Google Gemini AI Integration
 * Handles all AI-powered features: workout analysis, suggestions, muscle balance
 */
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
if (!GEMINI_API_KEY) {
    console.warn("⚠️  GEMINI_API_KEY not set. AI features will not work.");
}
let genAI = null;
/**
 * Initialize Gemini client
 */
function initGeminiClient() {
    if (!genAI) {
        if (!GEMINI_API_KEY) {
            throw new Error("GEMINI_API_KEY is required for AI features");
        }
        genAI = new generative_ai_1.GoogleGenerativeAI(GEMINI_API_KEY);
    }
    return genAI;
}
/**
 * Analyze workout plan
 * Checks for muscle balance, exercise selection, rest day placement
 */
async function analyzeWorkoutPlan(plan) {
    try {
        const genAI = initGeminiClient();
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const prompt = `Analyze this 7-day workout plan and provide feedback:

Plan Name: ${plan.name}
Total Days: ${plan.totalDays}
Rest Days: ${JSON.stringify(plan.restDays)}

Workout Days:
${JSON.stringify(plan.workoutDays, null, 2)}

Provide analysis in JSON format:
{
  "overall": "good" | "needs_improvement" | "excellent",
  "strengths": ["strength1", "strength2"],
  "weaknesses": ["weakness1", "weakness2"],
  "suggestions": ["suggestion1", "suggestion2"],
  "muscleDistribution": {"chest": 20, "back": 25, "legs": 30, ...}
}

Focus on:
- Muscle balance across the week
- Exercise selection appropriateness
- Rest day placement
- Overtraining risks
- Progression opportunities`;
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        // Parse JSON from response
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            return JSON.parse(jsonMatch[0]);
        }
        // Fallback if JSON parsing fails
        return {
            overall: "good",
            strengths: ["Well-structured plan"],
            weaknesses: [],
            suggestions: ["Continue following the plan"],
            muscleDistribution: {},
        };
    }
    catch (error) {
        console.error("Error analyzing workout plan:", error);
        // Return safe fallback
        return {
            overall: "good",
            strengths: ["Plan structure looks good"],
            weaknesses: [],
            suggestions: ["Continue with your plan"],
            muscleDistribution: {},
        };
    }
}
/**
 * Analyze workout performance
 * Compares with previous sessions and provides feedback
 */
async function analyzeWorkoutPerformance(workoutLog, history) {
    try {
        const genAI = initGeminiClient();
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const prompt = `Analyze this workout performance:

Workout: ${workoutLog.dayName}
Duration: ${workoutLog.duration} minutes
Total Volume: ${workoutLog.totalVolume}
Total Sets: ${workoutLog.totalSets}
Mood: ${workoutLog.mood || "N/A"}
Energy Level: ${workoutLog.energyLevel || "N/A"}

Exercises:
${JSON.stringify(workoutLog.exerciseLogs, null, 2)}

Previous Workouts (last 3):
${JSON.stringify(history.slice(0, 3), null, 2)}

Provide analysis in JSON format:
{
  "title": "Motivational title",
  "content": "Detailed feedback paragraph",
  "recommendations": ["tip1", "tip2"],
  "progressScore": 75,
  "weakPoints": ["area1", "area2"],
  "strengths": ["strength1", "strength2"]
}

Focus on:
- Progress compared to previous sessions
- Areas of improvement
- What went well
- Actionable tips for next session`;
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            return JSON.parse(jsonMatch[0]);
        }
        // Fallback
        return {
            title: "Great Workout!",
            content: "You completed your workout successfully. Keep up the consistency!",
            recommendations: ["Maintain your current pace", "Focus on proper form"],
            progressScore: 70,
            weakPoints: [],
            strengths: ["Consistency", "Volume"],
        };
    }
    catch (error) {
        console.error("Error analyzing workout performance:", error);
        return {
            title: "Workout Completed",
            content: "You completed your workout. Keep pushing forward!",
            recommendations: ["Stay consistent", "Track your progress"],
            progressScore: 65,
            weakPoints: [],
            strengths: ["Completion"],
        };
    }
}
/**
 * Suggest exercises based on muscle group and equipment
 */
async function suggestExercises(muscleGroup, equipment, difficulty = "intermediate") {
    try {
        const genAI = initGeminiClient();
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const prompt = `Suggest 5 exercises for:
- Muscle Group: ${muscleGroup}
- Available Equipment: ${equipment.join(", ")}
- Difficulty Level: ${difficulty}

Provide in JSON format:
[
  {
    "name": "Exercise Name",
    "description": "Brief description",
    "tips": ["tip1", "tip2"]
  }
]`;
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        const jsonMatch = text.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
            return JSON.parse(jsonMatch[0]);
        }
        // Fallback suggestions
        return [
            {
                name: "Standard Exercise",
                description: "A good exercise for this muscle group",
                tips: ["Focus on form", "Control the movement"],
            },
        ];
    }
    catch (error) {
        console.error("Error suggesting exercises:", error);
        return [];
    }
}
/**
 * Calculate muscle balance from workout logs
 * Analyzes last 30 days and provides balance insights
 */
async function calculateMuscleBalance(workoutLogs) {
    try {
        const genAI = initGeminiClient();
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        // Calculate volume per muscle group
        const muscleVolume = {};
        workoutLogs.forEach((log) => {
            log.exerciseLogs?.forEach((exercise) => {
                const volume = (exercise.sets || 0) * (exercise.weight || 0) * (Array.isArray(exercise.reps) ? exercise.reps.reduce((a, b) => a + b, 0) : exercise.reps || 0);
                const muscleGroup = exercise.muscleGroup.toLowerCase();
                muscleVolume[muscleGroup] = (muscleVolume[muscleGroup] || 0) + volume;
            });
        });
        const prompt = `Analyze muscle balance from workout data:

Muscle Volume (last 30 days):
${JSON.stringify(muscleVolume, null, 2)}

Provide analysis in JSON format:
{
  "muscleBalance": {"chest": 85, "back": 60, "legs": 45, ...},
  "weakMuscles": ["muscle1", "muscle2"],
  "strongMuscles": ["muscle1", "muscle2"],
  "recommendations": ["rec1", "rec2"]
}

Normalize balance to 0-100 scale where 100 is the strongest muscle group.`;
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            return JSON.parse(jsonMatch[0]);
        }
        // Fallback calculation
        const volumes = Object.values(muscleVolume);
        const maxVolume = volumes.length > 0 ? Math.max(...volumes) : 0;
        const normalized = {};
        Object.keys(muscleVolume).forEach((muscle) => {
            normalized[muscle] = maxVolume > 0 ? ((muscleVolume[muscle] || 0) / maxVolume) * 100 : 0;
        });
        return {
            muscleBalance: normalized,
            weakMuscles: [],
            strongMuscles: [],
            recommendations: ["Continue balanced training"],
        };
    }
    catch (error) {
        console.error("Error calculating muscle balance:", error);
        return {
            muscleBalance: {},
            weakMuscles: [],
            strongMuscles: [],
            recommendations: ["Track more workouts for better analysis"],
        };
    }
}
/**
 * Generate motivational message
 */
async function generateMotivationalMessage(context) {
    try {
        const genAI = initGeminiClient();
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const prompt = `Generate a short, motivational message (1-2 sentences) for a fitness app user. Context: ${context}`;
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    }
    catch (error) {
        console.error("Error generating motivational message:", error);
        return "Keep pushing forward! You've got this! 💪";
    }
}
//# sourceMappingURL=gemini.js.map