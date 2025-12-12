// ============================================
// DASHBOARD CONTROLLER
// File: src/controllers/dashboard.controller.ts
// ============================================

import { Request, Response, NextFunction } from 'express';
import catchAsync from '../../common/catchAsync';
import { sendError, sendSuccess } from '../../../lib/utils/response';
import * as dashboardService from "./dashboard.service"




/**


// ============================================
// DASHBOARD CONTROLLERS
// ============================================

/**
 * GET /api/dashboard/stats
 * Returns: Stat cards data (total volume, sets, workouts, streaks, etc.)
 * 
 * EXAMPLE RESPONSE:
 * {
 *   "success": true,
 *   "message": "Dashboard stats fetched successfully",
 *   "data": {
 *     "totalVolume": 245680,
 *     "totalSets": 1245,
 *     "totalWorkouts": 87,
 *     "currentStreak": 5,
 *     "longestStreak": 12,
 *     "thisWeekWorkouts": 4,
 *     "thisMonthWorkouts": 18,
 *     "avgWorkoutDuration": 65,
 *     "totalXpEarned": 8700
 *   }
 * }
 */
export const getDashboardStats = catchAsync(
  async (req: Request, res: Response) => {
    const userId = req.user?.userId; 

    if (!userId) {
      return sendError(res, 'User not authenticated', "401");
    }

    const stats = await dashboardService.getDashboardStats(userId);

    return sendSuccess(
      res,
      stats,
      'Dashboard stats fetched successfully',
      200
    );
  }
);

/**
 * GET /api/dashboard/volume-chart
 * Returns: Weekly volume data for line chart (last 3 months)
 * 
 * EXAMPLE RESPONSE:
 * {
 *   "success": true,
 *   "message": "Volume chart data fetched successfully",
 *   "data": {
 *     "data": [
 *       {
 *         "weekLabel": "Week 1",
 *         "weekStart": "2024-09-16",
 *         "weekEnd": "2024-09-22",
 *         "totalVolume": 12450,
 *         "totalSets": 45,
 *         "workoutCount": 4,
 *         "avgVolumePerWorkout": 3113
 *       },
 *       {
 *         "weekLabel": "Week 2",
 *         "weekStart": "2024-09-23",
 *         "weekEnd": "2024-09-29",
 *         "totalVolume": 15200,
 *         "totalSets": 52,
 *         "workoutCount": 5,
 *         "avgVolumePerWorkout": 3040
 *       }
 *       // ... more weeks
 *     ],
 *     "summary": {
 *       "totalVolume": 191350,
 *       "totalWorkouts": 53,
 *       "avgWeeklyVolume": 15946,
 *       "highestWeek": {
 *         "weekLabel": "Week 12",
 *         "totalVolume": 20500
 *       },
 *       "lowestWeek": {
 *         "weekLabel": "Week 3",
 *         "totalVolume": 11800
 *       },
 *       "trend": "increasing"
 *     }
 *   }
 * }
 */
export const getVolumeChart = catchAsync(
  async (req: Request, res: Response) => {
    const userId = req.user?.userId;

    if (!userId) {
      return sendError(res, 'User not authenticated', "401");
    }

    const chartData = await dashboardService.getWeeklyVolumeChart(userId);

    return sendSuccess(
      res,
      chartData,
      'Volume chart data fetched successfully',
      200
    );
  }
);

/**
 * GET /api/dashboard/muscle-distribution
 * Query params: ?period=3months (optional: 1month, 3months, 6months, all)
 * Returns: Muscle group distribution for pie chart
 * 
 * EXAMPLE RESPONSE:
 * {
 *   "success": true,
 *   "message": "Muscle distribution data fetched successfully",
 *   "data": {
 *     "data": [
 *       {
 *         "muscleGroup": "CHEST",
 *         "totalVolume": 45600,
 *         "totalSets": 156,
 *         "workoutCount": 12,
 *         "percentage": 23.8,
 *         "avgVolumePerWorkout": 3800,
 *         "lastWorkedOut": "2024-12-10T08:30:00.000Z",
 *         "strengthScore": 87
 *       },
 *       {
 *         "muscleGroup": "BACK",
 *         "totalVolume": 42300,
 *         "totalSets": 148,
 *         "workoutCount": 12,
 *         "percentage": 22.1,
 *         "avgVolumePerWorkout": 3525,
 *         "lastWorkedOut": "2024-12-11T09:00:00.000Z",
 *         "strengthScore": 85
 *       }
 *       // ... more muscle groups
 *     ],
 *     "summary": {
 *       "strongestMuscle": {
 *         "muscleGroup": "CHEST",
 *         "strengthScore": 87
 *       },
 *       "weakestMuscle": {
 *         "muscleGroup": "GLUTES",
 *         "strengthScore": 35
 *       },
 *       "mostFrequentMuscle": {
 *         "muscleGroup": "CHEST",
 *         "workoutCount": 12
 *       },
 *       "totalVolume": 191500,
 *       "balanceScore": 72
 *     }
 *   }
 * }
 */
