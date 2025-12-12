import { Request, Response } from 'express';
import catchAsync from '../../common/catchAsync';
import { ExerciseSetService } from './exercise-set.service';
import { sendSuccess } from '../../../lib/utils/response';

/**
 * Add a single exercise set to a session
 */
const addSet = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { sessionId } = req.params;
  if(!sessionId) return sendSuccess(res, null, 'Session ID is required', 400);
  const result = await ExerciseSetService.addSet(sessionId, userId, req.body);
  sendSuccess(res, result, 'Set added successfully', 201);
});

/**
 * Add multiple sets for an exercise (bulk)
 */
const addBulkSets = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { sessionId } = req.params;
  if(!sessionId) return sendSuccess(res, null, 'Session ID is required', 400);
  const result = await ExerciseSetService.addBulkSets(sessionId, userId, req.body);
  sendSuccess(res, result, 'Sets added successfully', 201);
});

/**
 * Get all sets for a session
 */
const getSessionSets = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { sessionId } = req.params;
    if(!sessionId) return sendSuccess(res, null, 'Session ID is required', 400);

  const result = await ExerciseSetService.getSessionSets(sessionId, userId);
  sendSuccess(res, result);
});

/**
 * Get sets grouped by exercise for a session
 */
const getSessionSetsGrouped = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { sessionId } = req.params;
    if(!sessionId) return sendSuccess(res, null, 'Session ID is required', 400);
  const result = await ExerciseSetService.getSessionSetsGrouped(sessionId, userId);
  sendSuccess(res, result);
});

/**
 * Get a specific set
 */
const getSet = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { setId } = req.params;
      if(!setId) return sendSuccess(res, null, 'Session ID is required', 400);

  const result = await ExerciseSetService.getSet(setId, userId);
  sendSuccess(res, result);
});

/**
 * Update an exercise set
 */
const updateSet = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { setId } = req.params;
  
  
    if(!setId) return sendSuccess(res, null, 'Session ID is required', 400);

  const result = await ExerciseSetService.updateSet(setId, userId, req.body);
  sendSuccess(res, result, 'Set updated successfully');
});

/**
 * Delete an exercise set
 */
const deleteSet = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { setId } = req.params;
      if(!setId) return sendSuccess(res, null, 'Session ID is required', 400);

  const result = await ExerciseSetService.deleteSet(setId, userId);
  sendSuccess(res, result, result.message);
});

/**
 * Get exercise history for a specific exercise
 */
const getExerciseHistory = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { exerciseName } = req.params;
  if(!exerciseName) return sendSuccess(res, null, 'Exercise name is required', 400);
  const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
  const result = await ExerciseSetService.getExerciseHistory(userId, exerciseName, limit);
  sendSuccess(res, result);
});

/**
 * Get personal records for user
 */
const getPersonalRecords = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const result = await ExerciseSetService.getPersonalRecords(userId);
  sendSuccess(res, result);
});

export const ExerciseSetController = {
  addSet,
  addBulkSets,
  getSessionSets,
  getSessionSetsGrouped,
  getSet,
  updateSet,
  deleteSet,
  getExerciseHistory,
  getPersonalRecords,
};




