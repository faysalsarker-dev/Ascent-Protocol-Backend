import { Request, Response } from 'express';
import catchAsync from '../../common/catchAsync';
import { WorkoutPlanService } from './workout-plan.service';
import { sendSuccess } from '../../../lib/utils/response';

/**
 * Create a new weekly workout plan
 */
const createPlan = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user.userId;
  const result = await WorkoutPlanService.createWeeklyPlan(userId, req.body);
  sendSuccess(res, result, 'Workout plan created successfully', 201);
});

/**
 * Get all workout plans for user
 */
const getUserPlans = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const result = await WorkoutPlanService.getUserPlans(userId);
  sendSuccess(res, result);
});

/**
 * Get active workout plan
 */
const getActivePlan = catchAsync(async (req: Request, res: Response) => {
  // const userId = req.user!.userId;
  console.log('hitt');
  // const result = await WorkoutPlanService.getActivePlan(userId);
  sendSuccess(res, null);
});

/**
 * Get specific plan by ID
 */
const getPlanById = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { planId } = req.params;
  if(!planId) return sendSuccess(res, null, 'Plan ID is required', 400);
  const result = await WorkoutPlanService.getPlanById(planId, userId);
  sendSuccess(res, result);
});

/**
 * Update a workout plan
 */
const updatePlan = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { planId } = req.params;
  if(!planId) return sendSuccess(res, null, 'Plan ID is required', 400);  
  const result = await WorkoutPlanService.updatePlan(planId, userId, req.body);
  sendSuccess(res, result, 'Plan updated successfully');
});

/**
 * Activate a specific plan
 */
const activatePlan = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.id;
  const { planId } = req.params;
  if(!planId) return sendSuccess(res, null, 'Plan ID is required', 400);
  const result = await WorkoutPlanService.activatePlan(planId, userId);
  sendSuccess(res, result, 'Plan activated successfully');
});

/**
 * Delete a workout plan
 */
const deletePlan = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { planId } = req.params;
    if(!planId) return sendSuccess(res, null, 'Plan ID is required', 400);  

  const result = await WorkoutPlanService.deletePlan(planId, userId);
  sendSuccess(res, result, result.message);
});

export const WorkoutPlanController = {
  createPlan,
  getUserPlans,
  getActivePlan,
  getPlanById,
  updatePlan,
  activatePlan,
  deletePlan,
};




