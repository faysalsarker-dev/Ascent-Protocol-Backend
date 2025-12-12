import { Router } from 'express';
import { WorkoutSessionController } from './workout-session.controller';
import { authMiddleware } from '../../../lib/middleware/auth';

const router = Router();

router.use(authMiddleware());

/**
 * POST /api/workout-sessions
 * Start a new workout session
 */
router.post('/', WorkoutSessionController.startSession);

/**
 * GET /api/workout-sessions
 * Get all workout sessions for user
 */
router.get('/', WorkoutSessionController.getUserSessions);

/**
 * GET /api/workout-sessions/current
 * Get current in-progress session
 */
router.get('/current', WorkoutSessionController.getCurrentSession);


router.get('/last', WorkoutSessionController.getLastSession);

/**
 * GET /api/workout-sessions/:sessionId
 * Get a specific workout session
 */
router.get('/:sessionId', WorkoutSessionController.getSession);

/**
 * PUT /api/workout-sessions/:sessionId
 * Update a workout session
 */
router.put('/:sessionId', WorkoutSessionController.updateSession);

/**
 * PATCH /api/workout-sessions/:sessionId/complete
 * Complete a workout session
 */
router.patch('/:sessionId/complete', WorkoutSessionController.completeSession);

/**
 * PATCH /api/workout-sessions/:sessionId/skip
 * Skip a workout session
 */
router.patch('/:sessionId/skip', WorkoutSessionController.skipSession);

/**
 * DELETE /api/workout-sessions/:sessionId
 * Delete a workout session
 */
router.delete('/:sessionId', WorkoutSessionController.deleteSession);

export default router;




