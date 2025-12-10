"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkoutSessionController = void 0;
const catchAsync_1 = __importDefault(require("../../common/catchAsync"));
const workout_session_service_1 = require("./workout-session.service");
const response_1 = require("../../../lib/utils/response");
const TodayDayOfWeek_1 = require("../../../lib/utils/TodayDayOfWeek");
/**
 * Start a new workout session
 */
const startSession = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const result = await workout_session_service_1.WorkoutSessionService.startSession(userId, req.body);
    (0, response_1.sendSuccess)(res, result, 'Workout session started', 201);
});
/**
 * Get a specific workout session
 */
const getSession = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { sessionId } = req.params;
    if (!sessionId)
        return (0, response_1.sendSuccess)(res, null, 'Session ID is required', 400);
    const result = await workout_session_service_1.WorkoutSessionService.getSession(sessionId, userId);
    (0, response_1.sendSuccess)(res, result);
});
/**
 * Get all workout sessions for user
 */
const getUserSessions = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { status, limit, offset, startDate, endDate } = req.query;
    const options = {};
    if (status)
        options.status = status;
    if (limit)
        options.limit = parseInt(limit);
    if (offset)
        options.offset = parseInt(offset);
    if (startDate)
        options.startDate = new Date(startDate);
    if (endDate)
        options.endDate = new Date(endDate);
    const result = await workout_session_service_1.WorkoutSessionService.getUserSessions(userId, options);
    (0, response_1.sendSuccess)(res, result.sessions, undefined, 200);
});
/**
 * Update a workout session
 */
const updateSession = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { sessionId } = req.params;
    if (!sessionId)
        return (0, response_1.sendSuccess)(res, null, 'Session ID is required', 400);
    const result = await workout_session_service_1.WorkoutSessionService.updateSession(sessionId, userId, req.body);
    (0, response_1.sendSuccess)(res, result, 'Session updated successfully');
});
/**
 * Complete a workout session
 */
const completeSession = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { sessionId } = req.params;
    if (!sessionId)
        return (0, response_1.sendSuccess)(res, null, 'Session ID is required', 400);
    const result = await workout_session_service_1.WorkoutSessionService.completeSession(sessionId, userId, req.body);
    (0, response_1.sendSuccess)(res, result, 'Workout completed successfully!');
});
/**
 * Skip a workout session
 */
const skipSession = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { sessionId } = req.params;
    if (!sessionId)
        return (0, response_1.sendSuccess)(res, null, 'Session ID is required', 400);
    const result = await workout_session_service_1.WorkoutSessionService.skipSession(sessionId, userId);
    (0, response_1.sendSuccess)(res, result, 'Session skipped');
});
/**
 * Delete a workout session
 */
const deleteSession = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const { sessionId } = req.params;
    if (!sessionId)
        return (0, response_1.sendSuccess)(res, null, 'Session ID is required', 400);
    const result = await workout_session_service_1.WorkoutSessionService.deleteSession(sessionId, userId);
    (0, response_1.sendSuccess)(res, result, result.message);
});
/**
 * Get current in-progress session
 */
const getCurrentSession = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const result = await workout_session_service_1.WorkoutSessionService.getCurrentSession(userId);
    (0, response_1.sendSuccess)(res, result || null);
});
const getLastSession = (0, catchAsync_1.default)(async (req, res) => {
    const userId = req.user.userId;
    const dayOfWeek = (0, TodayDayOfWeek_1.getTodayDayOfWeek)();
    const lastSession = await workout_session_service_1.WorkoutSessionService.getLastSession(userId, dayOfWeek);
    (0, response_1.sendSuccess)(res, lastSession || null);
});
exports.WorkoutSessionController = {
    startSession,
    getSession,
    getUserSessions,
    updateSession,
    completeSession,
    skipSession,
    deleteSession,
    getCurrentSession,
    getLastSession
};
//# sourceMappingURL=workout-session.controller.js.map