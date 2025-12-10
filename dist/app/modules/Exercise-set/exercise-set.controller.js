"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExerciseSetController = void 0;
const catchAsync_1 = __importDefault(require("../../common/catchAsync"));
const exercise_set_service_1 = require("./exercise-set.service");
const response_1 = require("../../../lib/utils/response");
/**
 * Add a single exercise set to a session
 */
const addSet = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { sessionId } = req.params;
    if (!sessionId)
        return (0, response_1.sendSuccess)(res, null, 'Session ID is required', 400);
    const result = await exercise_set_service_1.ExerciseSetService.addSet(sessionId, userId, req.body);
    (0, response_1.sendSuccess)(res, result, 'Set added successfully', 201);
});
/**
 * Add multiple sets for an exercise (bulk)
 */
const addBulkSets = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { sessionId } = req.params;
    if (!sessionId)
        return (0, response_1.sendSuccess)(res, null, 'Session ID is required', 400);
    const result = await exercise_set_service_1.ExerciseSetService.addBulkSets(sessionId, userId, req.body);
    (0, response_1.sendSuccess)(res, result, 'Sets added successfully', 201);
});
/**
 * Get all sets for a session
 */
const getSessionSets = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { sessionId } = req.params;
    if (!sessionId)
        return (0, response_1.sendSuccess)(res, null, 'Session ID is required', 400);
    const result = await exercise_set_service_1.ExerciseSetService.getSessionSets(sessionId, userId);
    (0, response_1.sendSuccess)(res, result);
});
/**
 * Get sets grouped by exercise for a session
 */
const getSessionSetsGrouped = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { sessionId } = req.params;
    if (!sessionId)
        return (0, response_1.sendSuccess)(res, null, 'Session ID is required', 400);
    const result = await exercise_set_service_1.ExerciseSetService.getSessionSetsGrouped(sessionId, userId);
    (0, response_1.sendSuccess)(res, result);
});
/**
 * Get a specific set
 */
const getSet = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { setId } = req.params;
    if (!setId)
        return (0, response_1.sendSuccess)(res, null, 'Session ID is required', 400);
    const result = await exercise_set_service_1.ExerciseSetService.getSet(setId, userId);
    (0, response_1.sendSuccess)(res, result);
});
/**
 * Update an exercise set
 */
const updateSet = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { setId } = req.params;
    if (!setId)
        return (0, response_1.sendSuccess)(res, null, 'Session ID is required', 400);
    const result = await exercise_set_service_1.ExerciseSetService.updateSet(setId, userId, req.body);
    (0, response_1.sendSuccess)(res, result, 'Set updated successfully');
});
/**
 * Delete an exercise set
 */
const deleteSet = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { setId } = req.params;
    if (!setId)
        return (0, response_1.sendSuccess)(res, null, 'Session ID is required', 400);
    const result = await exercise_set_service_1.ExerciseSetService.deleteSet(setId, userId);
    (0, response_1.sendSuccess)(res, result, result.message);
});
/**
 * Get exercise history for a specific exercise
 */
const getExerciseHistory = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { exerciseName } = req.params;
    if (!exerciseName)
        return (0, response_1.sendSuccess)(res, null, 'Exercise name is required', 400);
    const limit = req.query.limit ? parseInt(req.query.limit) : 50;
    const result = await exercise_set_service_1.ExerciseSetService.getExerciseHistory(userId, exerciseName, limit);
    (0, response_1.sendSuccess)(res, result);
});
/**
 * Get personal records for user
 */
const getPersonalRecords = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const result = await exercise_set_service_1.ExerciseSetService.getPersonalRecords(userId);
    (0, response_1.sendSuccess)(res, result);
});
exports.ExerciseSetController = {
    addSet,
    addBulkSets,
    getSessionSets,
    getSessionSetsGrouped,
    getSet,
    updateSet,
    deleteSet,
    getExerciseHistory,
    getPersonalRecords,
};
//# sourceMappingURL=exercise-set.controller.js.map