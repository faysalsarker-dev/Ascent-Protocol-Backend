import { Router } from 'express';
import { ExerciseSetController } from './exercise-set.controller';
import { authMiddleware } from '../../../lib/middleware/auth';

const router = Router();

router.use(authMiddleware());

/**
 * POST /api/exercise-sets/session/:sessionId
 * Add a single exercise set to a session
 */
router.post('/session/:sessionId', ExerciseSetController.addSet);

/**
 * POST /api/exercise-sets/session/:sessionId/bulk
 * Add multiple sets for an exercise (bulk)
 */
router.post('/session/:sessionId/bulk', ExerciseSetController.addBulkSets);

/**
 * GET /api/exercise-sets/session/:sessionId
 * Get all sets for a session
 */
router.get('/session/:sessionId', ExerciseSetController.getSessionSets);

/**
 * GET /api/exercise-sets/session/:sessionId/grouped
 * Get sets grouped by exercise for a session
 */
router.get('/session/:sessionId/grouped', ExerciseSetController.getSessionSetsGrouped);

/**
 * GET /api/exercise-sets/history/:exerciseName
 * Get exercise history for a specific exercise
 */
router.get('/history/:exerciseName', ExerciseSetController.getExerciseHistory);

/**
 * GET /api/exercise-sets/personal-records
 * Get personal records for user
 */
router.get('/personal-records', ExerciseSetController.getPersonalRecords);

/**
 * GET /api/exercise-sets/:setId
 * Get a specific set
 */
router.get('/:setId', ExerciseSetController.getSet);

/**
 * PUT /api/exercise-sets/:setId
 * Update an exercise set
 */
router.put('/:setId', ExerciseSetController.updateSet);

/**
 * DELETE /api/exercise-sets/:setId
 * Delete an exercise set
 */
router.delete('/:setId', ExerciseSetController.deleteSet);

export default router;




