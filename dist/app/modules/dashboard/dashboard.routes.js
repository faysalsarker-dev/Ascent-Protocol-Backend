"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dashboardController = __importStar(require("./dashboard.controller"));
const auth_1 = require("../../../lib/middleware/auth");
const router = express_1.default.Router();
router.use((0, auth_1.authMiddleware)());
/**
 * @route   GET /api/dashboard/stats
 * @desc    Get dashboard stat cards (total volume, sets, streaks, etc.)
 * @access  Private
 * @returns {
 *   totalVolume: number,
 *   totalSets: number,
 *   totalWorkouts: number,
 *   currentStreak: number,
 *   longestStreak: number,
 *   thisWeekWorkouts: number,
 *   thisMonthWorkouts: number,
 *   avgWorkoutDuration: number,
 *   totalXpEarned: number
 * }
 */
router.get('/stats', dashboardController.getDashboardStats);
/**
 * @route   GET /api/dashboard/volume-chart
 * @desc    Get weekly volume data for line chart (last 3 months)
 * @access  Private
 * @returns {
 *   data: Array<WeeklyVolumeData>,
 *   summary: {
 *     totalVolume: number,
 *     totalWorkouts: number,
 *     avgWeeklyVolume: number,
 *     highestWeek: WeeklyVolumeData,
 *     lowestWeek: WeeklyVolumeData,
 *     trend: 'increasing' | 'decreasing' | 'stable'
 *   }
 * }
 */
router.get('/volume-chart', dashboardController.getVolumeChart);
/**
 * @route   GET /api/dashboard/muscle-distribution
 * @desc    Get muscle group distribution for pie chart
 * @access  Private
 * @query   period - Optional: '1month' | '3months' | '6months' | 'all' (default: '3months')
 * @returns {
 *   data: Array<MuscleGroupStats>,
 *   summary: {
 *     strongestMuscle: MuscleGroupStats,
 *     weakestMuscle: MuscleGroupStats,
 *     mostFrequentMuscle: MuscleGroupStats,
 *     totalVolume: number,
 *     balanceScore: number
 *   }
 * }
 */
router.get('/muscle-distribution', dashboardController.getMuscleDistribution);
/**
 * @route   GET /api/dashboard/recent-workouts
 * @desc    Get recent workout sessions
 * @access  Private
 * @query   limit - Optional: number of workouts to return (default: 10, max: 50)
 * @returns Array<RecentWorkout>
 */
router.get('/recent-workouts', dashboardController.getRecentWorkouts);
/**
 * @route   GET /api/dashboard/personal-records
 * @desc    Get top 10 personal records across all exercises
 * @access  Private
 * @returns Array<PersonalRecord>
 */
router.get('/personal-records', dashboardController.getPersonalRecords);
/**
 * @route   GET /api/dashboard/overview
 * @desc    Get complete dashboard data in one call (all endpoints combined)
 * @access  Private
 * @returns {
 *   stats: StatCardData,
 *   volumeChart: VolumeChartData,
 *   muscleDistribution: MuscleDistributionData,
 *   recentWorkouts: Array<RecentWorkout>,
 *   personalRecords: Array<PersonalRecord>
 * }
 */
