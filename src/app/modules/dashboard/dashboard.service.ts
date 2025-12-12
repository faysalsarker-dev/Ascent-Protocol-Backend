
import {WorkoutStatus, MuscleGroup } from '@prisma/client';
import { prisma } from '../../common/prisma';




interface StatCardData {
  totalVolume: number;
  totalSets: number;
  totalWorkouts: number;
  currentStreak: number;
  longestStreak: number;
  thisWeekWorkouts: number;
  thisMonthWorkouts: number;
  avgWorkoutDuration: number;
  totalXpEarned: number;
}

interface WeeklyVolumeData {
  weekLabel: string;
  weekStart: string;
  weekEnd: string;
  totalVolume: number;
  totalSets: number;
  workoutCount: number;
  avgVolumePerWorkout: number;
}

interface VolumeChartData {
  data: WeeklyVolumeData[];
  summary: {
    totalVolume: number;
    totalWorkouts: number;
    avgWeeklyVolume: number;
    highestWeek: WeeklyVolumeData | null;
    lowestWeek: WeeklyVolumeData | null;
    trend: 'increasing' | 'decreasing' | 'stable';
  };
}

interface MuscleGroupStats {
  muscleGroup: MuscleGroup;
  totalVolume: number;
  totalSets: number;
  workoutCount: number;
  percentage: number;
  avgVolumePerWorkout: number;
  lastWorkedOut: string | null;
  strengthScore: number;
}

interface MuscleDistributionData {
  data: MuscleGroupStats[];
  summary: {
    strongestMuscle: MuscleGroupStats | null;
    weakestMuscle: MuscleGroupStats | null;
    mostFrequentMuscle: MuscleGroupStats | null;
    totalVolume: number;
    balanceScore: number;
  };
}

interface RecentWorkout {
  id: string;
  sessionDate: string;
  dayName: string;
  status: WorkoutStatus;
  durationMin: number | null;
  totalSets: number;
  totalVolume: number | null;
  xpEarned: number;
  mood: string | null;
}

interface PersonalRecord {
  exerciseName: string;
  muscleGroup: MuscleGroup;
  maxWeight: number;
  maxReps: number;
  achievedAt: string;
  totalSets: number;
}


const getWeekStart = (date: Date): Date => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d;
};

const getWeekEnd = (weekStart: Date): Date => {
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 6);
  weekEnd.setHours(23, 59, 59, 999);
  return weekEnd;
};

