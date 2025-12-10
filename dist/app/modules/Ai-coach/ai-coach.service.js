"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createChatMessage = createChatMessage;
exports.handleChatConversation = handleChatConversation;
exports.getUserChatHistory = getUserChatHistory;
exports.generateWorkoutPlan = generateWorkoutPlan;
exports.deleteChatMessage = deleteChatMessage;
exports.deleteAllChatHistory = deleteAllChatHistory;
const prisma_1 = require("../../common/prisma");
const gemini_config_1 = require("../../config/gemini.config");
/**
 * Create a new chat message
 */
async function createChatMessage(data) {
    return await prisma_1.prisma.chatMessage.create({
        data,
    });
}
/**
 * Handle normal conversation
 */
async function handleChatConversation(userId, userMessage) {
    // Save user message
    await createChatMessage({
        userId,
        role: 'user',
        content: userMessage,
        messageType: 'chat',
    });
    // Get recent conversation history for context (last 10 messages)
    const recentMessages = await prisma_1.prisma.chatMessage.findMany({
        where: {
            userId,
            messageType: 'chat',
        },
        orderBy: { createdAt: 'desc' },
        take: 10,
    });
    // Build context from recent messages (reverse to chronological order)
    const context = recentMessages
        .reverse()
        .map(msg => `${msg.role}: ${msg.content}`)
        .join('\n');
    // Generate AI response with context
    const aiResponse = await (0, gemini_config_1.systeamAi)(`Previous conversation:\n${context}\n\nUser: ${userMessage}`, 'gemini-2.5-flash', {
        systemInstruction: 'You are a helpful fitness and health AI assistant. Provide concise, expert advice.',
        temperature: 0.7,
        maxOutputTokens: 1024,
    });
    // Save AI response
    const assistantMessage = await createChatMessage({
        userId,
        role: 'assistant',
        content: aiResponse,
        messageType: 'chat',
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
    const workoutPlan = await (0, gemini_config_1.systeamAi)(`${context}Create a detailed workout plan based on: ${userInput}`, 'gemini-2.5-flash', {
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
//# sourceMappingURL=ai-coach.service.js.map