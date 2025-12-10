"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const workout_plan_controller_1 = require("./workout-plan.controller");
const auth_1 = require("../../../lib/middleware/auth");
const router = (0, express_1.Router)();
router.use((0, auth_1.authMiddleware)());
/**
 * POST /api/workout-plans
 * Create a new weekly workout plan
 */
router.post('/', (0, auth_1.authMiddleware)(), workout_plan_controller_1.WorkoutPlanController.createPlan);
/**
 * GET /api/workout-plans
 * Get all workout plans for user
 */
router.get('/', workout_plan_controller_1.WorkoutPlanController.getUserPlans);
/**
 * GET /api/workout-plans/active
 * Get active workout plan
 */
router.get('/active', workout_plan_controller_1.WorkoutPlanController.getActivePlan);
/**
 * GET /api/workout-plans/:planId
 * Get specific plan by ID
 */
router.get('/:planId', workout_plan_controller_1.WorkoutPlanController.getPlanById);
/**
 * PUT /api/workout-plans/:planId
 * Update a workout plan
 */
router.put('/:planId', workout_plan_controller_1.WorkoutPlanController.updatePlan);
/**
 * PATCH /api/workout-plans/:planId/activate
 * Activate a specific plan
 */
router.patch('/:planId/activate', workout_plan_controller_1.WorkoutPlanController.activatePlan);
/**
 * DELETE /api/workout-plans/:planId
 * Delete a workout plan
 */
router.delete('/:planId', workout_plan_controller_1.WorkoutPlanController.deletePlan);
exports.default = router;
//# sourceMappingURL=workout-plan.routes.js.map