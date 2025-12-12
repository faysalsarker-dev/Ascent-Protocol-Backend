export interface UserQuery {
    page?: string;
    limit?: string;
    search?: string;
    sort?: "newest" | "oldest" | string;
}
export declare const getAllUsersService: ({ page, limit, search, sort, }: {
    page?: number;
    limit?: number;
    search?: string;
    sort?: string;
}) => Promise<{
    users: {
        email: string;
        name: string | null;
        password: string;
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
        gender: import("@prisma/client").$Enums.Gender | null;
        isEmailVerified: boolean;
        isActive: boolean;
        lastLoginAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }[];
    total: number;
    page: number;
    limit: number;
}>;
export declare const deleteUserService: (userId: string) => Promise<{
    email: string;
    name: string | null;
    password: string;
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
    gender: import("@prisma/client").$Enums.Gender | null;
    isEmailVerified: boolean;
    isActive: boolean;
    lastLoginAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
}>;
export declare const updateUserService: (userId: string, payload: Record<string, any>) => Promise<{
    email: string;
    name: string | null;
    password: string;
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
    gender: import("@prisma/client").$Enums.Gender | null;
    isEmailVerified: boolean;
    isActive: boolean;
    lastLoginAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
}>;
//# sourceMappingURL=admin.service.d.ts.map