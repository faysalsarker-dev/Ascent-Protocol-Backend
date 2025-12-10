/**
 * Base error class for all application errors
 * Provides consistent error structure with status codes and error codes
 */
export declare class AppError extends Error {
    statusCode: number;
    code: string;
    isOperational: boolean;
    constructor(message: string, statusCode?: number, code?: string, isOperational?: boolean);
}
/**
 * Validation error for input validation failures
 */
export declare class ValidationError extends AppError {
    details?: any[] | undefined;
    constructor(message: string, details?: any[] | undefined);
}
/**
 * Authentication error for invalid credentials or missing tokens
 */
export declare class AuthenticationError extends AppError {
    constructor(message?: string);
}
/**
 * Authorization error for insufficient permissions
 */
export declare class AuthorizationError extends AppError {
    constructor(message?: string);
}
/**
 * Not found error for missing resources
 */
export declare class NotFoundError extends AppError {
    constructor(message?: string);
}
/**
 * Conflict error for duplicate resources or conflicting states
 */
export declare class ConflictError extends AppError {
    constructor(message?: string, code?: string);
}
/**
 * Rate limit error for too many requests
 */
export declare class RateLimitError extends AppError {
    constructor(message?: string);
}
//# sourceMappingURL=AppError.d.ts.map