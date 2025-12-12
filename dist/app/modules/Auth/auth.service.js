"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const prisma_1 = require("../../common/prisma");
const password_1 = require("../../../lib/auth/password");
const jwt_1 = require("../../../lib/auth/jwt");
const errors_1 = require("../../../lib/errors");
const prismaErrorConverter_1 = require("../../../lib/utils/prismaErrorConverter");
/**
 * Register a new user
 */
async function register(data) {
    const { email, name, password } = data;
    const existingUser = await (0, prismaErrorConverter_1.handlePrismaOperation)(async () => {
        return await prisma_1.prisma.user.findUnique({
            where: { email },
        });
    });
    if (existingUser) {
        const error = new errors_1.ConflictError("Email already registered", "EMAIL_EXISTS");
        console.log("🔴 Throwing ConflictError:", error); // Add this
        throw error;
    }
    const hashedPassword = await (0, password_1.hashPassword)(password);
    const user = await (0, prismaErrorConverter_1.handlePrismaOperation)(async () => {
        return await prisma_1.prisma.user.create({
            data: {
                email,
                name,
                password: hashedPassword,
                role: "USER",
            },
            select: {
                id: true,
                email: true,
                name: true,
                role: true,
                avatar: true,
                createdAt: true,
            },
        });
    });
    const accessToken = (0, jwt_1.generateAccessToken)({
        userId: user.id,
        name: user.name,
        avatar: user.avatar,
        email: user.email,
        role: user.role,
        level: 1,
    });
    const refreshToken = (0, jwt_1.generateRefreshToken)({
        userId: user.id,
        email: user.email,
        name: user.name,
        avatar: user.avatar,
        role: user.role,
        level: 1,
    });
    return {
        accessToken,
        refreshToken,
        user
    };
}
/**
 * Login user and generate tokens
 */
async function login(data) {
    const { email, password } = data;
    // Find user
    const user = await (0, prismaErrorConverter_1.handlePrismaOperation)(async () => {
        return await prisma_1.prisma.user.findUnique({
            where: { email },
        });
    });
    if (!user) {
        throw new errors_1.AuthenticationError("Invalid email or password");
    }
    if (!user.isActive) {
        throw new errors_1.AuthenticationError("Account is deactivated");
    }
    // Verify password
    const isPasswordValid = await (0, password_1.verifyPassword)(password, user.password);
    if (!isPasswordValid) {
        throw new errors_1.AuthenticationError("Invalid email or password");
    }
    // Generate tokens
    const accessToken = (0, jwt_1.generateAccessToken)({
        userId: user.id,
        email: user.email,
        name: user.name,
        avatar: user.avatar,
        role: user.role,
        level: user.level,
    });
    const refreshToken = (0, jwt_1.generateRefreshToken)({
        userId: user.id,
        email: user.email,
        name: user.name,
        avatar: user.avatar,
        role: user.role,
        level: user.level,
    });
    return {
        accessToken,
        refreshToken,
        user: {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            level: user.level,
            xp: user.xp,
        },
    };
}
/**
 * Get current user profile with stats
 */
async function getCurrentUser(userId) {
    const user = await (0, prismaErrorConverter_1.handlePrismaOperation)(async () => {
        return await prisma_1.prisma.user.findUnique({
            where: { id: userId },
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
                currentStreak: true,
                totalWorkouts: true,
                longestStreak: true,
                currentGoal: true,
                createdAt: true,
            },
        });
    });
    if (!user) {
        throw new errors_1.NotFoundError("User not found");
    }
    return {
        user: {
            ...user,
        },
    };
}
/**
 * Change user password
 */
