"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const workout_session_controller_1 = require("./workout-session.controller");
const auth_1 = require("../../../lib/middleware/auth");
const router = (0, express_1.Router)();
router.use((0, auth_1.authMiddleware)());
/**
 * POST /api/workout-sessions
 * Start a new workout session
 */
router.post('/', workout_session_controller_1.WorkoutSessionController.startSession);
/**
 * GET /api/workout-sessions
 * Get all workout sessions for user
 */
router.get('/', workout_session_controller_1.WorkoutSessionController.getUserSessions);
/**
 * GET /api/workout-sessions/current
 * Get current in-progress session
 */
router.get('/current', workout_session_controller_1.WorkoutSessionController.getCurrentSession);
router.get('/last', workout_session_controller_1.WorkoutSessionController.getLastSession);
/**
 * GET /api/workout-sessions/:sessionId
 * Get a specific workout session
 */
router.get('/:sessionId', workout_session_controller_1.WorkoutSessionController.getSession);
/**
 * PUT /api/workout-sessions/:sessionId
 * Update a workout session
 */
router.put('/:sessionId', workout_session_controller_1.WorkoutSessionController.updateSession);
/**
 * PATCH /api/workout-sessions/:sessionId/complete
 * Complete a workout session
 */
router.patch('/:sessionId/complete', workout_session_controller_1.WorkoutSessionController.completeSession);
/**
 * PATCH /api/workout-sessions/:sessionId/skip
 * Skip a workout session
 */
router.patch('/:sessionId/skip', workout_session_controller_1.WorkoutSessionController.skipSession);
/**
 * DELETE /api/workout-sessions/:sessionId
 * Delete a workout session
 */
router.delete('/:sessionId', workout_session_controller_1.WorkoutSessionController.deleteSession);
exports.default = router;
//# sourceMappingURL=workout-session.routes.js.map