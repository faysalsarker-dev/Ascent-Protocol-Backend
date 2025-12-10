"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const workout_day_controller_1 = require("./workout-day.controller");
const auth_1 = require("../../../lib/middleware/auth");
const router = (0, express_1.Router)();
router.use((0, auth_1.authMiddleware)());
/**
 * POST /api/workout-days/plan/:planId
 * Add a new workout day to a plan
 */
router.post('/plan/:planId', workout_day_controller_1.WorkoutDayController.addWorkoutDay);
/**
 * GET /api/workout-days/plan/:planId
 * Get all days for a plan
 */
router.get('/plan/:planId', workout_day_controller_1.WorkoutDayController.getPlanDays);
/**
 * GET /api/workout-days/today
 * Get today's workout
 */
router.get('/today', workout_day_controller_1.WorkoutDayController.getTodayWorkout);
/**
 * GET /api/workout-days/:dayId
 * Get a specific workout day
 */
router.get('/:dayId', workout_day_controller_1.WorkoutDayController.getWorkoutDay);
/**
 * PUT /api/workout-days/:dayId
 * Update a workout day
 */
router.put('/:dayId', workout_day_controller_1.WorkoutDayController.updateWorkoutDay);
/**
 * DELETE /api/workout-days/:dayId
 * Delete a workout day
 */
router.delete('/:dayId', workout_day_controller_1.WorkoutDayController.deleteWorkoutDay);
exports.default = router;
//# sourceMappingURL=workout-day.routes.js.map