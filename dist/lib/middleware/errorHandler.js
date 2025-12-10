"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const errors_1 = require("../errors");
const response_1 = require("../utils/response");
const prismaErrorConverter_1 = require("../utils/prismaErrorConverter");
/**
 * Global Error Handler Middleware
 * Catches all errors and returns standardized error responses
 * Logs errors with timestamp, user, and endpoint info
 */
const errorHandler = (err, req, res, next) => {
    // Log error details
    const timestamp = new Date().toISOString();
    const user = req.user?.userId || "anonymous";
    const endpoint = `${req.method} ${req.path}`;
    console.error(`[${timestamp}] Error for user ${user} on ${endpoint}:`, {
        message: err.message,
        stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
    });
    // Handle known AppError instances
    if (err instanceof errors_1.AppError) {
        (0, response_1.sendError)(res, err.code, err.message, err.statusCode, err.details);
        return;
    }
    // Handle Prisma errors (fallback - most should be converted in service layer)
    if (err.code?.startsWith("P")) {
        try {
            (0, prismaErrorConverter_1.handlePrismaError)(err);
        }
        catch (convertedError) {
            if (convertedError instanceof errors_1.AppError) {
                (0, response_1.sendError)(res, convertedError.code, convertedError.message, convertedError.statusCode, convertedError.details);
                return;
            }
        }
    }
    // Handle Zod validation errors
    if (err.name === "ZodError") {
        const zodError = err;
        const details = zodError.errors?.map((e) => ({
            path: e.path.join("."),
            message: e.message,
        }));
        (0, response_1.sendError)(res, "VALIDATION_ERROR", "Validation failed", 400, details);
        return;
    }
    // Handle JWT errors
    if (err.message.includes("token") || err.message.includes("jwt")) {
        (0, response_1.sendError)(res, "AUTHENTICATION_ERROR", "Invalid or expired token", 401);
        return;
    }
    // Default error response
    (0, response_1.sendError)(res, "INTERNAL_ERROR", process.env.NODE_ENV === "development"
        ? err.message
        : "An unexpected error occurred", 500);
};
exports.errorHandler = errorHandler;
//# sourceMappingURL=errorHandler.js.map