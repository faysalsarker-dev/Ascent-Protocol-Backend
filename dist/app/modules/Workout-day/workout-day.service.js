"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkoutDayService = void 0;
const prisma_1 = require("../../common/prisma");
const errors_1 = require("../../../lib/errors");
class WorkoutDayService {
    /**
     * Add a new day to a workout plan
     */
    static async addWorkoutDay(planId, userId, data) {
        // Verify plan belongs to user
        const plan = await prisma_1.prisma.weeklyPlan.findFirst({
            where: { id: planId, userId },
        });
        if (!plan) {
            throw new errors_1.NotFoundError('Plan not found');
        }
        // Check if day already exists
        const existingDay = await prisma_1.prisma.workoutDay.findFirst({
            where: {
                weeklyPlanId: planId,
                dayOfWeek: data.dayOfWeek,
            },
        });
        if (existingDay) {
            throw new errors_1.ConflictError('A workout day already exists for this day of week');
        }
        // Get the highest order number
        const lastDay = await prisma_1.prisma.workoutDay.findFirst({
            where: { weeklyPlanId: planId },
            orderBy: { order: 'desc' },
        });
        const day = await prisma_1.prisma.workoutDay.create({
            data: {
                weeklyPlanId: planId,
                dayOfWeek: data.dayOfWeek,
                name: data.name,
                isRestDay: data.isRestDay || false,
                notes: data.notes ?? null,
                order: data.order ?? (lastDay ? lastDay.order + 1 : 1),
            },
            include: {
                exercises: {
                    orderBy: { order: 'asc' },
                },
            },
        });
        return day;
    }
    /**
     * Get all days for a plan
     */
    static async getPlanDays(planId, userId) {
        // Verify plan belongs to user
        const plan = await prisma_1.prisma.weeklyPlan.findFirst({
            where: { id: planId, userId },
        });
        if (!plan) {
            throw new errors_1.NotFoundError('Plan not found');
        }
        const days = await prisma_1.prisma.workoutDay.findMany({
            where: { weeklyPlanId: planId },
            include: {
                exercises: {
                    orderBy: { order: 'asc' },
                },
                _count: {
                    select: {
                        exercises: true,
                        sessions: true,
                    },
                },
            },
            orderBy: { order: 'asc' },
        });
        return days;
    }
    /**
     * Get a specific workout day
     */
    static async getWorkoutDay(dayId, userId) {
        const day = await prisma_1.prisma.workoutDay.findFirst({
            where: {
                id: dayId,
                weeklyPlan: { userId },
            },
            include: {
                exercises: {
                    orderBy: { order: 'asc' },
                },
                weeklyPlan: true,
            },
        });
        if (!day) {
            throw new errors_1.NotFoundError('Workout day not found');
        }
        return day;
    }
    /**
     * Update a workout day
     */
    static async updateWorkoutDay(dayId, userId, data) {
        const day = await prisma_1.prisma.workoutDay.findFirst({
            where: {
                id: dayId,
                weeklyPlan: { userId },
            },
        });
        if (!day) {
            throw new errors_1.NotFoundError('Workout day not found');
        }
        const updatedDay = await prisma_1.prisma.workoutDay.update({
            where: { id: dayId },
            data,
            include: {
                exercises: {
                    orderBy: { order: 'asc' },
                },
            },
        });
        return updatedDay;
    }
    /**
     * Delete a workout day
     */
    static async deleteWorkoutDay(dayId, userId) {
        const day = await prisma_1.prisma.workoutDay.findFirst({
            where: {
                id: dayId,
                weeklyPlan: { userId },
            },
        });
        if (!day) {
            throw new errors_1.NotFoundError('Workout day not found');
        }
        await prisma_1.prisma.workoutDay.delete({
            where: { id: dayId },
        });
        return { message: 'Workout day deleted successfully' };
    }
    /**
     * Get today's workout for user
     */
    static async getTodayWorkout(userId) {
        // Get active plan
        const activePlan = await prisma_1.prisma.weeklyPlan.findFirst({
            where: { userId, isActive: true },
        });
        if (!activePlan) {
            throw new errors_1.NotFoundError('No active plan found');
        }
        // Get current day (1-7, Monday-Sunday)
        const today = new Date();
        const dayOfWeek = today.getDay(); // 0-6 (Sunday-Saturday)
        const adjustedDay = dayOfWeek === 0 ? 7 : dayOfWeek; // Convert to 1-7
        const todayWorkout = await prisma_1.prisma.workoutDay.findFirst({
            where: {
                weeklyPlanId: activePlan.id,
                dayOfWeek: adjustedDay,
            },
            include: {
                exercises: {
                    orderBy: { order: 'asc' },
                },
                weeklyPlan: {
                    select: {
                        id: true,
                        name: true,
                        isActive: true,
                    },
                },
            },
        });
        if (!todayWorkout) {
            throw new errors_1.NotFoundError('No workout scheduled for today');
        }
        return todayWorkout;
    }
}
exports.WorkoutDayService = WorkoutDayService;
//# sourceMappingURL=workout-day.service.js.map