"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const prisma_1 = require("../../common/prisma");
/**
 * User Service
 * Handles all user profile business logic
 */
class UserService {
    /**
     * Get user profile with stats
     */
    /**
     * Update user profile
     */
    static async updateProfile(userId, data) {
        // Convert dateOfBirth string to Date if present
        if (data.dateOfBirth) {
            data.dateOfBirth = new Date(data.dateOfBirth);
        }
        const user = await prisma_1.prisma.user.update({
            where: { id: userId },
            data,
            select: {
                id: true,
                email: true,
                name: true,
                role: true,
                avatar: true,
                dateOfBirth: true,
                weight: true,
                height: true,
                level: true,
                xp: true,
                currentGoal: true,
                updatedAt: true,
            },
        });
        return { user };
    }
}
exports.UserService = UserService;
//# sourceMappingURL=user.service.js.map