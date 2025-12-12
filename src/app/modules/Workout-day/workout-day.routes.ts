import { Router } from 'express';
import { WorkoutDayController } from './workout-day.controller';
import { authMiddleware } from '../../../lib/middleware/auth';

const router = Router();

router.use(authMiddleware());

/**
 * POST /api/workout-days/plan/:planId
 * Add a new workout day to a plan
 */
router.post('/plan/:planId', WorkoutDayController.addWorkoutDay);

/**
 * GET /api/workout-days/plan/:planId
 * Get all days for a plan
 */
router.get('/plan/:planId', WorkoutDayController.getPlanDays);

/**
 * GET /api/workout-days/today
 * Get today's workout
 */
router.get('/today', WorkoutDayController.getTodayWorkout);

/**
 * GET /api/workout-days/:dayId
 * Get a specific workout day
 */
router.get('/:dayId', WorkoutDayController.getWorkoutDay);

/**
 * PUT /api/workout-days/:dayId
 * Update a workout day
 */
router.put('/:dayId', WorkoutDayController.updateWorkoutDay);

/**
 * DELETE /api/workout-days/:dayId
 * Delete a workout day
 */
router.delete('/:dayId', WorkoutDayController.deleteWorkoutDay);

export default router;




