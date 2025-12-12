interface ChatMessageInput {
    userId: string;
    role: 'user' | 'assistant';
    content: string;
    messageType: 'chat' | 'pre_workout' | 'post_workout' | 'plan_review';
}
export declare function createChatMessage(data: ChatMessageInput): Promise<{
    id: string;
    role: string;
    createdAt: Date;
    userId: string;
    content: string;
    messageType: string;
}>;
/**
 * Handle normal conversation
 */
export declare function handleChatConversation(userId: string, userMessage: string, user: {
    level: number;
    name: string;
}): Promise<{
    id: string;
    role: string;
    createdAt: Date;
    userId: string;
    content: string;
    messageType: string;
}>;
/**
 * Get user chat history for the last 30 days
 */
export declare function getUserChatHistory(userId: string, messageType?: string): Promise<{
    id: string;
    role: string;
    createdAt: Date;
    userId: string;
    content: string;
    messageType: string;
}[]>;
export declare function getUserChatDates(userId: string, messageType?: string): Promise<string[]>;
export declare function getTodaysMessages(userId: string, messageType?: string): Promise<{
    id: string;
    role: string;
    createdAt: Date;
    userId: string;
    content: string;
    messageType: string;
}[]>;
/**
 * Generate workout plan for user
 */
export declare function generateWorkoutPlan(userId: string, userInput: string): Promise<{
    id: string;
    role: string;
    createdAt: Date;
    userId: string;
    content: string;
    messageType: string;
}>;
/**
 * Delete a chat message
 */
export declare function deleteChatMessage(messageId: string, userId: string): Promise<{
    id: string;
    role: string;
    createdAt: Date;
    userId: string;
    content: string;
    messageType: string;
}>;
/**
 * Delete all chat history for a user
 */
export declare function deleteAllChatHistory(userId: string, messageType?: string): Promise<import("@prisma/client").Prisma.BatchPayload>;
export declare function handlePreWorkoutSuggestion(userId: string): Promise<{
    id: string;
    role: string;
    createdAt: Date;
    userId: string;
    content: string;
    messageType: string;
}>;
export declare function handlePostWorkoutSuggestion(userId: string): Promise<{
    id: string;
    role: string;
    createdAt: Date;
    userId: string;
    content: string;
    messageType: string;
}>;
export {};
//# sourceMappingURL=ai-coach.service.d.ts.map