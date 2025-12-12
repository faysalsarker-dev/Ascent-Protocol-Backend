/**
 * Register a new user
 */
declare function register(data: {
    email: string;
    name: string;
    password: string;
}): Promise<{
    accessToken: string;
    refreshToken: string;
    user: {
        email: string;
        name: string | null;
        id: string;
        role: import("@prisma/client").$Enums.UserRole;
        avatar: string | null;
        createdAt: Date;
    };
}>;
/**
 * Login user and generate tokens
 */
declare function login(data: {
    email: string;
    password: string;
}): Promise<{
    accessToken: string;
    refreshToken: string;
    user: {
        id: string;
        email: string;
        name: string | null;
        role: import("@prisma/client").$Enums.UserRole;
        level: number;
        xp: number;
    };
}>;
/**
 * Get current user profile with stats
 */
declare function getCurrentUser(userId: string): Promise<{
    user: {
        email: string;
        name: string | null;
        id: string;
        role: import("@prisma/client").$Enums.UserRole;
        avatar: string | null;
        level: number;
        xp: number;
        totalWorkouts: number;
        currentStreak: number;
        longestStreak: number;
        dateOfBirth: Date | null;
        weight: number | null;
        height: number | null;
        currentGoal: import("@prisma/client").$Enums.FitnessGoal | null;
        createdAt: Date;
    };
}>;
/**
 * Change user password
 */
declare function changePassword(userId: string, data: {
    oldPassword: string;
    newPassword: string;
}): Promise<{
    message: string;
}>;
declare function refreshToken(token: string): Promise<{
    accessToken: string;
    refreshToken: string;
}>;
declare function updateUser(userId: string, data: {
    name?: string;
    dateOfBirth?: string | Date;
    weight?: number | string;
    height?: number | string;
    gender?: string;
    currentGoal?: string;
    avatar?: string;
}): Promise<{
    message: string;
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
        gender: import("@prisma/client").$Enums.Gender | null;
        isEmailVerified: boolean;
        lastLoginAt: Date | null;
        createdAt: Date;
    };
}>;
/**
 * Auth Service
 * Handles all authentication business logic
 */
export declare const AuthService: {
    register: typeof register;
    login: typeof login;
    getCurrentUser: typeof getCurrentUser;
    changePassword: typeof changePassword;
    refreshToken: typeof refreshToken;
    updateUser: typeof updateUser;
};
export {};
//# sourceMappingURL=auth.service.d.ts.map