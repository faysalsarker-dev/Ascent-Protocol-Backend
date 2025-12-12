"use strict";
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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPostWorkoutSuggestion = exports.getPreWorkoutSuggestion = exports.deleteAllChatHistory = exports.deleteChatMessage = exports.generateWorkoutPlan = exports.getTodayHistory = exports.getChatHistory = exports.chat = void 0;
const chatService = __importStar(require("./ai-coach.service"));
const catchAsync_1 = __importDefault(require("../../common/catchAsync"));
const response_1 = require("../../../lib/utils/response");
/**
 * Handle normal chat conversation
 */
exports.chat = (0, catchAsync_1.default)(async (req, res) => {
    const { message } = req.body;
    const userId = req.user.userId;
    const { level, name } = req.user || {};
    console.log(message);
    if (!message || typeof message !== 'string' || message.trim().length === 0) {
        return (0, response_1.sendError)(res, 'VALIDATION_ERROR', 'Message is required', 400);
    }
    const response = await chatService.handleChatConversation(userId, message.trim(), { level, name });
    (0, response_1.sendSuccess)(res, response, 'Message sent successfully', 201);
});
/**
 * Get user chat history (last 30 days)
 */
exports.getChatHistory = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { messageType } = req.query;
    const history = await chatService.getUserChatDates(userId, messageType);
    (0, response_1.sendSuccess)(res, history, 'Chat history retrieved successfully', 200, {
        count: history.length,
        dateRange: '30 days',
    });
});
exports.getTodayHistory = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { messageType } = req.query;
    const history = await chatService.getTodaysMessages(userId, messageType);
    (0, response_1.sendSuccess)(res, history, 'Chat history retrieved successfully', 200);
});
/**
 * Generate workout plan
 */
exports.generateWorkoutPlan = (0, catchAsync_1.default)(async (req, res) => {
    const { userInput } = req.body;
    const userId = req.user.userId;
    if (!userInput || typeof userInput !== 'string' || userInput.trim().length === 0) {
        return (0, response_1.sendError)(res, 'VALIDATION_ERROR', 'User input is required for workout plan generation', 400);
    }
    const plan = await chatService.generateWorkoutPlan(userId, userInput.trim());
    (0, response_1.sendSuccess)(res, plan, 'Workout plan generated successfully', 201);
});
/**
 * Delete a specific chat message
 */
exports.deleteChatMessage = (0, catchAsync_1.default)(async (req, res) => {
    const { messageId } = req.params;
    const userId = req.user.userId;
    if (!messageId) {
        return (0, response_1.sendError)(res, 'NOT_FOUND', 'Message id not found', 404);
    }
    try {
        await chatService.deleteChatMessage(messageId, userId);
        return (0, response_1.sendSuccess)(res, null, 'Message deleted successfully', 200);
    }
    catch (error) {
        if (error instanceof Error && error.message === 'Message not found or unauthorized') {
            return (0, response_1.sendError)(res, 'NOT_FOUND', 'Message not found or you do not have permission to delete it', 404);
        }
        throw error;
    }
});
/**
 * Delete all chat history
 */
exports.deleteAllChatHistory = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { messageType } = req.query;
    const result = await chatService.deleteAllChatHistory(userId, messageType);
    (0, response_1.sendSuccess)(res, { deletedCount: result.count }, `${result.count} message(s) deleted successfully`, 200);
});
exports.getPreWorkoutSuggestion = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user?.userId;
    if (!userId) {
        return (0, response_1.sendError)(res, "401", "Unauthorized user");
    }
    const message = await chatService.handlePreWorkoutSuggestion(userId);
    return (0, response_1.sendSuccess)(res, {
        message: "Pre-workout suggestion generated successfully",
        data: message,
    });
});
exports.getPostWorkoutSuggestion = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user?.userId;
    if (!userId) {
        return (0, response_1.sendError)(res, "401", "Unauthorized user");
    }
    const message = await chatService.handlePostWorkoutSuggestion(userId);
    return (0, response_1.sendSuccess)(res, {
        message: "Post-workout suggestion generated successfully",
        data: message,
    });
});
//# sourceMappingURL=ai-coach.controller.js.map