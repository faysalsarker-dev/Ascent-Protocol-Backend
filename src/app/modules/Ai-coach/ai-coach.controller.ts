import { Request, Response } from 'express';

import * as chatService from './ai-coach.service';
import catchAsync from '../../common/catchAsync';
import { sendError, sendSuccess } from '../../../lib/utils/response';

/**
 * Handle normal chat conversation
 */
export const chat = catchAsync(async (req: Request, res: Response) => {
  const { message } = req.body;
  const userId =  "71998a0d-0d9d-4156-ac68-38d97818c74e" 
  //   req.user.userId;

  if (!message || typeof message !== 'string' || message.trim().length === 0) {
    return sendError(res, 'VALIDATION_ERROR', 'Message is required', 400);
  }

  const response = await chatService.handleChatConversation(userId, message.trim());

  sendSuccess(
    res,
    response,
    'Message sent successfully',
    201
  );
});

/**
 * Get user chat history (last 30 days)
 */
export const getChatHistory = catchAsync(async (req: Request, res: Response) => {
  // const userId = req.user.userId;
    const userId =  "71998a0d-0d9d-4156-ac68-38d97818c74e" 

  const { messageType } = req.query;

  const history = await chatService.getUserChatHistory(
    userId,
    messageType as string | undefined
  );

  sendSuccess(
    res,
    history,
    'Chat history retrieved successfully',
    200,
    {
      count: history.length,
      dateRange: '30 days',
    }
  );
});

/**
 * Generate workout plan
 */
export const generateWorkoutPlan = catchAsync(async (req: Request, res: Response) => {
  const { userInput } = req.body;
  const userId = req.user.userId;

  if (!userInput || typeof userInput !== 'string' || userInput.trim().length === 0) {
    return sendError(
      res,
      'VALIDATION_ERROR',
      'User input is required for workout plan generation',
      400
    );
  }

  const plan = await chatService.generateWorkoutPlan(userId, userInput.trim());

  sendSuccess(
    res,
    plan,
    'Workout plan generated successfully',
    201
  );
});

/**
 * Delete a specific chat message
 */

export const deleteChatMessage = catchAsync(async (req: Request, res: Response) => {
  const { messageId } = req.params;
  const userId = req.user.userId;

  if (!messageId) {
    return sendError(
      res,
      'NOT_FOUND',
      'Message id not found',
      404
    );
  }

  try {
    await chatService.deleteChatMessage(messageId as string, userId);

    return sendSuccess(
      res,
      null,
      'Message deleted successfully',
      200
    );
  } catch (error) {
    if (error instanceof Error && error.message === 'Message not found or unauthorized') {
      return sendError(
        res,
        'NOT_FOUND',
        'Message not found or you do not have permission to delete it',
        404
      );
    }
    throw error;
  }
});


/**
 * Delete all chat history
 */
export const deleteAllChatHistory = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user.userId;
  const { messageType } = req.query;

  const result = await chatService.deleteAllChatHistory(
    userId,
    messageType as string | undefined
  );

  sendSuccess(
    res,
    { deletedCount: result.count },
    `${result.count} message(s) deleted successfully`,
    200
  );
});