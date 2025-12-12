import { Request, Response } from 'express';
/**
 * Handle normal chat conversation
 */
export declare const chat: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
/**
 * Get user chat history (last 30 days)
 */
export declare const getChatHistory: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
export declare const getTodayHistory: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
/**
 * Generate workout plan
 */
export declare const generateWorkoutPlan: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
/**
 * Delete a specific chat message
 */
export declare const deleteChatMessage: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
/**
 * Delete all chat history
 */
export declare const deleteAllChatHistory: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
export declare const getPreWorkoutSuggestion: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
export declare const getPostWorkoutSuggestion: (req: Request, res: Response, next: import("express").NextFunction) => Promise<void>;
//# sourceMappingURL=ai-coach.controller.d.ts.map