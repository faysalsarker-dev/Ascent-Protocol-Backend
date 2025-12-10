"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkoutPlanController = void 0;
const catchAsync_1 = __importDefault(require("../../common/catchAsync"));
const workout_plan_service_1 = require("./workout-plan.service");
const response_1 = require("../../../lib/utils/response");
/**
 * Create a new weekly workout plan
 */
const createPlan = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const result = await workout_plan_service_1.WorkoutPlanService.createWeeklyPlan(userId, req.body);
    (0, response_1.sendSuccess)(res, result, 'Workout plan created successfully', 201);
});
/**
 * Get all workout plans for user
 */
const getUserPlans = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const result = await workout_plan_service_1.WorkoutPlanService.getUserPlans(userId);
    (0, response_1.sendSuccess)(res, result);
});
/**
 * Get active workout plan
 */
const getActivePlan = (0, catchAsync_1.default)(async (req, res) => {
    // const userId = req.user!.userId;
    console.log('hitt');
    // const result = await WorkoutPlanService.getActivePlan(userId);
    (0, response_1.sendSuccess)(res, null);
});
/**
 * Get specific plan by ID
 */
const getPlanById = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { planId } = req.params;
    if (!planId)
        return (0, response_1.sendSuccess)(res, null, 'Plan ID is required', 400);
    const result = await workout_plan_service_1.WorkoutPlanService.getPlanById(planId, userId);
    (0, response_1.sendSuccess)(res, result);
});
/**
 * Update a workout plan
 */
const updatePlan = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { planId } = req.params;
    if (!planId)
        return (0, response_1.sendSuccess)(res, null, 'Plan ID is required', 400);
    const result = await workout_plan_service_1.WorkoutPlanService.updatePlan(planId, userId, req.body);
    (0, response_1.sendSuccess)(res, result, 'Plan updated successfully');
});
/**
 * Activate a specific plan
 */
const activatePlan = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.id;
    const { planId } = req.params;
    if (!planId)
        return (0, response_1.sendSuccess)(res, null, 'Plan ID is required', 400);
    const result = await workout_plan_service_1.WorkoutPlanService.activatePlan(planId, userId);
    (0, response_1.sendSuccess)(res, result, 'Plan activated successfully');
});
/**
 * Delete a workout plan
 */
const deletePlan = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { planId } = req.params;
    if (!planId)
        return (0, response_1.sendSuccess)(res, null, 'Plan ID is required', 400);
    const result = await workout_plan_service_1.WorkoutPlanService.deletePlan(planId, userId);
    (0, response_1.sendSuccess)(res, result, result.message);
});
exports.WorkoutPlanController = {
    createPlan,
    getUserPlans,
    getActivePlan,
    getPlanById,
    updatePlan,
    activatePlan,
    deletePlan,
};
//# sourceMappingURL=workout-plan.controller.js.map