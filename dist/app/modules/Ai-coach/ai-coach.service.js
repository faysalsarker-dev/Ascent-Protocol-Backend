"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createChatMessage = createChatMessage;
exports.handleChatConversation = handleChatConversation;
exports.getUserChatHistory = getUserChatHistory;
exports.getUserChatDates = getUserChatDates;
exports.getTodaysMessages = getTodaysMessages;
exports.generateWorkoutPlan = generateWorkoutPlan;
exports.deleteChatMessage = deleteChatMessage;
exports.deleteAllChatHistory = deleteAllChatHistory;
exports.handlePreWorkoutSuggestion = handlePreWorkoutSuggestion;
exports.handlePostWorkoutSuggestion = handlePostWorkoutSuggestion;
const prisma_1 = require("../../common/prisma");
const gemini_config_1 = require("../../config/gemini.config");
const generalChat_1 = require("./prompts/generalChat");
const postWorkoutPrompt_1 = require("./prompts/postWorkoutPrompt");
const preWorkoutPrompt_1 = require("./prompts/preWorkoutPrompt");
async function createChatMessage(data) {
    return await prisma_1.prisma.chatMessage.create({
        data,
    });
}
/**
 * Handle normal conversation
 */
async function handleChatConversation(userId, userMessage, user) {
    // Save user message
    await createChatMessage({
        userId,
        role: "user",
        content: userMessage,
        messageType: "chat",
    });
    // Fetch last 5 messages
    const recentMessages = await prisma_1.prisma.chatMessage.findMany({
        where: {
            userId,
            messageType: "chat",
        },
        orderBy: { createdAt: "desc" },
        take: 5,
    });
    // Build chat context
    const context = recentMessages
        .reverse()
        .map(msg => `${msg.role}: ${msg.content}`)
        .join("\n");
    // Build system prompt
    const systemPrompt = (0, generalChat_1.generalPrompt)(user);
    // Generate AI response using Gemini
    const aiResponse = await (0, gemini_config_1.systeamAi)(`Previous conversation:\n${context}\n\nUser: ${userMessage}`, {
        systemInstruction: systemPrompt,
        temperature: 0.7,
        maxOutputTokens: 1024,
    });
    // Save AI response
    const assistantMessage = await createChatMessage({
        userId,
        role: "assistant",
        content: aiResponse,
        messageType: "chat",
    });
    return assistantMessage;
}
/**
 * Get user chat history for the last 30 days
 */
async function getUserChatHistory(userId, messageType) {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    return await prisma_1.prisma.chatMessage.findMany({
        where: {
            userId,
            createdAt: {
                gte: thirtyDaysAgo,
            },
            ...(messageType && { messageType }),
        },
        orderBy: { createdAt: 'asc' },
    });
}
async function getUserChatDates(userId, messageType) {
    // Fetch only distinct dates of the last messages
    const dates = await prisma_1.prisma.chatMessage.groupBy({
        by: ["createdAt"],
        where: {
            userId,
            ...(messageType && { messageType }),
        },
        orderBy: { createdAt: "desc" },
        take: 100, // take enough to get 30 unique dates
    });
    // Format as "10 December 2025"
    const formattedDates = [];
    const seen = new Set();
    for (const d of dates) {
        const dateKey = d.createdAt.toLocaleDateString("en-US", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
        if (!seen.has(dateKey)) {
            formattedDates.push(dateKey);
            seen.add(dateKey);
        }
        if (formattedDates.length >= 30)
            break;
    }
    return formattedDates;
}
async function getTodaysMessages(userId, messageType) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    return await prisma_1.prisma.chatMessage.findMany({
        where: {
            userId,
            createdAt: {
                gte: today,
                lt: tomorrow,
            },
            ...(messageType && { messageType }),
        },
        orderBy: { createdAt: "asc" },
    });
}
/**
 * Generate workout plan for user
 */
async function generateWorkoutPlan(userId, userInput) {
    // Save user request
    await createChatMessage({
        userId,
        role: 'user',
        content: userInput,
        messageType: 'plan_review',
    });
    // Get user's previous workout plans for context
    const previousPlans = await prisma_1.prisma.chatMessage.findMany({
        where: {
            userId,
            messageType: 'plan_review',
        },
        orderBy: { createdAt: 'desc' },
        take: 5,
    });
    const context = previousPlans.length > 0
        ? `Previous plans context:\n${previousPlans.map(p => p.content).join('\n\n')}\n\n`
        : '';
    // Generate workout plan
    const workoutPlan = await (0, gemini_config_1.systeamAi)(`${context}Create a detailed workout plan based on: ${userInput}`, {
        systemInstruction: `You are an expert fitness trainer. Create detailed, personalized workout plans.
Include:
- Warm-up exercises
- Main workout routine with sets, reps, and rest periods
- Cool-down exercises
- Safety tips and form guidance
- Progressive overload recommendations`,
        temperature: 0.8,
        maxOutputTokens: 2048,
    });
    // Save generated plan
    const planMessage = await createChatMessage({
        userId,
        role: 'assistant',
        content: workoutPlan,
        messageType: 'plan_review',
    });
    return planMessage;
}
/**
 * Delete a chat message
 */
