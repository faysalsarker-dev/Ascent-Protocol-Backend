"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkoutDayController = void 0;
const catchAsync_1 = __importDefault(require("../../common/catchAsync"));
const workout_day_service_1 = require("./workout-day.service");
const response_1 = require("../../../lib/utils/response");
/**
 * Add a new workout day to a plan
 */
const addWorkoutDay = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { planId } = req.params;
    if (!planId)
        return (0, response_1.sendSuccess)(res, null, 'Plan ID is required', 400);
    const result = await workout_day_service_1.WorkoutDayService.addWorkoutDay(planId, userId, req.body);
    (0, response_1.sendSuccess)(res, result, 'Workout day added successfully', 201);
});
/**
 * Get all days for a plan
 */
const getPlanDays = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { planId } = req.params;
    if (!planId)
        return (0, response_1.sendSuccess)(res, null, 'Plan ID is required', 400);
    const result = await workout_day_service_1.WorkoutDayService.getPlanDays(planId, userId);
    (0, response_1.sendSuccess)(res, result);
});
/**
 * Get a specific workout day
 */
const getWorkoutDay = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { dayId } = req.params;
    if (!dayId)
        return (0, response_1.sendSuccess)(res, null, 'Day ID is required', 400);
    const result = await workout_day_service_1.WorkoutDayService.getWorkoutDay(dayId, userId);
    (0, response_1.sendSuccess)(res, result);
});
/**
 * Update a workout day
 */
const updateWorkoutDay = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { dayId } = req.params;
    if (!dayId)
        return (0, response_1.sendSuccess)(res, null, 'Day ID is required', 400);
    const result = await workout_day_service_1.WorkoutDayService.updateWorkoutDay(dayId, userId, req.body);
    (0, response_1.sendSuccess)(res, result, 'Workout day updated successfully');
});
/**
 * Delete a workout day
 */
const deleteWorkoutDay = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { dayId } = req.params;
    if (!dayId)
        return (0, response_1.sendSuccess)(res, null, 'Day ID is required', 400);
    const result = await workout_day_service_1.WorkoutDayService.deleteWorkoutDay(dayId, userId);
    (0, response_1.sendSuccess)(res, result, result.message);
});
/**
 * Get today's workout
 */
const getTodayWorkout = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const result = await workout_day_service_1.WorkoutDayService.getTodayWorkout(userId);
    (0, response_1.sendSuccess)(res, result);
});
exports.WorkoutDayController = {
    addWorkoutDay,
    getPlanDays,
    getWorkoutDay,
    updateWorkoutDay,
    deleteWorkoutDay,
    getTodayWorkout,
};
//# sourceMappingURL=workout-day.controller.js.map