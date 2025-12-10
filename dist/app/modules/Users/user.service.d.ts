/**
 * User Service
 * Handles all user profile business logic
 */
export declare class UserService {
    /**
     * Get user profile with stats
     */
    /**
     * Update user profile
     */
    static updateProfile(userId: string, data: any): Promise<{
        user: {
            email: string;
            name: string | null;
            id: string;
            role: import("@prisma/client").$Enums.UserRole;
            avatar: string | null;
            level: number;
            xp: number;
            dateOfBirth: Date | null;
            weight: number | null;
            height: number | null;
            currentGoal: import("@prisma/client").$Enums.FitnessGoal | null;
            updatedAt: Date;
        };
    }>;
}
//# sourceMappingURL=user.service.d.ts.map