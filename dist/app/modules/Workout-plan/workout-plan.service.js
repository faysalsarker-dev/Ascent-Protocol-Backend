"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkoutPlanService = void 0;
const prisma_1 = require("../../common/prisma");
const errors_1 = require("../../../lib/errors");
class WorkoutPlanService {
    /**
     * Create a new weekly workout plan
     * Automatically sets it as active and deactivates other plans
     */
    static async createWeeklyPlan(userId, data) {
        // Deactivate all existing plans for this user
        await prisma_1.prisma.weeklyPlan.updateMany({
            where: { userId, isActive: true },
            data: { isActive: false },
        });
        // Create new plan
        const plan = await prisma_1.prisma.weeklyPlan.create({
            data: {
                userId,
                name: data.name,
                description: data.description || null,
                startDate: data.startDate || new Date(),
                isActive: true,
            },
            include: {
                workoutDays: {
                    include: {
                        exercises: {
                            orderBy: { order: 'asc' },
                        },
                    },
                    orderBy: { order: 'asc' },
                },
            },
        });
        return plan;
    }
    /**
     * Get all workout plans for a user
     */
    static async getUserPlans(userId) {
        const plans = await prisma_1.prisma.weeklyPlan.findMany({
            where: { userId },
            include: {
                workoutDays: {
                    include: {
                        exercises: {
                            orderBy: { order: 'asc' },
                        },
                    },
                    orderBy: { order: 'asc' },
                },
                _count: {
                    select: {
                        workoutDays: true,
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
        return plans;
    }
    /**
     * Get the active workout plan for a user
     */
    static async getActivePlan(userId) {
        const plan = await prisma_1.prisma.weeklyPlan.findFirst({
            where: { userId, isActive: true },
            include: {
                workoutDays: {
                    include: {
                        exercises: {
                            orderBy: { order: 'asc' },
                        },
                    },
                    orderBy: { order: 'asc' },
                },
            },
        });
        if (!plan) {
            throw new errors_1.NotFoundError('No active plan found');
        }
        return plan;
    }
    /**
     * Get a specific plan by ID
     */
    static async getPlanById(planId, userId) {
        const plan = await prisma_1.prisma.weeklyPlan.findFirst({
            where: { id: planId, userId },
            include: {
                workoutDays: {
                    include: {
                        exercises: {
                            orderBy: { order: 'asc' },
                        },
                    },
                    orderBy: { order: 'asc' },
                },
            },
        });
        if (!plan) {
            throw new errors_1.NotFoundError('Plan not found');
        }
        return plan;
    }
    /**
     * Update a workout plan
     */
    static async updatePlan(planId, userId, data) {
        const plan = await prisma_1.prisma.weeklyPlan.findFirst({
            where: { id: planId, userId },
        });
        if (!plan) {
            throw new errors_1.NotFoundError('Plan not found');
        }
        const updatedPlan = await prisma_1.prisma.weeklyPlan.update({
            where: { id: planId },
            data,
            include: {
                workoutDays: {
                    include: {
                        exercises: {
                            orderBy: { order: 'asc' },
                        },
                    },
                    orderBy: { order: 'asc' },
                },
            },
        });
        return updatedPlan;
    }
    /**
     * Activate a specific plan (deactivate others)
     */
    static async activatePlan(planId, userId) {
        const plan = await prisma_1.prisma.weeklyPlan.findFirst({
            where: { id: planId, userId },
        });
        if (!plan) {
            throw new errors_1.NotFoundError('Plan not found');
        }
        // Deactivate all plans
        await prisma_1.prisma.weeklyPlan.updateMany({
            where: { userId, isActive: true },
            data: { isActive: false },
        });
        // Activate selected plan
        const activatedPlan = await prisma_1.prisma.weeklyPlan.update({
            where: { id: planId },
            data: { isActive: true },
            include: {
                workoutDays: {
                    include: {
                        exercises: {
                            orderBy: { order: 'asc' },
                        },
                    },
                    orderBy: { order: 'asc' },
                },
            },
        });
        return activatedPlan;
    }
    /**
     * Delete a workout plan
     */
    static async deletePlan(planId, userId) {
        const plan = await prisma_1.prisma.weeklyPlan.findFirst({
            where: { id: planId, userId },
        });
        if (!plan) {
            throw new errors_1.NotFoundError('Plan not found');
        }
        await prisma_1.prisma.weeklyPlan.delete({
            where: { id: planId },
        });
        return { message: 'Plan deleted successfully' };
    }
}
exports.WorkoutPlanService = WorkoutPlanService;
//# sourceMappingURL=workout-plan.service.js.map