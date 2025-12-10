"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rlsMiddleware = void 0;
const rls_1 = require("../db/rls");
/**
 * Row-Level Security Middleware
 * Sets PostgreSQL session variable with current user ID
 * Enables RLS policies to automatically filter queries
 *
 * Note: This middleware should be used after authMiddleware
 * to ensure req.user is available
 */
const rlsMiddleware = async (req, res, next) => {
    try {
        if (req.user?.userId) {
            await (0, rls_1.setRLSContext)(req.user.userId);
        }
        next();
    }
    catch (error) {
        next(error);
    }
    finally {
        // Clear RLS context after request
        if (req.user?.userId) {
            await (0, rls_1.clearRLSContext)();
        }
    }
};
exports.rlsMiddleware = rlsMiddleware;
//# sourceMappingURL=rls.js.map