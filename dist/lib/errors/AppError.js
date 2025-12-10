"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RateLimitError = exports.ConflictError = exports.NotFoundError = exports.AuthorizationError = exports.AuthenticationError = exports.ValidationError = exports.AppError = void 0;
/**
 * Base error class for all application errors
 * Provides consistent error structure with status codes and error codes
 */
class AppError extends Error {
    statusCode;
    code;
    isOperational;
    constructor(message, statusCode = 500, code = "INTERNAL_ERROR", isOperational = true) {
        super(message);
        this.statusCode = statusCode;
        this.code = code;
        this.isOperational = isOperational;
        Error.captureStackTrace(this, this.constructor);
    }
}
exports.AppError = AppError;
/**
 * Validation error for input validation failures
 */
class ValidationError extends AppError {
    details;
    constructor(message, details) {
        super(message, 400, "VALIDATION_ERROR", true);
        this.details = details;
    }
}
exports.ValidationError = ValidationError;
/**
 * Authentication error for invalid credentials or missing tokens
 */
class AuthenticationError extends AppError {
    constructor(message = "Authentication failed") {
        super(message, 401, "AUTHENTICATION_ERROR", true);
    }
}
exports.AuthenticationError = AuthenticationError;
/**
 * Authorization error for insufficient permissions
 */
class AuthorizationError extends AppError {
    constructor(message = "Insufficient permissions") {
        super(message, 403, "AUTHORIZATION_ERROR", true);
    }
}
exports.AuthorizationError = AuthorizationError;
/**
 * Not found error for missing resources
 */
class NotFoundError extends AppError {
    constructor(message = "Resource not found") {
        super(message, 404, "NOT_FOUND_ERROR", true);
    }
}
exports.NotFoundError = NotFoundError;
/**
 * Conflict error for duplicate resources or conflicting states
 */
class ConflictError extends AppError {
    constructor(message = "Resource conflict", code) {
        super(message, 409, code || "CONFLICT_ERROR", true);
    }
}
exports.ConflictError = ConflictError;
/**
 * Rate limit error for too many requests
 */
class RateLimitError extends AppError {
    constructor(message = "Too many requests") {
        super(message, 429, "RATE_LIMIT_ERROR", true);
    }
}
exports.RateLimitError = RateLimitError;
//# sourceMappingURL=AppError.js.map