"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setRLSContext = setRLSContext;
exports.clearRLSContext = clearRLSContext;
exports.withRLS = withRLS;
const prisma_1 = require("./prisma");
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
async function setRLSContext(userId) {
    await prisma_1.prisma.$executeRawUnsafe(`SET LOCAL app.current_user_id = '${userId}'`);
}
/**
 * Clear RLS context after query
 * Resets the session variable
 */
async function clearRLSContext() {
    await prisma_1.prisma.$executeRawUnsafe(`RESET app.current_user_id`);
}
/**
 * Execute query with RLS context
 * Wraps a query function with RLS context setting
 */
async function withRLS(userId, queryFn) {
    await setRLSContext(userId);
    try {
        const result = await queryFn();
        return result;
    }
    finally {
        await clearRLSContext();
    }
}
//# sourceMappingURL=rls.js.map