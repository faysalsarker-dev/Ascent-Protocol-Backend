import { prisma } from "./prisma";

/**
 * Row-Level Security (RLS) Utilities
 * Sets PostgreSQL session variables to enable RLS policies
 * This ensures users can only access their own data
 */

/**
 * Set RLS context for current user
 * Executes: SET LOCAL app.current_user_id = '${userId}'
 * This variable is used by PostgreSQL RLS policies
 */
export async function setRLSContext(userId: string): Promise<void> {
  await prisma.$executeRawUnsafe(
    `SET LOCAL app.current_user_id = '${userId}'`
  );
}

/**
 * Clear RLS context after query
 * Resets the session variable
 */
export async function clearRLSContext(): Promise<void> {
  await prisma.$executeRawUnsafe(`RESET app.current_user_id`);
}

/**
 * Execute query with RLS context
 * Wraps a query function with RLS context setting
 */
export async function withRLS<T>(
  userId: string,
  queryFn: () => Promise<T>
): Promise<T> {
  await setRLSContext(userId);
  try {
    const result = await queryFn();
    return result;
  } finally {
    await clearRLSContext();
  }
}

