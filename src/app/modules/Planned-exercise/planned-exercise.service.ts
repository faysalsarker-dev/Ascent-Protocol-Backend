import {
  CreatePlannedExerciseDto,
  UpdatePlannedExerciseDto,
  ReorderExerciseDto,
} from '../../types/workout.types';
import { prisma } from '../../common/prisma';
import { NotFoundError } from '../../../lib/errors';

export class PlannedExerciseService {
  /**
   * Add exercise to a workout day
   */
  static async addExercise(
    dayId: string,
    userId: string,
    data: CreatePlannedExerciseDto
  ) {
    // Verify day belongs to user
    const day = await prisma.workoutDay.findFirst({
      where: {
        id: dayId,
        weeklyPlan: { userId },
      },
    });

    if (!day) {
      throw new NotFoundError('Workout day not found');
    }

    // Get the highest order number
    const lastExercise = await prisma.plannedExercise.findFirst({
      where: { workoutDayId: dayId },
      orderBy: { order: 'desc' },
    });

    const exercise = await prisma.plannedExercise.create({
      data: {
        workoutDayId: dayId,
        exerciseName: data.exerciseName,
        muscleGroup: data.muscleGroup,
        targetSets: data.targetSets,
        targetReps: data.targetReps,
        targetWeight: data.targetWeight ?? null,
        restSeconds: data.restSeconds ?? null,
        notes: data.notes ?? null,
        videoUrl: data.videoUrl ?? null,
        order: data.order ?? (lastExercise ? lastExercise.order + 1 : 1),
      },
    });

    return exercise;
  }

  /**
   * Get all exercises for a workout day
   */
  static async getDayExercises(dayId: string, userId: string) {
    // Verify day belongs to user
    const day = await prisma.workoutDay.findFirst({
      where: {
        id: dayId,
        weeklyPlan: { userId },
      },
    });

    if (!day) {
      throw new NotFoundError('Workout day not found');
    }

    const exercises = await prisma.plannedExercise.findMany({
      where: { workoutDayId: dayId },
      orderBy: { order: 'asc' },
    });

    return exercises;
  }

  /**
   * Update an exercise
   */
  static async updateExercise(
    exerciseId: string,
    userId: string,
    data: UpdatePlannedExerciseDto
  ) {
    const exercise = await prisma.plannedExercise.findFirst({
      where: {
        id: exerciseId,
        workoutDay: {
          weeklyPlan: { userId },
        },
      },
    });

    if (!exercise) {
      throw new NotFoundError('Exercise not found');
    }

    const updatedExercise = await prisma.plannedExercise.update({
      where: { id: exerciseId },
      data,
    });

    return updatedExercise;
  }

  /**
   * Delete an exercise
   */
  static async deleteExercise(exerciseId: string, userId: string) {
    const exercise = await prisma.plannedExercise.findFirst({
      where: {
        id: exerciseId,
        workoutDay: {
          weeklyPlan: { userId },
        },
      },
    });

    if (!exercise) {
      throw new NotFoundError('Exercise not found');
    }

    await prisma.plannedExercise.delete({
      where: { id: exerciseId },
    });

    return { message: 'Exercise deleted successfully' };
  }

  /**
   * Reorder exercises within a day
   */
  static async reorderExercises(
    dayId: string,
    userId: string,
    reorderData: ReorderExerciseDto[]
  ) {
    // Verify day belongs to user
    const day = await prisma.workoutDay.findFirst({
      where: {
        id: dayId,
        weeklyPlan: { userId },
      },
    });

    if (!day) {
      throw new NotFoundError('Workout day not found');
    }

    // Update each exercise order
    await Promise.all(
      reorderData.map((item) =>
        prisma.plannedExercise.update({
          where: { id: item.exerciseId },
          data: { order: item.newOrder },
        })
      )
    );

    return { message: 'Exercises reordered successfully' };
  }

  /**
   * Duplicate an exercise
   */
  static async duplicateExercise(exerciseId: string, userId: string) {
    const exercise = await prisma.plannedExercise.findFirst({
      where: {
        id: exerciseId,
        workoutDay: {
          weeklyPlan: { userId },
        },
      },
    });

    if (!exercise) {
      throw new NotFoundError('Exercise not found');
    }

    // Get the highest order number
    const lastExercise = await prisma.plannedExercise.findFirst({
      where: { workoutDayId: exercise.workoutDayId },
      orderBy: { order: 'desc' },
    });

    const duplicated = await prisma.plannedExercise.create({
      data: {
        workoutDayId: exercise.workoutDayId,
        exerciseName: exercise.exerciseName,
        muscleGroup: exercise.muscleGroup,
        targetSets: exercise.targetSets,
        targetReps: exercise.targetReps,
        targetWeight: exercise.targetWeight ?? null,
        restSeconds: exercise.restSeconds ?? null,
        notes: exercise.notes ?? null,
        videoUrl: exercise.videoUrl ?? null,
        order: lastExercise ? lastExercise.order + 1 : 1,
      },
    });

    return duplicated;
  }
}
