"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlannedExerciseService = void 0;
const prisma_1 = require("../../common/prisma");
const errors_1 = require("../../../lib/errors");
class PlannedExerciseService {
    /**
     * Add exercise to a workout day
     */
    static async addExercise(dayId, userId, data) {
        // Verify day belongs to user
        const day = await prisma_1.prisma.workoutDay.findFirst({
            where: {
                id: dayId,
                weeklyPlan: { userId },
            },
        });
        if (!day) {
            throw new errors_1.NotFoundError('Workout day not found');
        }
        // Get the highest order number
        const lastExercise = await prisma_1.prisma.plannedExercise.findFirst({
            where: { workoutDayId: dayId },
            orderBy: { order: 'desc' },
        });
        const exercise = await prisma_1.prisma.plannedExercise.create({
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
    static async getDayExercises(dayId, userId) {
        // Verify day belongs to user
        const day = await prisma_1.prisma.workoutDay.findFirst({
            where: {
                id: dayId,
                weeklyPlan: { userId },
            },
        });
        if (!day) {
            throw new errors_1.NotFoundError('Workout day not found');
        }
        const exercises = await prisma_1.prisma.plannedExercise.findMany({
            where: { workoutDayId: dayId },
            orderBy: { order: 'asc' },
        });
        return exercises;
    }
    /**
     * Update an exercise
     */
    static async updateExercise(exerciseId, userId, data) {
        const exercise = await prisma_1.prisma.plannedExercise.findFirst({
            where: {
                id: exerciseId,
                workoutDay: {
                    weeklyPlan: { userId },
                },
            },
        });
        if (!exercise) {
            throw new errors_1.NotFoundError('Exercise not found');
        }
        const updatedExercise = await prisma_1.prisma.plannedExercise.update({
            where: { id: exerciseId },
            data,
        });
        return updatedExercise;
    }
    /**
     * Delete an exercise
     */
    static async deleteExercise(exerciseId, userId) {
        const exercise = await prisma_1.prisma.plannedExercise.findFirst({
            where: {
                id: exerciseId,
                workoutDay: {
                    weeklyPlan: { userId },
                },
            },
        });
        if (!exercise) {
            throw new errors_1.NotFoundError('Exercise not found');
        }
        await prisma_1.prisma.plannedExercise.delete({
            where: { id: exerciseId },
        });
        return { message: 'Exercise deleted successfully' };
    }
    /**
     * Reorder exercises within a day
     */
    static async reorderExercises(dayId, userId, reorderData) {
        // Verify day belongs to user
        const day = await prisma_1.prisma.workoutDay.findFirst({
            where: {
                id: dayId,
                weeklyPlan: { userId },
            },
        });
        if (!day) {
            throw new errors_1.NotFoundError('Workout day not found');
        }
        // Update each exercise order
        await Promise.all(reorderData.map((item) => prisma_1.prisma.plannedExercise.update({
            where: { id: item.exerciseId },
            data: { order: item.newOrder },
        })));
        return { message: 'Exercises reordered successfully' };
    }
    /**
     * Duplicate an exercise
     */
    static async duplicateExercise(exerciseId, userId) {
        const exercise = await prisma_1.prisma.plannedExercise.findFirst({
            where: {
                id: exerciseId,
                workoutDay: {
                    weeklyPlan: { userId },
                },
            },
        });
        if (!exercise) {
            throw new errors_1.NotFoundError('Exercise not found');
        }
        // Get the highest order number
        const lastExercise = await prisma_1.prisma.plannedExercise.findFirst({
            where: { workoutDayId: exercise.workoutDayId },
            orderBy: { order: 'desc' },
        });
        const duplicated = await prisma_1.prisma.plannedExercise.create({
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
exports.PlannedExerciseService = PlannedExerciseService;
//# sourceMappingURL=planned-exercise.service.js.map