router.get('/overview', dashboardController.getDashboardOverview);
exports.default = router;
// ============================================
// USAGE IN MAIN APP FILE (app.ts or index.ts)
// ============================================
/*
import express from 'express';
import dashboardRoutes from './routes/dashboard.routes';

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/api/dashboard', dashboardRoutes);

// Error handling middleware
app.use((err: any, req: any, res: any, next: any) => {
  console.error('Error:', err);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err : undefined,
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
*/
// ============================================
// EXAMPLE API CALLS FROM FRONTEND
// ============================================
/*
// 1. Get Dashboard Stats
const getStats = async () => {
  const response = await fetch('/api/dashboard/stats', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  const data = await response.json();
  console.log(data);
};

// 2. Get Volume Chart
const getVolumeChart = async () => {
  const response = await fetch('/api/dashboard/volume-chart', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  const data = await response.json();
  console.log(data);
};

// 3. Get Muscle Distribution (with period)
const getMuscleDistribution = async (period = '3months') => {
  const response = await fetch(`/api/dashboard/muscle-distribution?period=${period}`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  const data = await response.json();
  console.log(data);
};

// 4. Get Recent Workouts (with limit)
const getRecentWorkouts = async (limit = 10) => {
  const response = await fetch(`/api/dashboard/recent-workouts?limit=${limit}`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  const data = await response.json();
  console.log(data);
};

// 5. Get Personal Records
const getPersonalRecords = async () => {
  const response = await fetch('/api/dashboard/personal-records', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  const data = await response.json();
  console.log(data);
};

// 6. Get Complete Dashboard Overview (ONE CALL!)
const getDashboardOverview = async () => {
  const response = await fetch('/api/dashboard/overview', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  const data = await response.json();
  console.log(data);
  // Returns: { stats, volumeChart, muscleDistribution, recentWorkouts, personalRecords }
};
*/
// ============================================
// RESPONSE EXAMPLES
// ============================================
/*
==========================================
EXAMPLE 1: GET /api/dashboard/stats
==========================================
{
  "success": true,
  "message": "Dashboard stats fetched successfully",
  "data": {
    "totalVolume": 245680,
    "totalSets": 1245,
    "totalWorkouts": 87,
    "currentStreak": 5,
    "longestStreak": 12,
    "thisWeekWorkouts": 4,
    "thisMonthWorkouts": 18,
    "avgWorkoutDuration": 65,
    "totalXpEarned": 8700
  }
}

==========================================
EXAMPLE 2: GET /api/dashboard/volume-chart
==========================================
{
  "success": true,
  "message": "Volume chart data fetched successfully",
  "data": {
    "data": [
      {
        "weekLabel": "Week 1",
        "weekStart": "2024-09-16",
        "weekEnd": "2024-09-22",
        "totalVolume": 12450,
        "totalSets": 45,
        "workoutCount": 4,
        "avgVolumePerWorkout": 3113
      },
      {
        "weekLabel": "Week 2",
        "weekStart": "2024-09-23",
        "weekEnd": "2024-09-29",
        "totalVolume": 15200,
        "totalSets": 52,
        "workoutCount": 5,
        "avgVolumePerWorkout": 3040
      }
      // ... 10 more weeks
    ],
    "summary": {
      "totalVolume": 191350,
      "totalWorkouts": 53,
      "avgWeeklyVolume": 15946,
      "highestWeek": {
        "weekLabel": "Week 12",
        "weekStart": "2024-12-02",
        "weekEnd": "2024-12-08",
        "totalVolume": 20500,
        "totalSets": 65,
        "workoutCount": 5,
        "avgVolumePerWorkout": 4100
      },
      "lowestWeek": {
        "weekLabel": "Week 3",
        "weekStart": "2024-09-30",
        "weekEnd": "2024-10-06",
        "totalVolume": 11800,
        "totalSets": 42,
        "workoutCount": 3,
        "avgVolumePerWorkout": 3933
      },
      "trend": "increasing"
    }
  }
}

==========================================
EXAMPLE 3: GET /api/dashboard/muscle-distribution?period=3months
==========================================
{
  "success": true,
  "message": "Muscle distribution data fetched successfully",
  "data": {
    "data": [
      {
        "muscleGroup": "CHEST",
        "totalVolume": 45600,
        "totalSets": 156,
        "workoutCount": 12,
        "percentage": 23.8,
        "avgVolumePerWorkout": 3800,
        "lastWorkedOut": "2024-12-10T08:30:00.000Z",
        "strengthScore": 87
      },
      {
        "muscleGroup": "BACK",
        "totalVolume": 42300,
        "totalSets": 148,
        "workoutCount": 12,
        "percentage": 22.1,
        "avgVolumePerWorkout": 3525,
        "lastWorkedOut": "2024-12-11T09:00:00.000Z",
        "strengthScore": 85
      },
      {
        "muscleGroup": "LEGS",
        "totalVolume": 38900,
        "totalSets": 128,
        "workoutCount": 10,
        "percentage": 20.3,
        "avgVolumePerWorkout": 3890,
        "lastWorkedOut": "2024-12-09T10:15:00.000Z",
        "strengthScore": 81
      }
      // ... 5 more muscle groups
    ],
    "summary": {
      "strongestMuscle": {
        "muscleGroup": "CHEST",
        "totalVolume": 45600,
        "strengthScore": 87
      },
      "weakestMuscle": {
        "muscleGroup": "GLUTES",
        "totalVolume": 3500,
        "strengthScore": 35
      },
      "mostFrequentMuscle": {
        "muscleGroup": "CHEST",
        "workoutCount": 12
      },
      "totalVolume": 191500,
      "balanceScore": 72
    }
  }
}
*/ 
//# sourceMappingURL=dashboard.routes.js.map