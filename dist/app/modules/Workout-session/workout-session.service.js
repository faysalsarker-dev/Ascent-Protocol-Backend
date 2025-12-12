"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkoutSessionService = void 0;
const prisma_1 = require("../../common/prisma");
const errors_1 = require("../../../lib/errors");
const client_1 = require("@prisma/client");
class WorkoutSessionService {
    /**
     * Start a new workout session
     */
    static async startSession(userId, data) {
        // If workoutDayId is provided, verify it belongs to user
        if (data.workoutDayId) {
            const workoutDay = await prisma_1.prisma.workoutDay.findFirst({
                where: {
                    id: data.workoutDayId,
                    weeklyPlan: { userId },
                },
            });
            if (!workoutDay) {
                throw new errors_1.NotFoundError('Workout day not found');
            }
        }
        const session = await prisma_1.prisma.workoutSession.create({
            data: {
                userId,
                workoutDayId: data.workoutDayId !== undefined ? data.workoutDayId : null,
                sessionDate: data.sessionDate || new Date(),
                dayName: data.dayName,
                status: client_1.WorkoutStatus.IN_PROGRESS,
                startedAt: new Date(),
                notes: data.notes !== undefined ? data.notes : null,
            },
            include: {
                workoutDay: {
                    include: {
                        exercises: {
                            orderBy: { order: 'asc' },
                        },
                    },
                },
            },
        });
        return session;
    }
    /**
     * Get a specific workout session
     */
    static async getSession(sessionId, userId) {
        const session = await prisma_1.prisma.workoutSession.findFirst({
            where: {
                id: sessionId,
                userId,
            },
            include: {
                workoutDay: {
                    include: {
                        exercises: {
                            orderBy: { order: 'asc' },
                        },
                    },
                },
                exerciseSets: {
                    orderBy: [
                        { exerciseName: 'asc' },
                        { setNumber: 'asc' },
                    ],
                },
            },
        });
        if (!session) {
            throw new errors_1.NotFoundError('Workout session not found');
        }
        return session;
    }
    /**
     * Get all workout sessions for a user
     */
    static async getUserSessions(userId, options) {
        const where = { userId };
        if (options?.status) {
            where.status = options.status;
        }
        if (options?.startDate || options?.endDate) {
            where.sessionDate = {};
            if (options.startDate) {
                where.sessionDate.gte = options.startDate;
            }
            if (options.endDate) {
                where.sessionDate.lte = options.endDate;
            }
        }
        const [sessions, total] = await Promise.all([
            prisma_1.prisma.workoutSession.findMany({
                where,
                include: {
                    workoutDay: true,
                    _count: {
                        select: {
                            exerciseSets: true,
                        },
                    },
                },
                orderBy: { sessionDate: 'desc' },
                take: options?.limit || 50,
                skip: options?.offset || 0,
            }),
            prisma_1.prisma.workoutSession.count({ where }),
        ]);
        return {
            sessions,
            total,
            limit: options?.limit || 50,
            offset: options?.offset || 0,
        };
    }
    /**
     * Update a workout session
     */
    static async updateSession(sessionId, userId, data) {
        const session = await prisma_1.prisma.workoutSession.findFirst({
            where: {
                id: sessionId,
                userId,
            },
        });
        if (!session) {
            throw new errors_1.NotFoundError('Workout session not found');
        }
        // Calculate duration if completedAt is set
        let durationMin = data.durationMin;
        if (data.completedAt && session.startedAt) {
            const durationMs = new Date(data.completedAt).getTime() - session.startedAt.getTime();
            durationMin = Math.round(durationMs / 60000);
        }
        // Calculate total volume and sets from exercise sets
        const exerciseSets = await prisma_1.prisma.exerciseSet.findMany({
            where: { sessionId },
        });
        const totalSets = exerciseSets.length;
        const totalVolume = exerciseSets.reduce((sum, set) => {
            return sum + (set.reps * (set.weight || 0));
        }, 0);
        const updatedSession = await prisma_1.prisma.workoutSession.update({
            where: { id: sessionId },
            data: {
                ...data,
                durationMin: durationMin !== undefined ? durationMin : null,
                totalSets,
                totalVolume: totalVolume > 0 ? totalVolume : null,
            },
            include: {
                exerciseSets: {
                    orderBy: [
                        { exerciseName: 'asc' },
                        { setNumber: 'asc' },
                    ],
                },
            },
        });
        return updatedSession;
    }
    /**
     * Complete a workout session
     */
    static async completeSession(sessionId, userId, data) {
        const session = await prisma_1.prisma.workoutSession.findFirst({
            where: {
                id: sessionId,
                userId,
            },
            include: {
                exerciseSets: true,
            },
        });
        if (!session) {
            throw new errors_1.NotFoundError('Workout session not found');
        }
        if (session.status === client_1.WorkoutStatus.COMPLETED) {
            throw new errors_1.ValidationError('Session is already completed');
        }
        const completedAt = new Date();
        const durationMs = completedAt.getTime() - session.startedAt.getTime();
        const durationMin = Math.round(durationMs / 60000);
        // Calculate metrics from exercise sets
        const totalSets = session.exerciseSets.length;
        const totalVolume = session.exerciseSets.reduce((sum, set) => {
            return sum + (set.reps * (set.weight || 0));
        }, 0);
        // Calculate XP (basic calculation - can be enhanced)
        const xpEarned = Math.max(10, Math.floor(totalVolume / 100) + totalSets * 5);
        const updatedSession = await prisma_1.prisma.workoutSession.update({
            where: { id: sessionId },
            data: {
                status: client_1.WorkoutStatus.COMPLETED,
                completedAt,
                durationMin,
                totalSets,
                totalVolume: totalVolume > 0 ? totalVolume : null,
                mood: data.mood !== undefined ? data.mood : null,
                energyLevel: data.energyLevel !== undefined ? data.energyLevel : null,
                notes: data.notes !== undefined ? data.notes : null,
                xpEarned,
            },
            include: {
                exerciseSets: {
                    orderBy: [
                        { exerciseName: 'asc' },
                        { setNumber: 'asc' },
                    ],
                },
            },
        });
        // Update user stats (this could be moved to a gamification service)
        await this.updateUserStats(userId, xpEarned);
        return updatedSession;
    }
    /**
     * Skip a workout session
     */
    static async skipSession(sessionId, userId) {
        const session = await prisma_1.prisma.workoutSession.findFirst({
            where: {
                id: sessionId,
                userId,
            },
        });
        if (!session) {
            throw new errors_1.NotFoundError('Workout session not found');
        }
        const updatedSession = await prisma_1.prisma.workoutSession.update({
            where: { id: sessionId },
            data: {
                status: client_1.WorkoutStatus.SKIPPED,
                completedAt: new Date(),
            },
        });
        return updatedSession;
    }
    /**
     * Delete a workout session
     */
    static async deleteSession(sessionId, userId) {
        const session = await prisma_1.prisma.workoutSession.findFirst({
            where: {
                id: sessionId,
                userId,
            },
        });
        if (!session) {
            throw new errors_1.NotFoundError('Workout session not found');
        }
        await prisma_1.prisma.workoutSession.delete({
            where: { id: sessionId },
        });
        return { message: 'Workout session deleted successfully' };
    }
    /**
     * Get current in-progress session for user
     */
    static async getCurrentSession(userId) {
        const startOfToday = new Date();
        startOfToday.setHours(0, 0, 0, 0);
        const endOfToday = new Date();
        endOfToday.setHours(23, 59, 59, 999);
        const session = await prisma_1.prisma.workoutSession.findFirst({
            where: {
                userId,
                status: client_1.WorkoutStatus.IN_PROGRESS,
                startedAt: {
                    gte: startOfToday,
                    lte: endOfToday,
                },
            },
            include: {
                workoutDay: {
                    include: {
                        exercises: {
                            orderBy: { order: 'asc' },
                        },
                    },
                },
                exerciseSets: {
                    orderBy: [
                        { exerciseName: 'asc' },
                        { setNumber: 'asc' },
                    ],
                },
            },
            orderBy: { startedAt: 'desc' },
        });
        return session ?? null;
    }
    static async getLastSession(userId, dayOfWeek) {
        // Find the most recent session for the same dayOfWeek
        const session = await prisma_1.prisma.workoutSession.findFirst({
            where: {
                userId,
                workoutDay: {
                    dayOfWeek, // filter by same dayOfWeek
                },
            },
            orderBy: {
                sessionDate: 'desc', // get the most recent
            },
            include: {
                workoutDay: true,
                exerciseSets: {
                    orderBy: [
                        { exerciseName: 'asc' },
                        { setNumber: 'asc' },
                    ],
                },
            },
        });
        return session;
    }
    /**
     * Update user stats after workout completion
     */
    static async updateUserStats(userId, xpEarned) {
        const user = await prisma_1.prisma.user.findUnique({
            where: { id: userId },
        });
        if (!user)
            return;
        const newXp = user.xp + xpEarned;
        const newLevel = Math.floor(newXp / 100) + 1; // Simple level calculation
        const totalWorkouts = user.totalWorkouts + 1;
        // Calculate streak (simplified - checks if last workout was yesterday)
        let currentStreak = user.currentStreak;
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        yesterday.setHours(0, 0, 0, 0);
        const lastWorkout = await prisma_1.prisma.workoutSession.findFirst({
            where: {
                userId,
                status: client_1.WorkoutStatus.COMPLETED,
            },
            orderBy: { completedAt: 'desc' },
            skip: 1, // Skip current one
        });
        if (lastWorkout?.completedAt) {
            const lastWorkoutDate = new Date(lastWorkout.completedAt);
            lastWorkoutDate.setHours(0, 0, 0, 0);
            if (lastWorkoutDate.getTime() === yesterday.getTime()) {
                currentStreak += 1;
            }
            else {
                currentStreak = 1;
            }
        }
        else {
            currentStreak = 1;
        }
        const longestStreak = Math.max(user.longestStreak, currentStreak);
        await prisma_1.prisma.user.update({
            where: { id: userId },
            data: {
                xp: newXp,
                level: newLevel,
                totalWorkouts,
                currentStreak,
                longestStreak,
            },
        });
    }
}
exports.WorkoutSessionService = WorkoutSessionService;
//# sourceMappingURL=workout-session.service.js.map