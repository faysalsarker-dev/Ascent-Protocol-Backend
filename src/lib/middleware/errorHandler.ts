import { Request, Response, NextFunction } from "express";
import { AppError } from "../errors";
import { sendError } from "../utils/response";
import { handlePrismaError } from "../utils/prismaErrorConverter";

/**
 * Global Error Handler Middleware
 * Catches all errors and returns standardized error responses
 * Logs errors with timestamp, user, and endpoint info
 */

export const errorHandler = (
  err: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // Log error details
  const timestamp = new Date().toISOString();
  const user = (req as any).user?.userId || "anonymous";
  const endpoint = `${req.method} ${req.path}`;

  console.error(`[${timestamp}] Error for user ${user} on ${endpoint}:`, {
    message: err.message,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });

  // Handle known AppError instances
  if (err instanceof AppError) {
    sendError(
      res,
      err.code,
      err.message,
      err.statusCode,
      (err as any).details
    );
    return;
  }

  // Handle Prisma errors (fallback - most should be converted in service layer)
  if ((err as any).code?.startsWith("P")) {
    try {
      handlePrismaError(err);
    } catch (convertedError) {
      if (convertedError instanceof AppError) {
        sendError(
          res,
          convertedError.code,
          convertedError.message,
          convertedError.statusCode,
          (convertedError as any).details
        );
        return;
      }
    }
  }

  // Handle Zod validation errors
  if ((err as any).name === "ZodError") {
    const zodError = err as any;
    const details = zodError.errors?.map((e: any) => ({
      path: e.path.join("."),
      message: e.message,
    }));
    sendError(res, "VALIDATION_ERROR", "Validation failed", 400, details);
    return;
  }

  // Handle JWT errors
  if (err.message.includes("token") || err.message.includes("jwt")) {
    sendError(res, "AUTHENTICATION_ERROR", "Invalid or expired token", 401);
    return;
  }

  // Default error response
  sendError(
    res,
    "INTERNAL_ERROR",
    process.env.NODE_ENV === "development"
      ? err.message
      : "An unexpected error occurred",
    500
  );
};

