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
export declare function setRLSContext(userId: string): Promise<void>;
/**
 * Clear RLS context after query
 * Resets the session variable
 */
export declare function clearRLSContext(): Promise<void>;
/**
 * Execute query with RLS context
 * Wraps a query function with RLS context setting
 */
export declare function withRLS<T>(userId: string, queryFn: () => Promise<T>): Promise<T>;
//# sourceMappingURL=rls.d.ts.map