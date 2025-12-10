"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlannedExerciseController = void 0;
const catchAsync_1 = __importDefault(require("../../common/catchAsync"));
const planned_exercise_service_1 = require("./planned-exercise.service");
const response_1 = require("../../../lib/utils/response");
/**
 * Add exercise to a workout day
 */
const addExercise = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { dayId } = req.params;
    if (!dayId)
        return (0, response_1.sendSuccess)(res, null, 'Day ID is required', 400);
    const result = await planned_exercise_service_1.PlannedExerciseService.addExercise(dayId, userId, req.body);
    (0, response_1.sendSuccess)(res, result, 'Exercise added successfully', 201);
});
/**
 * Get all exercises for a workout day
 */
const getDayExercises = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { dayId } = req.params;
    if (!dayId)
        return (0, response_1.sendSuccess)(res, null, 'Day ID is required', 400);
    const result = await planned_exercise_service_1.PlannedExerciseService.getDayExercises(dayId, userId);
    (0, response_1.sendSuccess)(res, result);
});
/**
 * Update an exercise
 */
const updateExercise = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { exerciseId } = req.params;
    if (!exerciseId)
        return (0, response_1.sendSuccess)(res, null, 'Exercise ID is required', 400);
    const result = await planned_exercise_service_1.PlannedExerciseService.updateExercise(exerciseId, userId, req.body);
    (0, response_1.sendSuccess)(res, result, 'Exercise updated successfully');
});
/**
 * Delete an exercise
 */
const deleteExercise = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { exerciseId } = req.params;
    if (!exerciseId)
        return (0, response_1.sendSuccess)(res, null, 'Exercise ID is required', 400);
    const result = await planned_exercise_service_1.PlannedExerciseService.deleteExercise(exerciseId, userId);
    (0, response_1.sendSuccess)(res, result, result.message);
});
/**
 * Reorder exercises within a day
 */
const reorderExercises = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { dayId } = req.params;
    if (!dayId)
        return (0, response_1.sendSuccess)(res, null, 'Day ID is required', 400);
    const result = await planned_exercise_service_1.PlannedExerciseService.reorderExercises(dayId, userId, req.body);
    (0, response_1.sendSuccess)(res, result, result.message);
});
/**
 * Duplicate an exercise
 */
const duplicateExercise = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { exerciseId } = req.params;
    if (!exerciseId)
        return (0, response_1.sendSuccess)(res, null, 'Exercise ID is required', 400);
    const result = await planned_exercise_service_1.PlannedExerciseService.duplicateExercise(exerciseId, userId);
    (0, response_1.sendSuccess)(res, result, 'Exercise duplicated successfully');
});
exports.PlannedExerciseController = {
    addExercise,
    getDayExercises,
    updateExercise,
    deleteExercise,
    reorderExercises,
    duplicateExercise,
};
//# sourceMappingURL=planned-exercise.controller.js.map