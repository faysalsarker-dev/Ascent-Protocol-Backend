import { Router } from 'express';
import * as chatController from './ai-coach.controller';
import { authMiddleware } from '../../../lib/middleware/auth';

const router = Router();

// Apply authentication to all routes
router.use(authMiddleware());

// Chat routes
router.post('/chat', chatController.chat);
router.get('/history', chatController.getChatHistory);
router.get('/today', chatController.getTodayHistory);
router.post('/workout-plan', chatController.generateWorkoutPlan);
router.get("/pre-workout", chatController.getPreWorkoutSuggestion);
router.post("/post-workout", chatController.getPostWorkoutSuggestion)
router.delete('/message/:messageId', chatController.deleteChatMessage);
router.delete('/history', chatController.deleteAllChatHistory);

export default router;