export const getMuscleDistribution = catchAsync(
  async (req: Request, res: Response) => {
    const userId = req.user?.userId;
    const period = (req.query.period as string) || '3months';

    if (!userId) {
      return sendError(res, 'User not authenticated', "401");
    }

    // Validate period
    const validPeriods = ['all', '1month', '3months', '6months'];
    if (!validPeriods.includes(period)) {
      return sendError(res, 'Invalid period parameter', "400");
    }

    const distributionData = await dashboardService.getMuscleDistribution(
      userId,
      period as any
    );

    return sendSuccess(
      res,
      distributionData,
      'Muscle distribution data fetched successfully',
      200
    );
  }
);

/**
 * GET /api/dashboard/recent-workouts
 * Query params: ?limit=10 (optional, default: 10)
 * Returns: Recent workout sessions
 * 
 * EXAMPLE RESPONSE:
 * {
 *   "success": true,
 *   "message": "Recent workouts fetched successfully",
 *   "data": [
 *     {
 *       "id": "uuid-123",
 *       "sessionDate": "2024-12-12T08:30:00.000Z",
 *       "dayName": "Chest & Shoulder",
 *       "status": "COMPLETED",
 *       "durationMin": 65,
 *       "totalSets": 15,
 *       "totalVolume": 3450,
 *       "xpEarned": 100,
 *       "mood": "EXCELLENT"
 *     },
 *     {
 *       "id": "uuid-124",
 *       "sessionDate": "2024-12-11T09:00:00.000Z",
 *       "dayName": "Back & Biceps",
 *       "status": "COMPLETED",
 *       "durationMin": 70,
 *       "totalSets": 16,
 *       "totalVolume": 3780,
 *       "xpEarned": 110,
 *       "mood": "GOOD"
 *     }
 *     // ... more workouts
 *   ]
 * }
 */
export const getRecentWorkouts = catchAsync(
  async (req: Request, res: Response) => {
    const userId = req.user?.userId;
    const limit = parseInt(req.query.limit as string) || 10;

    if (!userId) {
      return sendError(res, 'User not authenticated', "401");
    }

    if (limit < 1 || limit > 50) {
      return sendError(res, 'Limit must be between 1 and 50', "400");
    }

    const recentWorkouts = await dashboardService.getRecentWorkouts(userId, limit);

    return sendSuccess(
      res,
      recentWorkouts,
      'Recent workouts fetched successfully',
      200
    );
  }
);

/**
 * GET /api/dashboard/personal-records
 * Returns: Top 10 personal records across all exercises
 * 
 * EXAMPLE RESPONSE:
 * {
 *   "success": true,
 *   "message": "Personal records fetched successfully",
 *   "data": [
 *     {
 *       "exerciseName": "Barbell Squat",
 *       "muscleGroup": "LEGS",
 *       "maxWeight": 140,
 *       "maxReps": 8,
 *       "achievedAt": "2024-12-10T10:15:00.000Z",
 *       "totalSets": 48
 *     },
 *     {
 *       "exerciseName": "Bench Press",
 *       "muscleGroup": "CHEST",
 *       "maxWeight": 100,
 *       "maxReps": 6,
 *       "achievedAt": "2024-12-08T08:30:00.000Z",
 *       "totalSets": 52
 *     },
 *     {
 *       "exerciseName": "Deadlift",
 *       "muscleGroup": "BACK",
 *       "maxWeight": 160,
 *       "maxReps": 5,
 *       "achievedAt": "2024-12-09T09:00:00.000Z",
 *       "totalSets": 36
 *     }
 *     // ... more records
 *   ]
 * }
 */
export const getPersonalRecords = catchAsync(
  async (req: Request, res: Response) => {
    const userId = req.user?.userId;

    if (!userId) {
      return sendError(res, 'User not authenticated', "401");
    }

    const records = await dashboardService.getPersonalRecords(userId);

    return sendSuccess(
      res,
      records,
      'Personal records fetched successfully',
      200
    );
  }
);

/**
 * GET /api/dashboard/overview
 * Returns: Complete dashboard data in one call (combines multiple endpoints)
 * 
 * EXAMPLE RESPONSE:
 * {
 *   "success": true,
 *   "message": "Dashboard overview fetched successfully",
 *   "data": {
 *     "stats": { ... },
 *     "volumeChart": { ... },
 *     "muscleDistribution": { ... },
 *     "recentWorkouts": [ ... ],
 *     "personalRecords": [ ... ]
 *   }
 * }
 */
export const getDashboardOverview = catchAsync(
  async (req: Request, res: Response) => {
    const userId = req.user?.userId;

    if (!userId) {
      return sendError(res, 'User not authenticated', "401");
    }

    // Fetch all data in parallel for better performance
    const [stats, volumeChart, muscleDistribution, recentWorkouts, personalRecords] = 
      await Promise.all([
        dashboardService.getDashboardStats(userId),
        dashboardService.getWeeklyVolumeChart(userId),
        dashboardService.getMuscleDistribution(userId, '3months'),
        dashboardService.getRecentWorkouts(userId, 5),
        dashboardService.getPersonalRecords(userId),
      ]);

    const overview = {
      stats,
      volumeChart,
      muscleDistribution,
      recentWorkouts,
      personalRecords: personalRecords.slice(0, 5),
    };

    return sendSuccess(
      res,
      overview,
      'Dashboard overview fetched successfully',
      200
    );
  }
);