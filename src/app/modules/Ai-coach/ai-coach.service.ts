import { prisma } from "../../common/prisma";
import { systeamAi } from "../../config/gemini.config";


interface ChatMessageInput {
  userId: string;
  role: 'user' | 'assistant';
  content: string;
  messageType: 'chat' | 'pre_workout' | 'post_workout' | 'plan_review';
}

/**
 * Create a new chat message
 */
export async function createChatMessage(data: ChatMessageInput) {
  return await prisma.chatMessage.create({
    data,
  });
}

/**
 * Handle normal conversation
 */
export async function handleChatConversation(userId: string, userMessage: string) {
  // Save user message
  await createChatMessage({
    userId,
    role: 'user',
    content: userMessage,
    messageType: 'chat',
  });

  // Get recent conversation history for context (last 10 messages)
  const recentMessages = await prisma.chatMessage.findMany({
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
  const aiResponse = await systeamAi(
    `Previous conversation:\n${context}\n\nUser: ${userMessage}`,
    'gemini-2.5-flash',
    {
      systemInstruction: 'You are a helpful fitness and health AI assistant. Provide concise, expert advice.',
      temperature: 0.7,
      maxOutputTokens: 1024,
    }
  );

  // Save AI response
  const assistantMessage = await createChatMessage({
    userId,
    role: 'assistant',
    content: aiResponse as string,
    messageType: 'chat',
  });

  return assistantMessage;
}

/**
 * Get user chat history for the last 30 days
 */
export async function getUserChatHistory(userId: string, messageType?: string) {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  return await prisma.chatMessage.findMany({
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
export async function generateWorkoutPlan(userId: string, userInput: string) {
  // Save user request
  await createChatMessage({
    userId,
    role: 'user',
    content: userInput,
    messageType: 'plan_review',
  });

  // Get user's previous workout plans for context
  const previousPlans = await prisma.chatMessage.findMany({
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
  const workoutPlan = await systeamAi(
    `${context}Create a detailed workout plan based on: ${userInput}`,
    'gemini-2.5-flash',
    {
      systemInstruction: `You are an expert fitness trainer. Create detailed, personalized workout plans.
Include:
- Warm-up exercises
- Main workout routine with sets, reps, and rest periods
- Cool-down exercises
- Safety tips and form guidance
- Progressive overload recommendations`,
      temperature: 0.8,
      maxOutputTokens: 2048,
    }
  );

  // Save generated plan
  const planMessage = await createChatMessage({
    userId,
    role: 'assistant',
    content: workoutPlan as string,
    messageType: 'plan_review',
  });

  return planMessage;
}

/**
 * Delete a chat message
 */
export async function deleteChatMessage(messageId: string, userId: string) {
  // Verify ownership before deletion
  const message = await prisma.chatMessage.findFirst({
    where: {
      id: messageId,
      userId,
    },
  });

  if (!message) {
    throw new Error('Message not found or unauthorized');
  }

  return await prisma.chatMessage.delete({
    where: { id: messageId },
  });
}

/**
 * Delete all chat history for a user
 */
export async function deleteAllChatHistory(userId: string, messageType?: string) {
  return await prisma.chatMessage.deleteMany({
    where: {
      userId,
      ...(messageType && { messageType }),
    },
  });
}