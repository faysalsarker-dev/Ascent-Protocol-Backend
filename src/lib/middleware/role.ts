import { Response, NextFunction, Request } from "express";
import { AuthorizationError } from "../errors";
import { sendError } from "../utils/response";

/**
 * Role-Based Access Control Middleware
 * Checks if user has required role(s)
 * Usage: roleMiddleware(['ADMIN'])
 */

export const roleMiddleware = (allowedRoles: string[]) => {
  return (req:Request, res: Response, next: NextFunction): void => {
    try {
      if (!req.user) {
        throw new AuthorizationError("User not authenticated");
      }

      if (!allowedRoles.includes(req.user.role)) {
        throw new AuthorizationError(
          `Access denied. Required role: ${allowedRoles.join(" or ")}`
        );
      }

      next();
    } catch (error) {
      if (error instanceof AuthorizationError) {
        sendError(res, error.code, error.message, error.statusCode);
        return;
      }
      sendError(res, "AUTHORIZATION_ERROR", "Authorization failed", 403);
    }
  };
};

