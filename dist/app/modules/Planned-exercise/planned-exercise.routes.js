"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const planned_exercise_controller_1 = require("./planned-exercise.controller");
const auth_1 = require("../../../lib/middleware/auth");
const router = (0, express_1.Router)();
router.use((0, auth_1.authMiddleware)());
/**
 * POST /api/planned-exercises/day/:dayId
 * Add exercise to a workout day
 */
router.post('/day/:dayId', planned_exercise_controller_1.PlannedExerciseController.addExercise);
/**
 * GET /api/planned-exercises/day/:dayId
 * Get all exercises for a workout day
 */
router.get('/day/:dayId', planned_exercise_controller_1.PlannedExerciseController.getDayExercises);
/**
 * PUT /api/planned-exercises/:exerciseId
 * Update an exercise
 */
router.put('/:exerciseId', planned_exercise_controller_1.PlannedExerciseController.updateExercise);
/**
 * DELETE /api/planned-exercises/:exerciseId
 * Delete an exercise
 */
router.delete('/:exerciseId', planned_exercise_controller_1.PlannedExerciseController.deleteExercise);
/**
 * POST /api/planned-exercises/day/:dayId/reorder
 * Reorder exercises within a day
 */
router.post('/day/:dayId/reorder', planned_exercise_controller_1.PlannedExerciseController.reorderExercises);
/**
 * POST /api/planned-exercises/:exerciseId/duplicate
 * Duplicate an exercise
 */
router.post('/:exerciseId/duplicate', planned_exercise_controller_1.PlannedExerciseController.duplicateExercise);
exports.default = router;
//# sourceMappingURL=planned-exercise.routes.js.map