import { Request, Response } from 'express';
import catchAsync from '../../common/catchAsync';
import { WorkoutSessionService } from './workout-session.service';
import { sendSuccess } from '../../../lib/utils/response';
import { getTodayDayOfWeek } from '../../../lib/utils/TodayDayOfWeek';

/**
 * Start a new workout session
 */
const startSession = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const result = await WorkoutSessionService.startSession(userId, req.body);
  sendSuccess(res, result, 'Workout session started', 201);
});

/**
 * Get a specific workout session
 */
const getSession = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { sessionId } = req.params;
  if(!sessionId) return sendSuccess(res, null, 'Session ID is required', 400);
  const result = await WorkoutSessionService.getSession(sessionId, userId);
  sendSuccess(res, result);
});

/**
 * Get all workout sessions for user
 */
const getUserSessions = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { status, limit, offset, startDate, endDate } = req.query;
  
  const options: any = {};
  if (status) options.status = status;
  if (limit) options.limit = parseInt(limit as string);
  if (offset) options.offset = parseInt(offset as string);
  if (startDate) options.startDate = new Date(startDate as string);
  if (endDate) options.endDate = new Date(endDate as string);

  const result = await WorkoutSessionService.getUserSessions(userId, options);
  sendSuccess(res, result.sessions, undefined, 200);
});

/**
 * Update a workout session
 */
const updateSession = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { sessionId } = req.params;
  if(!sessionId) return sendSuccess(res, null, 'Session ID is required', 400);
  const result = await WorkoutSessionService.updateSession(sessionId, userId, req.body);
  sendSuccess(res, result, 'Session updated successfully');
});

/**
 * Complete a workout session
 */
const completeSession = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { sessionId } = req.params;
    if(!sessionId) return sendSuccess(res, null, 'Session ID is required', 400);

  const result = await WorkoutSessionService.completeSession(sessionId, userId, req.body);
  sendSuccess(res, result, 'Workout completed successfully!');
});

/**
 * Skip a workout session
 */
const skipSession = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { sessionId } = req.params;
    if(!sessionId) return sendSuccess(res, null, 'Session ID is required', 400);

  const result = await WorkoutSessionService.skipSession(sessionId, userId);
  sendSuccess(res, result, 'Session skipped');
});

/**
 * Delete a workout session
 */
const deleteSession = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const { sessionId } = req.params;
    if(!sessionId) return sendSuccess(res, null, 'Session ID is required', 400);

  const result = await WorkoutSessionService.deleteSession(sessionId, userId);
  sendSuccess(res, result, result.message);
});

/**
 * Get current in-progress session
 */
const getCurrentSession = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  const result = await WorkoutSessionService.getCurrentSession(userId);
  sendSuccess(res, result || null);
});


const getLastSession = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.userId;
const dayOfWeek = getTodayDayOfWeek();
const lastSession = await WorkoutSessionService.getLastSession(userId, dayOfWeek);

  sendSuccess(res, lastSession || null);
});

export const WorkoutSessionController = {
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




