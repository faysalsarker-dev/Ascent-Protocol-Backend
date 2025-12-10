"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExerciseSetService = void 0;
const prisma_1 = require("../../common/prisma");
const errors_1 = require("../../../lib/errors");
class ExerciseSetService {
    /**
     * Add a single exercise set to a session
     */
    static async addSet(sessionId, userId, data) {
        // Verify session belongs to user
        const session = await prisma_1.prisma.workoutSession.findFirst({
            where: {
                id: sessionId,
                userId,
            },
        });
        if (!session) {
            throw new errors_1.NotFoundError('Workout session not found');
        }
        // Get previous set for comparison
        const previousSet = await prisma_1.prisma.exerciseSet.findFirst({
            where: {
                sessionId,
                exerciseName: data.exerciseName,
            },
            orderBy: { setNumber: 'desc' },
        });
        // Calculate improvement
        let improvement = null;
        if (previousSet && data.weight && previousSet.weight) {
            improvement = ((data.weight - previousSet.weight) / previousSet.weight) * 100;
        }
        const exerciseSet = await prisma_1.prisma.exerciseSet.create({
            data: {
                sessionId,
                exerciseName: data.exerciseName,
                muscleGroup: data.muscleGroup,
                setNumber: data.setNumber,
                reps: data.reps,
                weight: data.weight !== undefined ? data.weight : null,
                restSeconds: data.restSeconds !== undefined ? data.restSeconds : null,
                formRating: data.formRating !== undefined ? data.formRating : null,
                difficulty: data.difficulty !== undefined ? data.difficulty : null,
                notes: data.notes !== undefined ? data.notes : null,
                previousReps: previousSet?.reps ?? null,
                previousWeight: previousSet?.weight ?? null,
                improvement,
            },
        });
        // Update session totals
        await this.updateSessionTotals(sessionId);
        return exerciseSet;
    }
    /**
     * Add multiple sets for an exercise (bulk)
     */
    static async addBulkSets(sessionId, userId, data) {
        // Verify session belongs to user
        const session = await prisma_1.prisma.workoutSession.findFirst({
            where: {
                id: sessionId,
                userId,
            },
        });
        if (!session) {
            throw new errors_1.NotFoundError('Workout session not found');
        }
        // Get previous sets for comparison
        const previousSets = await prisma_1.prisma.exerciseSet.findMany({
            where: {
                sessionId,
                exerciseName: data.exerciseName,
            },
            orderBy: { setNumber: 'desc' },
        });
        const setsToCreate = data.sets.map((setData, index) => {
            const previousSet = previousSets[index] || null;
            let improvement = null;
            if (previousSet && setData.weight && previousSet.weight) {
                improvement = ((setData.weight - previousSet.weight) / previousSet.weight) * 100;
            }
            return {
                sessionId,
                exerciseName: data.exerciseName,
                muscleGroup: data.muscleGroup,
                setNumber: setData.setNumber,
                reps: setData.reps,
                weight: setData.weight !== undefined ? setData.weight : null,
                restSeconds: setData.restSeconds !== undefined ? setData.restSeconds : null,
                formRating: setData.formRating !== undefined ? setData.formRating : null,
                difficulty: setData.difficulty !== undefined ? setData.difficulty : null,
                notes: setData.notes !== undefined ? setData.notes : null,
                previousReps: previousSet?.reps ?? null,
                previousWeight: previousSet?.weight ?? null,
                improvement,
            };
        });
        const createdSets = await prisma_1.prisma.exerciseSet.createMany({
            data: setsToCreate,
        });
        // Update session totals
        await this.updateSessionTotals(sessionId);
        // Fetch created sets
        const sets = await prisma_1.prisma.exerciseSet.findMany({
            where: {
                sessionId,
                exerciseName: data.exerciseName,
            },
            orderBy: { setNumber: 'asc' },
        });
        return sets;
    }
    /**
     * Get all sets for a session
     */
    static async getSessionSets(sessionId, userId) {
        // Verify session belongs to user
        const session = await prisma_1.prisma.workoutSession.findFirst({
            where: {
                id: sessionId,
                userId,
            },
        });
        if (!session) {
            throw new errors_1.NotFoundError('Workout session not found');
        }
        const sets = await prisma_1.prisma.exerciseSet.findMany({
            where: { sessionId },
            orderBy: [
                { exerciseName: 'asc' },
                { setNumber: 'asc' },
            ],
        });
        return sets;
    }
    /**
     * Get sets grouped by exercise for a session
     */
    static async getSessionSetsGrouped(sessionId, userId) {
        // Verify session belongs to user
        const session = await prisma_1.prisma.workoutSession.findFirst({
            where: {
                id: sessionId,
                userId,
            },
        });
        if (!session) {
            throw new errors_1.NotFoundError('Workout session not found');
        }
        const sets = await prisma_1.prisma.exerciseSet.findMany({
            where: { sessionId },
            orderBy: [
                { exerciseName: 'asc' },
                { setNumber: 'asc' },
            ],
        });
        // Group by exercise name
        const grouped = {};
        sets.forEach((set) => {
            if (!grouped[set.exerciseName]) {
                grouped[set.exerciseName] = [];
            }
            (grouped[set.exerciseName] ?? []).push(set);
        });
        return grouped;
    }
    /**
     * Get a specific set
     */
    static async getSet(setId, userId) {
        const set = await prisma_1.prisma.exerciseSet.findFirst({
            where: {
                id: setId,
                session: { userId },
            },
        });
        if (!set) {
            throw new errors_1.NotFoundError('Exercise set not found');
        }
        return set;
    }
    /**
     * Update an exercise set
     */
    static async updateSet(setId, userId, data) {
        const set = await prisma_1.prisma.exerciseSet.findFirst({
            where: {
                id: setId,
                session: { userId },
            },
        });
        if (!set) {
            throw new errors_1.NotFoundError('Exercise set not found');
        }
        // Check for personal record
        let isPersonalRecord = data.isPersonalRecord;
        if (data.weight && !isPersonalRecord) {
            // Check if this is a PR for this exercise
            const maxWeight = await prisma_1.prisma.exerciseSet.findFirst({
                where: {
                    session: { userId },
                    exerciseName: set.exerciseName,
                },
                orderBy: { weight: 'desc' },
            });
            if (!maxWeight || (data.weight > (maxWeight.weight || 0))) {
                isPersonalRecord = true;
            }
        }
        const updatedSet = await prisma_1.prisma.exerciseSet.update({
            where: { id: setId },
            data: {
                ...data,
                ...(isPersonalRecord !== undefined && { isPersonalRecord }),
            },
        });
        // Update session totals
        await this.updateSessionTotals(set.sessionId);
        return updatedSet;
    }
    /**
     * Delete an exercise set
     */
    static async deleteSet(setId, userId) {
        const set = await prisma_1.prisma.exerciseSet.findFirst({
            where: {
                id: setId,
                session: { userId },
            },
        });
        if (!set) {
            throw new errors_1.NotFoundError('Exercise set not found');
        }
        const sessionId = set.sessionId;
        await prisma_1.prisma.exerciseSet.delete({
            where: { id: setId },
        });
        // Update session totals
        await this.updateSessionTotals(sessionId);
        return { message: 'Exercise set deleted successfully' };
    }
    /**
     * Get exercise history for a specific exercise
     */
    static async getExerciseHistory(userId, exerciseName, limit = 50) {
        const sets = await prisma_1.prisma.exerciseSet.findMany({
            where: {
                session: { userId },
                exerciseName,
            },
            include: {
                session: {
                    select: {
                        id: true,
                        sessionDate: true,
                        dayName: true,
                    },
                },
            },
            orderBy: [
                { session: { sessionDate: 'desc' } },
                { setNumber: 'asc' },
            ],
            take: limit,
        });
        return sets;
    }
    /**
     * Get personal records for user
     */
    static async getPersonalRecords(userId) {
        const prs = await prisma_1.prisma.exerciseSet.findMany({
            where: {
                session: { userId },
                isPersonalRecord: true,
            },
            include: {
                session: {
                    select: {
                        sessionDate: true,
                        dayName: true,
                    },
                },
            },
            orderBy: [
                { exerciseName: 'asc' },
                { weight: 'desc' },
            ],
        });
        // Group by exercise and get the best for each
        const records = {};
        prs.forEach((pr) => {
            if (!records[pr.exerciseName] || (pr.weight || 0) > ((records[pr.exerciseName]?.weight) || 0)) {
                records[pr.exerciseName] = pr;
            }
        });
        return Object.values(records);
    }
    /**
     * Update session totals after set changes
     */
    static async updateSessionTotals(sessionId) {
        const sets = await prisma_1.prisma.exerciseSet.findMany({
            where: { sessionId },
        });
        const totalSets = sets.length;
        const totalVolume = sets.reduce((sum, set) => {
            return sum + (set.reps * (set.weight || 0));
        }, 0);
        await prisma_1.prisma.workoutSession.update({
            where: { id: sessionId },
            data: {
                totalSets,
                totalVolume: totalVolume > 0 ? totalVolume : null,
            },
        });
    }
}
exports.ExerciseSetService = ExerciseSetService;
//# sourceMappingURL=exercise-set.service.js.map