async function deleteChatMessage(messageId, userId) {
    // Verify ownership before deletion
    const message = await prisma_1.prisma.chatMessage.findFirst({
        where: {
            id: messageId,
            userId,
        },
    });
    if (!message) {
        throw new Error('Message not found or unauthorized');
    }
    return await prisma_1.prisma.chatMessage.delete({
        where: { id: messageId },
    });
}
/**
 * Delete all chat history for a user
 */
async function deleteAllChatHistory(userId, messageType) {
    return await prisma_1.prisma.chatMessage.deleteMany({
        where: {
            userId,
            ...(messageType && { messageType }),
        },
    });
}
async function handlePreWorkoutSuggestion(userId) {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const existing = await prisma_1.prisma.chatMessage.findFirst({
        where: {
            userId,
            messageType: "pre_workout",
            createdAt: { gte: todayStart },
        },
    });
    if (existing) {
        return existing;
    }
    const user = await prisma_1.prisma.user.findUnique({
        where: { id: userId },
        include: {
            workoutSessions: {
                orderBy: { sessionDate: "desc" },
                take: 30,
                include: { exerciseSets: true },
            },
            weeklyPlans: {
                where: { isActive: true },
                include: {
                    workoutDays: {
                        include: {
                            exercises: true,
                        },
                    },
                },
            },
        },
    });
    if (!user)
        throw new Error("User not found");
    const activePlan = user.weeklyPlans[0] ?? null;
    const today = new Date();
    const jsDay = today.getDay();
    const prismaDay = jsDay === 0 ? 7 : jsDay;
    const todaysWorkout = activePlan?.workoutDays.find((d) => d.dayOfWeek === prismaDay) || null;
    const prompt = (0, preWorkoutPrompt_1.preWorkoutPrompt)({
        name: user.name,
        level: user.level,
        weight: user.weight,
        height: user.height,
        gender: user.gender,
        currentGoal: user.currentGoal,
    }, activePlan, user.workoutSessions, todaysWorkout);
    // -------- 5. AI Call --------
    const aiResponse = await (0, gemini_config_1.systeamAi)(prompt, {
        systemInstruction: "You are the Solo-Leveling Training System.",
        temperature: 0.65,
        maxOutputTokens: 512,
    });
    // -------- 6. Save AI response --------
    const saved = await createChatMessage({
        userId,
        role: "assistant",
        content: aiResponse,
        messageType: "pre_workout",
    });
    return saved;
}
async function handlePostWorkoutSuggestion(userId) {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayEnd = new Date();
    todayEnd.setHours(23, 59, 59, 999);
    // -------- Prevent multiple post-workout messages today --------
    const existing = await prisma_1.prisma.chatMessage.findFirst({
        where: {
            userId,
            messageType: "post_workout",
            createdAt: { gte: todayStart, lte: todayEnd },
        },
    });
    if (existing)
        return existing;
    // -------- Fetch user + last 30 sessions --------
    const user = await prisma_1.prisma.user.findUnique({
        where: { id: userId },
        include: {
            workoutSessions: {
                orderBy: { sessionDate: "desc" },
                take: 30,
                include: { exerciseSets: true },
            },
        },
    });
    if (!user)
        throw new Error("User not found");
    // -------- Get today's session --------
    const todaysSession = await prisma_1.prisma.workoutSession.findFirst({
        where: {
            userId,
            sessionDate: { gte: todayStart, lte: todayEnd },
        },
        include: { exerciseSets: true, workoutDay: { include: { exercises: true } } },
        orderBy: { startedAt: "desc" },
    });
    if (!todaysSession)
        throw new Error("No workout session found for today");
    const plannedExercises = todaysSession.workoutDay?.exercises || [];
    // -------- Build prompt --------
    const prompt = (0, postWorkoutPrompt_1.postWorkoutPrompt)(user, todaysSession, plannedExercises, user.workoutSessions);
    // -------- Call AI --------
    const aiResponse = await (0, gemini_config_1.systeamAi)(prompt, {
        systemInstruction: "You are the Solo-Leveling Training System.",
        temperature: 0.65,
        maxOutputTokens: 512,
    });
    // -------- Save AI message --------
    const saved = await createChatMessage({
        userId,
        role: "assistant",
        content: aiResponse,
        messageType: "post_workout",
    });
    return saved;
}
//# sourceMappingURL=ai-coach.service.js.map