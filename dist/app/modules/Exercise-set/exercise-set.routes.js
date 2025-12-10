"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const exercise_set_controller_1 = require("./exercise-set.controller");
const auth_1 = require("../../../lib/middleware/auth");
const router = (0, express_1.Router)();
router.use((0, auth_1.authMiddleware)());
/**
 * POST /api/exercise-sets/session/:sessionId
 * Add a single exercise set to a session
 */
router.post('/session/:sessionId', exercise_set_controller_1.ExerciseSetController.addSet);
/**
 * POST /api/exercise-sets/session/:sessionId/bulk
 * Add multiple sets for an exercise (bulk)
 */
router.post('/session/:sessionId/bulk', exercise_set_controller_1.ExerciseSetController.addBulkSets);
/**
 * GET /api/exercise-sets/session/:sessionId
 * Get all sets for a session
 */
router.get('/session/:sessionId', exercise_set_controller_1.ExerciseSetController.getSessionSets);
/**
 * GET /api/exercise-sets/session/:sessionId/grouped
 * Get sets grouped by exercise for a session
 */
router.get('/session/:sessionId/grouped', exercise_set_controller_1.ExerciseSetController.getSessionSetsGrouped);
/**
 * GET /api/exercise-sets/history/:exerciseName
 * Get exercise history for a specific exercise
 */
router.get('/history/:exerciseName', exercise_set_controller_1.ExerciseSetController.getExerciseHistory);
/**
 * GET /api/exercise-sets/personal-records
 * Get personal records for user
 */
router.get('/personal-records', exercise_set_controller_1.ExerciseSetController.getPersonalRecords);
/**
 * GET /api/exercise-sets/:setId
 * Get a specific set
 */
router.get('/:setId', exercise_set_controller_1.ExerciseSetController.getSet);
/**
 * PUT /api/exercise-sets/:setId
 * Update an exercise set
 */
router.put('/:setId', exercise_set_controller_1.ExerciseSetController.updateSet);
/**
 * DELETE /api/exercise-sets/:setId
 * Delete an exercise set
 */
router.delete('/:setId', exercise_set_controller_1.ExerciseSetController.deleteSet);
exports.default = router;
//# sourceMappingURL=exercise-set.routes.js.map