const calculateStreak = (sessions: any[]): { current: number; longest: number } => {
  if (sessions.length === 0) return { current: 0, longest: 0 };

  const dates = sessions
    .map(s => new Date(s.sessionDate).toDateString())
    .filter((date, index, self) => self.indexOf(date) === index)
    .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

  // Early return if no dates
  if (dates.length === 0) return { current: 0, longest: 0 };

  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 1;

  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  // Check current streak - add null check
  const firstDate = dates[0];
  if (firstDate && (firstDate === today.toDateString() || firstDate === yesterday.toDateString())) {
    currentStreak = 1;
    for (let i = 1; i < dates.length; i++) {
      const prevDateStr = dates[i - 1];
      const currDateStr = dates[i];
      
      // Add safety checks
      if (!prevDateStr || !currDateStr) continue;
      
      const prevDate = new Date(prevDateStr);
      const currDate = new Date(currDateStr);
      const diffDays = Math.floor((prevDate.getTime() - currDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (diffDays === 1) {
        currentStreak++;
      } else {
        break;
      }
    }
  }

  // Calculate longest streak
  for (let i = 1; i < dates.length; i++) {
    const prevDateStr = dates[i - 1];
    const currDateStr = dates[i];
    
    // Add safety checks
    if (!prevDateStr || !currDateStr) continue;
    
    const prevDate = new Date(prevDateStr);
    const currDate = new Date(currDateStr);
    const diffDays = Math.floor((prevDate.getTime() - currDate.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      tempStreak++;
      longestStreak = Math.max(longestStreak, tempStreak);
    } else {
      tempStreak = 1;
    }
  }

  longestStreak = Math.max(longestStreak, currentStreak, 1);

  return { current: currentStreak, longest: longestStreak };
};





const calculateStrengthScore = (volume: number, workoutCount: number, totalSets: number): number => {
  const volumeScore = Math.min(volume / 1000, 100) * 0.5;
  const frequencyScore = Math.min(workoutCount * 5, 100) * 0.3;
  const consistencyScore = Math.min(totalSets * 2, 100) * 0.2;
  
  return Math.round(volumeScore + frequencyScore + consistencyScore);
};

const calculateBalanceScore = (muscleStats: MuscleGroupStats[]): number => {
  if (muscleStats.length === 0) return 0;

  const percentages = muscleStats.map(m => m.percentage);
  const avgPercentage = percentages.reduce((sum, p) => sum + p, 0) / percentages.length;
  
  const variance = percentages.reduce((sum, p) => {
    return sum + Math.pow(p - avgPercentage, 2);
  }, 0) / percentages.length;
  
  const stdDev = Math.sqrt(variance);
  const maxStdDev = 40;
  const balanceScore = Math.max(0, 100 - (stdDev / maxStdDev) * 100);
  
  return Math.round(balanceScore);
};

// ============================================
// SERVICE FUNCTIONS
// ============================================


export const getDashboardStats = async (userId: string): Promise<StatCardData> => {
  const now = new Date();
  const weekStart = getWeekStart(now);
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

  // Get all completed sessions
  const allSessions = await prisma.workoutSession.findMany({
    where: {
      userId,
      status: WorkoutStatus.COMPLETED,
    },
    include: {
      exerciseSets: true,
    },
    orderBy: {
      sessionDate: 'desc',
    },
  });

  // Calculate total volume and sets
  let totalVolume = 0;
  let totalSets = 0;
  let totalXpEarned = 0;
  let totalDuration = 0;
  let sessionsWithDuration = 0;

  allSessions.forEach(session => {
    totalSets += session.totalSets;
    totalXpEarned += session.xpEarned;
    
    if (session.durationMin) {
      totalDuration += session.durationMin;
      sessionsWithDuration++;
    }

    session.exerciseSets.forEach(set => {
      const volume = (set.reps || 0) * (set.weight || 0);
      totalVolume += volume;
    });
  });

  // Calculate streaks
  const { current: currentStreak, longest: longestStreak } = calculateStreak(allSessions);

  // This week's workouts
  const thisWeekWorkouts = allSessions.filter(
    s => new Date(s.sessionDate) >= weekStart
  ).length;

  // This month's workouts
  const thisMonthWorkouts = allSessions.filter(
    s => new Date(s.sessionDate) >= monthStart
  ).length;

  // Average workout duration
  const avgWorkoutDuration = sessionsWithDuration > 0 
    ? Math.round(totalDuration / sessionsWithDuration)
    : 0;

  return {
    totalVolume: Math.round(totalVolume),
    totalSets,
    totalWorkouts: allSessions.length,
    currentStreak,
    longestStreak,
    thisWeekWorkouts,
    thisMonthWorkouts,
    avgWorkoutDuration,
    totalXpEarned,
  };
};

/**
 * Get weekly volume chart data for last 3 months
 * Returns: Weekly breakdown with trend analysis
 */
export const getWeeklyVolumeChart = async (userId: string): Promise<VolumeChartData> => {
  const threeMonthsAgo = new Date();
  threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
  
  const sessions = await prisma.workoutSession.findMany({
    where: {
      userId,
      status: WorkoutStatus.COMPLETED,
      sessionDate: {
        gte: threeMonthsAgo,
      },
    },
    include: {
      exerciseSets: true,
    },
    orderBy: {
      sessionDate: 'asc',
    },
  });

  // Group by week
  const weekMap = new Map<string, any>();

  sessions.forEach((session) => {
    const sessionDate = new Date(session.sessionDate);
    const weekStart = getWeekStart(sessionDate);
    const weekKey = weekStart.toISOString();

    if (!weekMap.has(weekKey)) {
      weekMap.set(weekKey, {
        weekStart,
        weekEnd: getWeekEnd(weekStart),
        sessions: [],
        totalVolume: 0,
        totalSets: 0,
      });
    }

    const weekData = weekMap.get(weekKey);
    
    const sessionVolume = session.exerciseSets.reduce((sum: number, set: any) => {
      const volume = (set.reps || 0) * (set.weight || 0);
      return sum + volume;
    }, 0);

    weekData.sessions.push(session);
    weekData.totalVolume += sessionVolume;
    weekData.totalSets += session.exerciseSets.length;
  });

  // Convert to array
  const weeklyData: WeeklyVolumeData[] = Array.from(weekMap.values())
    .sort((a, b) => a.weekStart.getTime() - b.weekStart.getTime())
    .map((week, index) => ({
      weekLabel: `Week ${index + 1}`,
      weekStart: week.weekStart.toISOString().split('T')[0],
      weekEnd: week.weekEnd.toISOString().split('T')[0],
      totalVolume: Math.round(week.totalVolume),
      totalSets: week.totalSets,
      workoutCount: week.sessions.length,
      avgVolumePerWorkout: week.sessions.length > 0 
        ? Math.round(week.totalVolume / week.sessions.length)
        : 0,
    }));

  // Calculate summary
  if (weeklyData.length === 0) {
    return {
      data: [],
      summary: {
        totalVolume: 0,
        totalWorkouts: 0,
        avgWeeklyVolume: 0,
        highestWeek: null,
        lowestWeek: null,
        trend: 'stable',
      },
    };
  }

  const totalVolume = weeklyData.reduce((sum, week) => sum + week.totalVolume, 0);
  const totalWorkouts = weeklyData.reduce((sum, week) => sum + week.workoutCount, 0);
  const avgWeeklyVolume = Math.round(totalVolume / weeklyData.length);

  const highestWeek = weeklyData.reduce((max, week) => 
    week.totalVolume > max.totalVolume ? week : max
  );

  const lowestWeek = weeklyData.reduce((min, week) => 
    week.totalVolume < min.totalVolume ? week : min
  );

  // Calculate trend
  let trend: 'increasing' | 'decreasing' | 'stable' = 'stable';
  if (weeklyData.length >= 4) {
    const mid = Math.floor(weeklyData.length / 2);
    const firstHalf = weeklyData.slice(0, mid);
    const secondHalf = weeklyData.slice(mid);

    const firstAvg = firstHalf.reduce((sum, w) => sum + w.totalVolume, 0) / firstHalf.length;
    const secondAvg = secondHalf.reduce((sum, w) => sum + w.totalVolume, 0) / secondHalf.length;

    const difference = ((secondAvg - firstAvg) / firstAvg) * 100;

    if (difference > 10) trend = 'increasing';
    else if (difference < -10) trend = 'decreasing';
  }

  return {
    data: weeklyData,
    summary: {
      totalVolume,
      totalWorkouts,
      avgWeeklyVolume,
      highestWeek,
      lowestWeek,
      trend,
    },
  };
};

/**
 * Get muscle group distribution data
 * Returns: Pie chart data with strength rankings
 */
export const getMuscleDistribution = async (
  userId: string,
  period: 'all' | '1month' | '3months' | '6months' = '3months'
): Promise<MuscleDistributionData> => {
  
  let startDate: Date | null = null;
  if (period !== 'all') {
    const now = new Date();
    switch (period) {
      case '1month':
        now.setMonth(now.getMonth() - 1);
        break;
      case '3months':
        now.setMonth(now.getMonth() - 3);
        break;
      case '6months':
        now.setMonth(now.getMonth() - 6);
        break;
    }
    startDate = now;
  }

  // ✅ FIX 1: Build where clause conditionally
  const whereClause: any = {
    userId,
    status: WorkoutStatus.COMPLETED,
  };

  if (startDate) {
    whereClause.sessionDate = { gte: startDate };
  }

  const exerciseSets = await prisma.exerciseSet.findMany({
    where: {
      session: whereClause,
    },
    include: {
      session: {
        select: {
          sessionDate: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  // Group by muscle
  const muscleMap = new Map<MuscleGroup, any>();

  exerciseSets.forEach((set) => {
    const muscle = set.muscleGroup;
    
    if (!muscleMap.has(muscle)) {
      muscleMap.set(muscle, {
        muscleGroup: muscle,
        totalVolume: 0,
        totalSets: 0,
        workoutDates: new Set<string>(),
        lastWorkedOut: null,
      });
    }

    const stats = muscleMap.get(muscle);
    const volume = (set.reps || 0) * (set.weight || 0);
    
    stats.totalVolume += volume;
    stats.totalSets += 1;
    stats.workoutDates.add(set.session.sessionDate.toISOString().split('T')[0]);
    
    const workoutDate = new Date(set.session.sessionDate);
    if (!stats.lastWorkedOut || workoutDate > new Date(stats.lastWorkedOut)) {
      stats.lastWorkedOut = workoutDate.toISOString();
    }
  });

  const totalVolume = Array.from(muscleMap.values())
    .reduce((sum, stats) => sum + stats.totalVolume, 0);

  // Convert to array
  const muscleStats: MuscleGroupStats[] = Array.from(muscleMap.values())
    .map((stats) => ({
      muscleGroup: stats.muscleGroup,
      totalVolume: Math.round(stats.totalVolume),
      totalSets: stats.totalSets,
      workoutCount: stats.workoutDates.size,
      percentage: totalVolume > 0 
        ? Math.round((stats.totalVolume / totalVolume) * 100 * 10) / 10
        : 0,
      avgVolumePerWorkout: stats.workoutDates.size > 0
        ? Math.round(stats.totalVolume / stats.workoutDates.size)
        : 0,
      lastWorkedOut: stats.lastWorkedOut,
      strengthScore: calculateStrengthScore(
        stats.totalVolume,
        stats.workoutDates.size,
        stats.totalSets
      ),
    }))
    .sort((a, b) => b.strengthScore - a.strengthScore);

  // Calculate summary
  if (muscleStats.length === 0) {
    return {
      data: [],
      summary: {
        strongestMuscle: null,
        weakestMuscle: null,
        mostFrequentMuscle: null,
        totalVolume: 0,
        balanceScore: 0,
      },
    };
  }

  // ✅ FIX 2 & 3: Convert undefined to null using ?? operator
  const strongestMuscle = muscleStats[0] ?? null;
  const weakestMuscle = muscleStats[muscleStats.length - 1] ?? null;

const mostFrequentMuscle = muscleStats.length > 0 
  ? muscleStats.reduce((max, muscle) => 
      muscle.workoutCount > max.workoutCount ? muscle : max
    )
  : null;

  const balanceScore = calculateBalanceScore(muscleStats);

  return {
    data: muscleStats,
    summary: {
      strongestMuscle,
      weakestMuscle,
      mostFrequentMuscle,
      totalVolume,
      balanceScore,
    },
  };
};

/**
 * Get recent workouts (last 10)
 * Returns: Recent workout history
 */
export const getRecentWorkouts = async (userId: string, limit: number = 10): Promise<RecentWorkout[]> => {
  const sessions = await prisma.workoutSession.findMany({
    where: {
      userId,
      status: WorkoutStatus.COMPLETED,
    },
    orderBy: {
      sessionDate: 'desc',
    },
    take: limit,
  });

  return sessions.map(session => ({
    id: session.id,
    sessionDate: session.sessionDate.toISOString(),
    dayName: session.dayName,
    status: session.status,
    durationMin: session.durationMin,
    totalSets: session.totalSets,
    totalVolume: session.totalVolume,
    xpEarned: session.xpEarned,
    mood: session.mood,
  }));
};

/**
 * Get personal records by muscle group
 * Returns: Top achievements for each muscle
 */
export const getPersonalRecords = async (userId: string): Promise<PersonalRecord[]> => {
  const exerciseSets = await prisma.exerciseSet.findMany({
    where: {
      session: {
        userId,
        status: WorkoutStatus.COMPLETED,
      },
    },
    orderBy: {
      weight: 'desc',
    },
  });

  // Group by exercise and find max weight
  const recordMap = new Map<string, any>();

  exerciseSets.forEach(set => {
    const key = `${set.exerciseName}-${set.muscleGroup}`;
    
    if (!recordMap.has(key) || (set.weight || 0) > recordMap.get(key).maxWeight) {
      recordMap.set(key, {
        exerciseName: set.exerciseName,
        muscleGroup: set.muscleGroup,
        maxWeight: set.weight || 0,
        maxReps: set.reps || 0,
        achievedAt: set.createdAt.toISOString(),
        totalSets: 1,
      });
    } else {
      recordMap.get(key).totalSets += 1;
    }
  });

  return Array.from(recordMap.values())
    .sort((a, b) => b.maxWeight - a.maxWeight)
    .slice(0, 10);
};