async function changePassword(userId, data) {
    const { oldPassword, newPassword } = data;
    // Get user
    const user = await (0, prismaErrorConverter_1.handlePrismaOperation)(async () => {
        return await prisma_1.prisma.user.findUnique({
            where: { id: userId },
        });
    });
    if (!user) {
        throw new errors_1.NotFoundError("User not found");
    }
    // Verify old password
    const isPasswordValid = await (0, password_1.verifyPassword)(oldPassword, user.password);
    if (!isPasswordValid) {
        throw new errors_1.AuthenticationError("Current password is incorrect");
    }
    // Validate new password strength
    const passwordValidation = (0, password_1.validatePasswordStrength)(newPassword);
    if (!passwordValidation.isValid) {
        throw new errors_1.ConflictError("New password does not meet requirements");
    }
    // Hash new password
    const hashedPassword = await (0, password_1.hashPassword)(newPassword);
    // Update password and revoke all refresh tokens
    await (0, prismaErrorConverter_1.handlePrismaOperation)(async () => {
        return await prisma_1.prisma.$transaction([
            prisma_1.prisma.user.update({
                where: { id: userId },
                data: { password: hashedPassword },
            }),
        ]);
    });
    return { message: "Password changed successfully. Please login again." };
}
async function refreshToken(token) {
    const payload = (0, jwt_1.verifyRefreshToken)(token);
    const user = await (0, prismaErrorConverter_1.handlePrismaOperation)(async () => {
        return await prisma_1.prisma.user.findUnique({
            where: { email: payload.email },
        });
    });
    if (!user) {
        throw new errors_1.AuthenticationError("Invalid refresh token");
    }
    // Generate tokens
    const accessToken = (0, jwt_1.generateAccessToken)({
        userId: user.id,
        name: user.name,
        avatar: user.avatar,
        email: user.email,
        role: user.role,
        level: user.level,
    });
    const refreshToken = (0, jwt_1.generateRefreshToken)({
        userId: user.id,
        name: user.name,
        avatar: user.avatar,
        email: user.email,
        role: user.role,
        level: user.level,
    });
    return {
        accessToken,
        refreshToken,
    };
}
// async function updateUser(
//   userId: string,
//   data: { 
//     name?: string; 
//     dateOfBirth?: Date; 
//     weight?: number; 
//     height?: number; 
//     avatar?: string 
//   }
// ) {
//   // Parse numeric values FIRST
//   if (data.weight !== undefined) {
//     data.weight = parseFloat(data.weight as any);
//   }
//   if (data.height !== undefined) {
//     data.height = parseFloat(data.height as any);
//   }
//   // NOW filter and create dataToUpdate
//   const dataToUpdate = Object.fromEntries(
//     Object.entries(data).filter(([, v]) => v !== undefined)
//   );
//   const user = await handlePrismaOperation(async () => {
//     return prisma.user.update({
//       where: { id: userId },
//       data: dataToUpdate,
//       select: {
//         id: true,
//         email: true,
//         name: true,
//         role: true,
//         avatar: true,
//         dateOfBirth: true,
//         weight: true,
//         height: true,
//         level: true,
//         xp: true,
//         currentGoal: true,
//         isEmailVerified: true,
//         lastLoginAt: true,
//         createdAt: true,
//       },
//     });
//   });
//   if (!user) throw new NotFoundError("User not found");
//   return {
//     message: "Profile updated successfully",
//     user,
//   };
// }
// AuthService.ts - Updated updateUser function
async function updateUser(userId, data) {
    // Parse and clean data
    const cleanedData = {};
    // Handle name
    if (data.name !== undefined && data.name !== '') {
        cleanedData.name = data.name;
    }
    // Handle avatar (file path from multer)
    if (data.avatar !== undefined && data.avatar !== '') {
        cleanedData.avatar = data.avatar;
    }
    // Handle dateOfBirth - convert to Date if it's a string
    if (data.dateOfBirth !== undefined && data.dateOfBirth !== '') {
        cleanedData.dateOfBirth = typeof data.dateOfBirth === 'string'
            ? new Date(data.dateOfBirth)
            : data.dateOfBirth;
    }
    // Handle weight - parse to float
    if (data.weight !== undefined && data.weight !== '') {
        const parsedWeight = parseFloat(data.weight);
        if (!isNaN(parsedWeight)) {
            cleanedData.weight = parsedWeight;
        }
    }
    // Handle height - parse to float
    if (data.height !== undefined && data.height !== '') {
        const parsedHeight = parseFloat(data.height);
        if (!isNaN(parsedHeight)) {
            cleanedData.height = parsedHeight;
        }
    }
    // Handle gender
    if (data.gender !== undefined && data.gender !== '') {
        cleanedData.gender = data.gender;
    }
    // Handle currentGoal
    if (data.currentGoal !== undefined && data.currentGoal !== '') {
        cleanedData.currentGoal = data.currentGoal;
    }
    // If no data to update, return early
    if (Object.keys(cleanedData).length === 0) {
        const existingUser = await prisma_1.prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                email: true,
                name: true,
                role: true,
                avatar: true,
                dateOfBirth: true,
                gender: true,
                weight: true,
                height: true,
                currentGoal: true,
                level: true,
                xp: true,
                isEmailVerified: true,
                lastLoginAt: true,
                createdAt: true,
            },
        });
        if (!existingUser)
            throw new errors_1.NotFoundError("User not found");
        return {
            message: "No changes to update",
            user: existingUser,
        };
    }
    // Update user with cleaned data
    const user = await (0, prismaErrorConverter_1.handlePrismaOperation)(async () => {
        return prisma_1.prisma.user.update({
            where: { id: userId },
            data: cleanedData,
            select: {
                id: true,
                email: true,
                name: true,
                role: true,
                avatar: true,
                dateOfBirth: true,
                gender: true,
                weight: true,
                height: true,
                currentGoal: true,
                level: true,
                xp: true,
                isEmailVerified: true,
                lastLoginAt: true,
                createdAt: true,
            },
        });
    });
    if (!user)
        throw new errors_1.NotFoundError("User not found");
    return {
        message: "Profile updated successfully",
        user,
    };
}
/**
 * Auth Service
 * Handles all authentication business logic
 */
exports.AuthService = {
    register,
    login,
    getCurrentUser,
    changePassword,
    refreshToken,
    updateUser
};
//# sourceMappingURL=auth.service.js.map