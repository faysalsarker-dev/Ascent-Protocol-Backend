import { prisma } from '../../common/prisma';
import { CreateWeeklyPlanDto, UpdateWeeklyPlanDto } from '../../types/workout.types';
import { NotFoundError, ConflictError } from '../../../lib/errors';

export class WorkoutPlanService {
  /**
   * Create a new weekly workout plan
   * Automatically sets it as active and deactivates other plans
   */
  static async createWeeklyPlan(
    userId: string,
    data: CreateWeeklyPlanDto
  ) {
    // Deactivate all existing plans for this user
    await prisma.weeklyPlan.updateMany({
      where: { userId, isActive: true },
      data: { isActive: false },
    });

    // Create new plan
    const plan = await prisma.weeklyPlan.create({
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
  static async getUserPlans(userId: string) {
    const plans = await prisma.weeklyPlan.findMany({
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
  static async getActivePlan(userId: string) {
    const plan = await prisma.weeklyPlan.findFirst({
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
      throw new NotFoundError('No active plan found');
    }

    return plan;
  }

  /**
   * Get a specific plan by ID
   */
  static async getPlanById(planId: string, userId: string) {
    const plan = await prisma.weeklyPlan.findFirst({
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
      throw new NotFoundError('Plan not found');
    }

    return plan;
  }

  /**
   * Update a workout plan
   */
  static async updatePlan(
    planId: string,
    userId: string,
    data: UpdateWeeklyPlanDto
  ) {
    const plan = await prisma.weeklyPlan.findFirst({
      where: { id: planId, userId },
    });

    if (!plan) {
      throw new NotFoundError('Plan not found');
    }

    const updatedPlan = await prisma.weeklyPlan.update({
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
  static async activatePlan(planId: string, userId: string) {
    const plan = await prisma.weeklyPlan.findFirst({
      where: { id: planId, userId },
    });

    if (!plan) {
      throw new NotFoundError('Plan not found');
    }

    // Deactivate all plans
    await prisma.weeklyPlan.updateMany({
      where: { userId, isActive: true },
      data: { isActive: false },
    });

    // Activate selected plan
    const activatedPlan = await prisma.weeklyPlan.update({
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
  static async deletePlan(planId: string, userId: string) {
    const plan = await prisma.weeklyPlan.findFirst({
      where: { id: planId, userId },
    });

    if (!plan) {
      throw new NotFoundError('Plan not found');
    }

    await prisma.weeklyPlan.delete({
      where: { id: planId },
    });

    return { message: 'Plan deleted successfully' };
  }
}

