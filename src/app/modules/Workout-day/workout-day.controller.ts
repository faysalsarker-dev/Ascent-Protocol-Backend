import { Request, Response } from 'express';
import catchAsync from '../../common/catchAsync';
import { WorkoutDayService } from './workout-day.service';
import { sendSuccess } from '../../../lib/utils/response';

/**
 * Add a new workout day to a plan
 */
const addWorkoutDay = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { planId } = req.params;
  if(!planId) return sendSuccess(res, null, 'Plan ID is required', 400);
  const result = await WorkoutDayService.addWorkoutDay(planId, userId, req.body);
  sendSuccess(res, result, 'Workout day added successfully', 201);
});

/**
 * Get all days for a plan
 */
const getPlanDays = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { planId } = req.params;
    if(!planId) return sendSuccess(res, null, 'Plan ID is required', 400);

  const result = await WorkoutDayService.getPlanDays(planId, userId);
  sendSuccess(res, result);
});

/**
 * Get a specific workout day
 */
const getWorkoutDay = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { dayId } = req.params;
  if(!dayId) return sendSuccess(res, null, 'Day ID is required', 400);
  const result = await WorkoutDayService.getWorkoutDay(dayId, userId);
  sendSuccess(res, result);
});

/**
 * Update a workout day
 */
const updateWorkoutDay = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { dayId } = req.params;
    if(!dayId) return sendSuccess(res, null, 'Day ID is required', 400);

  const result = await WorkoutDayService.updateWorkoutDay(dayId, userId, req.body);
  sendSuccess(res, result, 'Workout day updated successfully');
});

/**
 * Delete a workout day
 */
const deleteWorkoutDay = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { dayId } = req.params;
    if(!dayId) return sendSuccess(res, null, 'Day ID is required', 400);

  const result = await WorkoutDayService.deleteWorkoutDay(dayId, userId);
  sendSuccess(res, result, result.message);
});

/**
 * Get today's workout
 */
const getTodayWorkout = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const result = await WorkoutDayService.getTodayWorkout(userId);
  sendSuccess(res, result);
});

export const WorkoutDayController = {
  addWorkoutDay,
  getPlanDays,
  getWorkoutDay,
  updateWorkoutDay,
  deleteWorkoutDay,
  getTodayWorkout,
};




