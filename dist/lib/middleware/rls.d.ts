import { NextFunction, Request, Response } from "express";
/**
 * Row-Level Security Middleware
 * Sets PostgreSQL session variable with current user ID
 * Enables RLS policies to automatically filter queries
 *
 * Note: This middleware should be used after authMiddleware
 * to ensure req.user is available
 */
export declare const rlsMiddleware: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=rls.d.ts.map