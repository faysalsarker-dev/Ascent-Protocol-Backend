import { NextFunction, Request, Response } from "express";
import { setRLSContext, clearRLSContext } from "../db/rls";

/**
 * Row-Level Security Middleware
 * Sets PostgreSQL session variable with current user ID
 * Enables RLS policies to automatically filter queries
 * 
 * Note: This middleware should be used after authMiddleware
 * to ensure req.user is available
 */
export const rlsMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (req.user?.userId) {
      await setRLSContext(req.user.userId);
    }
    next();
  } catch (error) {
    next(error);
  } finally {
    // Clear RLS context after request
    if (req.user?.userId) {
      await clearRLSContext();
    }
  }
};

