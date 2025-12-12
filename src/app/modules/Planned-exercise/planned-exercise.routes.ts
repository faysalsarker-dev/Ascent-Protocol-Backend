import { Router } from 'express';
import { PlannedExerciseController } from './planned-exercise.controller';
import { authMiddleware } from '../../../lib/middleware/auth';

const router = Router();

router.use(authMiddleware());

/**
 * POST /api/planned-exercises/day/:dayId
 * Add exercise to a workout day
 */
router.post('/day/:dayId', PlannedExerciseController.addExercise);

/**
 * GET /api/planned-exercises/day/:dayId
 * Get all exercises for a workout day
 */
router.get('/day/:dayId', PlannedExerciseController.getDayExercises);

/**
 * PUT /api/planned-exercises/:exerciseId
 * Update an exercise
 */
router.put('/:exerciseId', PlannedExerciseController.updateExercise);

/**
 * DELETE /api/planned-exercises/:exerciseId
 * Delete an exercise
 */
router.delete('/:exerciseId', PlannedExerciseController.deleteExercise);

/**
 * POST /api/planned-exercises/day/:dayId/reorder
 * Reorder exercises within a day
 */
router.post('/day/:dayId/reorder', PlannedExerciseController.reorderExercises);

/**
 * POST /api/planned-exercises/:exerciseId/duplicate
 * Duplicate an exercise
 */
router.post('/:exerciseId/duplicate', PlannedExerciseController.duplicateExercise);

export default router;




