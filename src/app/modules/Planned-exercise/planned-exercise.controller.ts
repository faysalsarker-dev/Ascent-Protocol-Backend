import { Request, Response } from 'express';
import catchAsync from '../../common/catchAsync';
import { PlannedExerciseService } from './planned-exercise.service';
import { sendSuccess } from '../../../lib/utils/response';

/**
 * Add exercise to a workout day
 */
const addExercise = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { dayId } = req.params;
  if(!dayId) return sendSuccess(res, null, 'Day ID is required', 400);
  const result = await PlannedExerciseService.addExercise(dayId, userId, req.body);
  sendSuccess(res, result, 'Exercise added successfully', 201);
});

/**
 * Get all exercises for a workout day
 */
const getDayExercises = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { dayId } = req.params;
  if(!dayId) return sendSuccess(res, null, 'Day ID is required', 400);
  const result = await PlannedExerciseService.getDayExercises(dayId, userId);
  sendSuccess(res, result);
});

/**
 * Update an exercise
 */
const updateExercise = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { exerciseId } = req.params;
    if(!exerciseId) return sendSuccess(res, null, 'Exercise ID is required', 400);

  const result = await PlannedExerciseService.updateExercise(exerciseId, userId, req.body);
  sendSuccess(res, result, 'Exercise updated successfully');
});

/**
 * Delete an exercise
 */
const deleteExercise = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { exerciseId } = req.params;
    if(!exerciseId) return sendSuccess(res, null, 'Exercise ID is required', 400);

  const result = await PlannedExerciseService.deleteExercise(exerciseId, userId);
  sendSuccess(res, result, result.message);
});

/**
 * Reorder exercises within a day
 */
const reorderExercises = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { dayId } = req.params;
    if(!dayId) return sendSuccess(res, null, 'Day ID is required', 400);

  const result = await PlannedExerciseService.reorderExercises(dayId, userId, req.body);
  sendSuccess(res, result, result.message);
});

/**
 * Duplicate an exercise
 */
const duplicateExercise = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { exerciseId } = req.params;
  
if(!exerciseId) return sendSuccess(res, null, 'Exercise ID is required', 400);
  const result = await PlannedExerciseService.duplicateExercise(exerciseId, userId);
  sendSuccess(res, result, 'Exercise duplicated successfully');
});

export const PlannedExerciseController = {
  addExercise,
  getDayExercises,
  updateExercise,
  deleteExercise,
  reorderExercises,
  duplicateExercise,
};




