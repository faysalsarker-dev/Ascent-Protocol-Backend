import { Router } from 'express';
import { WorkoutPlanController } from './workout-plan.controller';
import { authMiddleware } from '../../../lib/middleware/auth';

const router = Router();

router.use(authMiddleware());

/**
 * POST /api/workout-plans
 * Create a new weekly workout plan
 */
router.post('/',authMiddleware(), WorkoutPlanController.createPlan);

/**
 * GET /api/workout-plans
 * Get all workout plans for user
 */
router.get('/', WorkoutPlanController.getUserPlans);

/**
 * GET /api/workout-plans/active
 * Get active workout plan
 */
router.get('/active', WorkoutPlanController.getActivePlan);

/**
 * GET /api/workout-plans/:planId
 * Get specific plan by ID
 */
router.get('/:planId', WorkoutPlanController.getPlanById);

/**
 * PUT /api/workout-plans/:planId
 * Update a workout plan
 */
router.put('/:planId', WorkoutPlanController.updatePlan);

/**
 * PATCH /api/workout-plans/:planId/activate
 * Activate a specific plan
 */
router.patch('/:planId/activate', WorkoutPlanController.activatePlan);

/**
 * DELETE /api/workout-plans/:planId
 * Delete a workout plan
 */
router.delete('/:planId', WorkoutPlanController.deletePlan);

export default router;




