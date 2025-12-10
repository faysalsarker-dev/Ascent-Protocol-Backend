import { prisma } from "../../common/prisma";

/**
 * User Service
 * Handles all user profile business logic
 */
export class UserService {
  /**
   * Get user profile with stats
   */


  /**
   * Update user profile
   */
  static async updateProfile(userId: string, data: any) {
    // Convert dateOfBirth string to Date if present
    if (data.dateOfBirth) {
      data.dateOfBirth = new Date(data.dateOfBirth);
    }

    const user = await prisma.user.update({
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

  /**
   * Get detailed statistics
   */


  /**
   * Get user achievements
   */
 
}

